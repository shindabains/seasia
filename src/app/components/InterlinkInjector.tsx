"use client";

import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';

interface InterlinkRule {
  _id: string;
  pagePath: string;
  selectedText: string;
  contextBefore: string;
  contextAfter: string;
  url: string;
  color?: string;
  rel?: string | null;
  isActive: boolean;
}

interface PendingMatch {
  rule: InterlinkRule;
  fullTextStart: number;
  fullTextEnd: number;
  nodeIdx: number;
  nodeRelStart: number;
  nodeRelEnd: number;
}

function findAllOccurrences(text: string, pattern: string): number[] {
  const occurrences: number[] = [];
  let index = text.indexOf(pattern);
  while (index !== -1) {
    occurrences.push(index);
    index = text.indexOf(pattern, index + 1);
  }
  return occurrences;
}

function hexToRgba(hex: string, alpha: number): string | null {
  const trimmed = (hex || '').trim();
  const match = /^#([0-9a-fA-F]{6})$/.exec(trimmed);
  if (!match) return null;
  const intVal = parseInt(match[1], 16);
  const r = (intVal >> 16) & 255;
  const g = (intVal >> 8) & 255;
  const b = intVal & 255;
  const a = Math.max(0, Math.min(1, alpha));
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/**
 * Finds all matching positions for all rules against the original unmodified text.
 * Resolves overlapping matches so no two links occupy the same text range.
 * This ensures all rules are matched against the complete text before any DOM
 * modifications, preventing one rule's injection from breaking another's context.
 */
function findAllRuleMatches(
  rules: InterlinkRule[],
  fullText: string,
  nodeMap: Array<{ node: Text; start: number; end: number }>
): PendingMatch[] {
  const allMatches: PendingMatch[] = [];

  for (const rule of rules) {
    let positions: number[] = [];

    const hasContextBefore = rule.contextBefore && rule.contextBefore.trim();
    const hasContextAfter = rule.contextAfter && rule.contextAfter.trim();
    const hasContext = hasContextBefore || hasContextAfter;

    if (hasContext) {
      const selectedTextPositions = findAllOccurrences(fullText, rule.selectedText);

      for (const pos of selectedTextPositions) {
        const selectedTextEnd = pos + rule.selectedText.length;
        let contextMatches = true;

        if (hasContextBefore) {
          const searchStart = Math.max(0, pos - rule.contextBefore.length - 10);
          const textBeforeSelected = fullText.substring(searchStart, pos);
          let contextBeforeIndex = textBeforeSelected.lastIndexOf(rule.contextBefore);

          if (contextBeforeIndex === -1) {
            const trimmedBefore = textBeforeSelected.trim();
            const trimmedContextBefore = rule.contextBefore.trim();
            const trimmedIndex = trimmedBefore.lastIndexOf(trimmedContextBefore);
            if (trimmedIndex !== -1) {
              const beforeTrimmed = textBeforeSelected.substring(0, textBeforeSelected.indexOf(trimmedBefore));
              contextBeforeIndex = beforeTrimmed.length + trimmedIndex;
            }
          }

          if (contextBeforeIndex === -1) {
            contextMatches = false;
          } else {
            const contextBeforeEnd = searchStart + contextBeforeIndex + rule.contextBefore.length;
            if (pos - contextBeforeEnd > 10) {
              contextMatches = false;
            }
          }
        }

        if (hasContextAfter && contextMatches) {
          const searchEnd = Math.min(selectedTextEnd + rule.contextAfter.length + 15, fullText.length);
          const textAfterSelected = fullText.substring(selectedTextEnd, searchEnd);
          let contextAfterIndex = textAfterSelected.indexOf(rule.contextAfter);

          if (contextAfterIndex === -1) {
            const trimmedAfter = textAfterSelected.trim();
            const trimmedContextAfter = rule.contextAfter.trim();
            const trimmedIndex = trimmedAfter.indexOf(trimmedContextAfter);
            if (trimmedIndex !== -1 && trimmedIndex <= 10) {
              const beforeTrimmed = textAfterSelected.substring(0, textAfterSelected.indexOf(trimmedAfter));
              contextAfterIndex = beforeTrimmed.length + trimmedIndex;
            }
          }

          const maxDistance = rule.contextAfter.length <= 2 ? 5 : 15;
          if (contextAfterIndex === -1 || contextAfterIndex > maxDistance) {
            contextMatches = false;
          }
        }

        if (contextMatches) {
          positions.push(pos);
        }
      }

      if (positions.length === 0) continue;
    } else {
      const firstPos = fullText.indexOf(rule.selectedText);
      if (firstPos !== -1) {
        positions = [firstPos];
      } else {
        continue;
      }
    }

    for (const position of positions) {
      const selectedTextStart = position;
      const selectedTextEnd = selectedTextStart + rule.selectedText.length;

      const nodeIdx = nodeMap.findIndex(
        (item) => selectedTextStart >= item.start && selectedTextStart < item.end
      );
      if (nodeIdx === -1) continue;

      const nodeInfo = nodeMap[nodeIdx];
      const textNode = nodeInfo.node;
      if (!textNode.textContent || !textNode.parentNode) continue;
      if (textNode.parentElement?.closest('a')) continue;

      const nodeRelStart = selectedTextStart - nodeInfo.start;
      const nodeRelEnd = selectedTextEnd - nodeInfo.start;

      if (nodeRelStart >= 0 && nodeRelEnd <= textNode.textContent.length) {
        const actualText = textNode.textContent.substring(nodeRelStart, nodeRelEnd);
        if (actualText === rule.selectedText || actualText.trim() === rule.selectedText.trim()) {
          allMatches.push({
            rule,
            fullTextStart: selectedTextStart,
            fullTextEnd: selectedTextEnd,
            nodeIdx,
            nodeRelStart,
            nodeRelEnd,
          });
        }
      }
    }
  }

  allMatches.sort((a, b) => a.fullTextStart - b.fullTextStart);
  const resolved: PendingMatch[] = [];
  let lastEnd = -1;
  for (const match of allMatches) {
    if (match.fullTextStart >= lastEnd) {
      resolved.push(match);
      lastEnd = match.fullTextEnd;
    }
  }

  return resolved;
}

/**
 * Applies all resolved matches to the DOM in a single pass, grouped by text node.
 * Multiple matches within the same text node are handled together, preventing
 * index corruption that occurs with sequential DOM modifications.
 */
function applyMatchesToDOM(
  matches: PendingMatch[],
  nodeMap: Array<{ node: Text; start: number; end: number }>,
  createLink: (match: PendingMatch, matchedText: string) => HTMLAnchorElement
): boolean {
  if (matches.length === 0) return false;

  const matchesByNode = new Map<number, PendingMatch[]>();
  for (const match of matches) {
    const arr = matchesByNode.get(match.nodeIdx) || [];
    arr.push(match);
    matchesByNode.set(match.nodeIdx, arr);
  }

  let applied = false;

  for (const [nodeIdx, nodeMatches] of matchesByNode) {
    const textNode = nodeMap[nodeIdx].node;
    const text = textNode.textContent || '';
    const parent = textNode.parentNode;
    if (!parent) continue;

    nodeMatches.sort((a, b) => a.nodeRelStart - b.nodeRelStart);

    const fragment = document.createDocumentFragment();
    let lastPos = 0;

    for (const match of nodeMatches) {
      if (match.nodeRelStart > lastPos) {
        fragment.appendChild(document.createTextNode(text.substring(lastPos, match.nodeRelStart)));
      }

      const matchedText = text.substring(match.nodeRelStart, match.nodeRelEnd);
      fragment.appendChild(createLink(match, matchedText));

      lastPos = match.nodeRelEnd;
    }

    if (lastPos < text.length) {
      fragment.appendChild(document.createTextNode(text.substring(lastPos)));
    }

    parent.replaceChild(fragment, textNode);
    applied = true;
  }

  return applied;
}

/**
 * Component that handles link injection on live pages.
 * Fetches interlink rules from MongoDB and applies them to page content.
 * Note: Text selection mode is handled by InterlinkingModeHandler component.
 */
function InterlinkingInjectorContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInterlinkingMode = searchParams.get('interlinkingMode') === '1';
  const isAdminRoute = pathname.startsWith('/admin');
  const [rules, setRules] = useState<InterlinkRule[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const injectedRef = useRef(false);

  // Fetch interlink rules for current page
  useEffect(() => {
    if (isAdminRoute || isInterlinkingMode) return;

    const fetchRules = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/interlinking?path=${encodeURIComponent(pathname)}`);
        if (response.ok) {
          const data = await response.json();
          setRules(data.rules || []);
        }
      } catch (error) {
        console.error('Error fetching interlink rules:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRules();
  }, [pathname, isAdminRoute, isInterlinkingMode]);

  // Inject links into DOM for frontend pages (no highlighting)
  useEffect(() => {
    if (isAdminRoute || isInterlinkingMode || isLoading || rules.length === 0) {
      return;
    }

    const injectLinks = () => {
      try {
        const main = document.querySelector('main');
        if (!main) return;

        const getAllTextNodes = () => {
          const walker = document.createTreeWalker(
            main!,
            NodeFilter.SHOW_TEXT,
            {
              acceptNode: (node) => {
                const parent = node.parentElement;
                if (!parent) return NodeFilter.FILTER_REJECT;
                if (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') {
                  return NodeFilter.FILTER_REJECT;
                }
                if (parent.closest('a') || parent.closest('button') || parent.closest('.interlink-link')) {
                  return NodeFilter.FILTER_REJECT;
                }
                const interactiveParent = parent.closest('button, a, [role="button"], [role="link"]');
                if (interactiveParent) {
                  return NodeFilter.FILTER_REJECT;
                }
                let checkParent: Element | null = parent;
                while (checkParent && checkParent !== main) {
                  if (checkParent.tagName === 'A' || checkParent.hasAttribute('href')) {
                    return NodeFilter.FILTER_REJECT;
                  }
                  checkParent = checkParent.parentElement;
                }
                return NodeFilter.FILTER_ACCEPT;
              },
            }
          );

          const textNodes: { node: Text; text: string; parent: Node }[] = [];
          let node: Text | null;
          while ((node = walker.nextNode() as Text | null)) {
            if (node && node.textContent) {
              textNodes.push({
                node,
                text: node.textContent,
                parent: node.parentNode!,
              });
            }
          }
          return textNodes;
        };

        const activeRules = rules.filter(rule => rule.isActive);
        if (activeRules.length === 0) return;

        const textNodes = getAllTextNodes();
        if (textNodes.length === 0) return;

        let fullText = '';
        const nodeMap: Array<{ node: Text; start: number; end: number }> = [];
        textNodes.forEach(({ node, text }) => {
          const start = fullText.length;
          fullText += text;
          nodeMap.push({ node, start, end: fullText.length });
        });

        const matches = findAllRuleMatches(activeRules, fullText, nodeMap);

        const applied = applyMatchesToDOM(matches, nodeMap, (match, matchedText) => {
          const link = document.createElement('a');
          link.href = match.rule.url;
          link.textContent = matchedText;
          link.className = 'interlink-link';
          const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          const chosenColor = (match.rule.color || '').trim();
          link.style.color = chosenColor || (isDark ? '#ffffff' : '#2563eb');
          link.style.textDecoration = 'underline';
          link.style.cursor = 'pointer';
          if (match.rule.rel === 'nofollow') {
            link.rel = 'nofollow';
          }
          return link;
        });

        if (applied) {
          injectedRef.current = true;
        }
      } catch (error) {
        console.error('Error injecting interlinks:', error);
      }
    };

    // Reset injection flag when rules change
    injectedRef.current = false;

    // Wait for page to be fully rendered
    const timeout = setTimeout(() => {
      injectLinks();
    }, 500);

    return () => clearTimeout(timeout);
  }, [rules, isLoading, isAdminRoute, isInterlinkingMode]);

  // Inject links with highlighting in interlinking mode (preview)
  useEffect(() => {
    if (!isInterlinkingMode || isAdminRoute) return;

    const fetchAndInjectPreviewLinks = async () => {
      try {
        const response = await fetch(`/api/interlinking?path=${encodeURIComponent(pathname)}`);
        if (!response.ok) return;
        const data = await response.json();
        const previewRules = (data.rules || []).filter((rule: InterlinkRule) => rule.isActive);

        if (previewRules.length === 0) return;

        const main = document.querySelector('main');
        if (!main) return;

        const getAllTextNodes = () => {
          const walker = document.createTreeWalker(
            main!,
            NodeFilter.SHOW_TEXT,
            {
              acceptNode: (node) => {
                const parent = node.parentElement;
                if (!parent) return NodeFilter.FILTER_REJECT;
                if (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') {
                  return NodeFilter.FILTER_REJECT;
                }
                if (parent.closest('a') || parent.closest('button') || parent.closest('.interlink-link')) {
                  return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
              },
            }
          );

          const textNodes: { node: Text; text: string }[] = [];
          let node: Text | null;
          while ((node = walker.nextNode() as Text | null)) {
            if (node && node.textContent) {
              textNodes.push({ node, text: node.textContent });
            }
          }
          return textNodes;
        };

        const textNodes = getAllTextNodes();
        if (textNodes.length === 0) return;

        let fullText = '';
        const nodeMap: Array<{ node: Text; start: number; end: number }> = [];
        textNodes.forEach(({ node, text }) => {
          const start = fullText.length;
          fullText += text;
          nodeMap.push({ node, start, end: fullText.length });
        });

        const matches = findAllRuleMatches(previewRules, fullText, nodeMap);

        applyMatchesToDOM(matches, nodeMap, (match, matchedText) => {
          const link = document.createElement('a');
          link.href = match.rule.url;
          link.textContent = matchedText;
          link.className = 'interlink-link interlink-preview';
          link.setAttribute('data-tooltip', match.rule.url);
          link.setAttribute('data-rule-id', match.rule._id);
          const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          const chosenColor = (match.rule.color || '').trim();
          const finalColor = chosenColor || (isDark ? '#ffffff' : '#2563eb');
          link.style.color = finalColor;
          link.style.textDecoration = 'underline';
          link.style.cursor = 'pointer';
          link.style.backgroundColor =
            hexToRgba(finalColor, 0.15) || 'rgba(37, 99, 235, 0.15)';
          link.style.borderRadius = '2px';
          link.style.padding = '1px 2px';
          link.title = match.rule.url;
          if (match.rule.rel === 'nofollow') {
            link.rel = 'nofollow';
          }

          link.addEventListener('click', (e) => {
            e.preventDefault();
            requestAnimationFrame(() => {
              const rect = link.getBoundingClientRect();
              if (window.parent && window.parent !== window) {
                window.parent.postMessage(
                  {
                    type: 'LINK_CLICKED',
                    url: match.rule.url,
                    text: matchedText,
                    ruleId: match.rule._id,
                    x: rect.left + rect.width / 2,
                    y: rect.top,
                  },
                  '*'
                );
              }
            });
          });

          return link;
        });
      } catch (error) {
        console.error('Error injecting preview interlinks:', error);
      }
    };

    const timeout = setTimeout(() => {
      fetchAndInjectPreviewLinks();
    }, 500);

    return () => clearTimeout(timeout);
  }, [isInterlinkingMode, isAdminRoute, pathname]);

  // Reset injection flag when pathname changes
  useEffect(() => {
    injectedRef.current = false;
  }, [pathname]);

  return null; // This component doesn't render anything
}

/**
 * Wrapper with Suspense boundary for useSearchParams
 */
export default function InterlinkInjector() {
  return (
    <Suspense fallback={null}>
      <InterlinkingInjectorContent />
    </Suspense>
  );
}
