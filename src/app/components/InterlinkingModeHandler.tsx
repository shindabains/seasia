'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';

/**
 * Component that handles text selection in interlinking mode.
 * When the page is loaded with ?interlinkingMode=1, this component:
 * 1. Enables text selection (overrides any disabled selection styles)
 * 2. Listens for text selection events
 * 3. Sends selected text data to the parent window (InterlinkingDashboard)
 */
function InterlinkingModeContent() {
  const searchParams = useSearchParams();
  const isInterlinkingMode = searchParams.get('interlinkingMode') === '1';

  useEffect(() => {
    if (!isInterlinkingMode) return;

    // Add class to body to enable text selection via CSS
    document.body.classList.add('interlinking-mode');

    const getSelectionContext = (selection: Selection): { contextBefore: string; contextAfter: string } => {
      if (!selection.rangeCount) return { contextBefore: '', contextAfter: '' };

      const range = selection.getRangeAt(0);
      const ancestor = range.commonAncestorContainer;

      const contextElement = ancestor.nodeType === Node.TEXT_NODE
        ? ancestor.parentElement
        : ancestor as Element;
      if (!contextElement) return { contextBefore: '', contextAfter: '' };

      const blockParent = contextElement.closest(
        'p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote, div'
      ) || contextElement;

      const fullText = blockParent.textContent || '';
      const selectedText = selection.toString();

      try {
        const preRange = document.createRange();
        preRange.selectNodeContents(blockParent);
        preRange.setEnd(range.startContainer, range.startOffset);
        const selectionStart = preRange.toString().length;

        const contextLength = 50;
        const contextBefore = fullText.substring(
          Math.max(0, selectionStart - contextLength),
          selectionStart
        ).trim();

        const selectionEnd = selectionStart + selectedText.length;
        const contextAfter = fullText.substring(
          selectionEnd,
          selectionEnd + contextLength
        ).trim();

        return { contextBefore, contextAfter };
      } catch {
        return { contextBefore: '', contextAfter: '' };
      }
    };

    // Handle text selection
    const handleMouseUp = (event: MouseEvent) => {
      // Small delay to ensure selection is complete
      setTimeout(() => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed) return;

        const selectedText = selection.toString().trim();
        if (!selectedText || selectedText.length < 2) return;

        // Check if clicking on an existing interlink
        const target = event.target as HTMLElement;
        const interlinkElement = target.closest('[data-interlink-id]');
        
        if (interlinkElement) {
          // This is a click on an existing interlink - send LINK_CLICKED message
          const ruleId = interlinkElement.getAttribute('data-interlink-id');
          const url = interlinkElement.getAttribute('href') || '';
          const text = interlinkElement.textContent || '';
          
          window.parent.postMessage({
            type: 'LINK_CLICKED',
            ruleId,
            url,
            text,
            x: event.clientX,
            y: event.clientY,
          }, '*');
          
          // Prevent default link navigation in interlinking mode
          event.preventDefault();
          return;
        }

        // Get context around the selection
        const { contextBefore, contextAfter } = getSelectionContext(selection);

        // Send message to parent window (InterlinkingDashboard)
        window.parent.postMessage({
          type: 'TEXT_SELECTED',
          text: selectedText,
          contextBefore,
          contextAfter,
        }, '*');
      }, 10);
    };

    // Handle click on existing interlinks
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const interlinkElement = target.closest('[data-interlink-id]') as HTMLAnchorElement;
      
      if (interlinkElement) {
        event.preventDefault();
        event.stopPropagation();
        
        const ruleId = interlinkElement.getAttribute('data-interlink-id');
        const url = interlinkElement.getAttribute('href') || '';
        const text = interlinkElement.textContent || '';
        
        window.parent.postMessage({
          type: 'LINK_CLICKED',
          ruleId,
          url,
          text,
          x: event.clientX,
          y: event.clientY,
        }, '*');
      }
    };

    // Add event listeners
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('click', handleClick, true);

    // Override any text selection prevention
    const preventDefaultHandler = (e: Event) => {
      e.stopPropagation();
    };
    
    document.addEventListener('selectstart', preventDefaultHandler, true);

    // Cleanup
    return () => {
      document.body.classList.remove('interlinking-mode');
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('selectstart', preventDefaultHandler, true);
    };
  }, [isInterlinkingMode]);

  // Don't render anything - this is just a behavior component
  return null;
}

/**
 * Wrapper component with Suspense boundary for useSearchParams
 */
export default function InterlinkingModeHandler() {
  return (
    <Suspense fallback={null}>
      <InterlinkingModeContent />
    </Suspense>
  );
}
