"use client";

import { SearchBar } from '@/app/components/ui/SearchBar';
import { Badge, Box, Text } from '@radix-ui/themes';
import {
  CheckCircle,
  Globe,
  Link2,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
  X,
  XCircle
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

interface InterlinkRule {
  _id: string;
  pagePath: string;
  selectedText: string;
  contextBefore: string;
  contextAfter: string;
  url: string;
  color?: string; // CSS color (hex etc.) for link text
  rel?: string | null; // Link rel attribute: 'nofollow' or null (dofollow)
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface PageOption {
  slug: string;
  path: string;
}

interface InterlinkingDashboardProps {
  refreshKey?: number;
  onRefresh?: () => void;
}

const DEFAULT_INTERLINK_COLOR = '#2563eb';
const PRESET_COLORS: Array<{ label: string; value: string }> = [
  { label: 'Blue (default)', value: '#2563eb' },
  { label: 'Green', value: '#16a34a' },
  { label: 'Red', value: '#dc2626' },
  { label: 'Orange', value: '#ea580c' },
  { label: 'Purple', value: '#7c3aed' },
  { label: 'Pink', value: '#db2777' },
  { label: 'Black', value: '#111827' },
];

export default function InterlinkingDashboard({
  refreshKey,
  onRefresh,
}: InterlinkingDashboardProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pages, setPages] = useState<PageOption[]>([]);
  const [selectedPage, setSelectedPage] = useState<string>('');
  const [rules, setRules] = useState<InterlinkRule[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [contextBefore, setContextBefore] = useState('');
  const [contextAfter, setContextAfter] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [targetPage, setTargetPage] = useState('');
  const [useCustomUrl, setUseCustomUrl] = useState(false);
  const [rel, setRel] = useState<string | null>(null); // null = dofollow, 'nofollow' = nofollow
  const [saving, setSaving] = useState(false);
  const [colorTab, setColorTab] = useState<'preset' | 'picker'>('preset');
  const [presetColor, setPresetColor] = useState(DEFAULT_INTERLINK_COLOR);
  const [customColor, setCustomColor] = useState(DEFAULT_INTERLINK_COLOR);
  const [iframeKey, setIframeKey] = useState(0);
  const [internalRefreshKey, setInternalRefreshKey] = useState(0);
  const [iframeReady, setIframeReady] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{
    show: boolean;
    rule: InterlinkRule | null;
    x: number;
    y: number;
  }>({ show: false, rule: null, x: 0, y: 0 });

  // Fetch available pages
  const fetchPages = useCallback(async () => {
    try {
      const response = await fetch('/api/all-slugs');
      if (!response.ok) throw new Error('Failed to fetch pages');
      const data = await response.json();
      const pageOptions: PageOption[] = (data.slugs || [])
        .filter((slug: string) => {
          // Exclude blog and post pages
          return !slug.startsWith('blogs/') && !slug.startsWith('posts/');
        })
        .map((slug: string) => ({
          slug,
          path: `/${slug}`,
        }));
      setPages(pageOptions);
    } catch (err) {
      console.error('Error fetching pages:', err);
      setError('Failed to load pages');
    }
  }, []);

  // Fetch interlink rules
  const fetchRules = useCallback(async () => {
    if (!selectedPage) {
      setRules([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams({
        path: selectedPage,
        ...(searchTerm && { search: searchTerm }),
        ...(statusFilter !== 'all' && { status: statusFilter }),
      });

      const response = await fetch(`/api/interlinking?${params}`);
      if (!response.ok) throw new Error('Failed to fetch interlink rules');

      const data = await response.json();
      setRules(data.rules || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load interlink rules');
    } finally {
      setLoading(false);
    }
  }, [selectedPage, searchTerm, statusFilter]);

  // Listen for messages from iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'TEXT_SELECTED') {
        setSelectedText(event.data.text);
        setContextBefore(event.data.contextBefore || '');
        setContextAfter(event.data.contextAfter || '');
        setEditingRuleId(null);
        setColorTab('preset');
        setPresetColor(DEFAULT_INTERLINK_COLOR);
        setCustomColor(DEFAULT_INTERLINK_COLOR);
        setShowModal(true);
      } else if (event.data.type === 'LINK_CLICKED') {
        // Find the rule by URL and selected text or ruleId
        const clickedRule = event.data.ruleId
          ? rules.find((r) => r._id === event.data.ruleId)
          : rules.find((r) => r.url === event.data.url && r.selectedText === event.data.text);
        if (clickedRule) {
          const iframe = document.querySelector('iframe[title="Page Preview"]') as HTMLIFrameElement;
          if (iframe) {
            requestAnimationFrame(() => {
              const iframeRect = iframe.getBoundingClientRect();
              setContextMenu({
                show: true,
                rule: clickedRule,
                x: iframeRect.left + (event.data.x || 0),
                y: iframeRect.top + (event.data.y || 0) + 20,
              });
            });
          } else {
            setContextMenu({
              show: true,
              rule: clickedRule,
              x: event.data.x || 0,
              y: (event.data.y || 0) + 20,
            });
          }
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [rules]);

  // Save interlink rule (create or update)
  const handleSave = useCallback(async () => {
    if (!selectedText.trim()) {
      alert('Please provide selected text');
      return;
    }

    const target = useCustomUrl ? targetUrl : targetPage;
    if (!target.trim()) {
      alert('Please provide target URL');
      return;
    }

    if (!selectedPage) {
      alert('Please select a page first');
      return;
    }

    try {
      setSaving(true);
      const url = useCustomUrl ? targetUrl : targetPage;
      const chosenColor = (colorTab === 'preset' ? presetColor : customColor) || DEFAULT_INTERLINK_COLOR;

      const isEditing = !!editingRuleId;
      const url_path = isEditing ? `/api/interlinking/${editingRuleId}` : '/api/interlinking';
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url_path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pagePath: selectedPage,
          selectedText: selectedText.trim(),
          contextBefore: contextBefore.trim(),
          contextAfter: contextAfter.trim(),
          url: url.trim(),
          color: chosenColor,
          rel: rel,
          ...(isEditing ? {} : { isActive: true }),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to ${isEditing ? 'update' : 'save'} interlink`);
      }

      // Reset form
      setShowModal(false);
      setEditingRuleId(null);
      setSelectedText('');
      setContextBefore('');
      setContextAfter('');
      setTargetUrl('');
      setTargetPage('');
      setUseCustomUrl(false);
      setRel(null);
      setColorTab('preset');
      setPresetColor(DEFAULT_INTERLINK_COLOR);
      setCustomColor(DEFAULT_INTERLINK_COLOR);

      // Refresh rules
      fetchRules();
      setInternalRefreshKey(prev => prev + 1);
      setIframeKey(prev => prev + 1); // Refresh iframe preview
      if (onRefresh) onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to save interlink');
    } finally {
      setSaving(false);
    }
  }, [
    selectedText,
    targetUrl,
    targetPage,
    useCustomUrl,
    rel,
    colorTab,
    presetColor,
    customColor,
    selectedPage,
    contextBefore,
    contextAfter,
    editingRuleId,
    fetchRules,
    onRefresh,
  ]);

  // Handle edit
  const handleEdit = useCallback((rule: InterlinkRule) => {
    setEditingRuleId(rule._id);
    setSelectedText(rule.selectedText);
    setContextBefore(rule.contextBefore);
    setContextAfter(rule.contextAfter);

    // Check if URL is in pages list
    const isInternalPage = pages.some(p => p.path === rule.url);
    if (isInternalPage) {
      setUseCustomUrl(false);
      setTargetPage(rule.url);
      setTargetUrl('');
    } else {
      setUseCustomUrl(true);
      setTargetUrl(rule.url);
      setTargetPage('');
    }

    setRel(rule.rel ?? null);
    const ruleColor = (rule.color && String(rule.color).trim()) ? String(rule.color).trim() : DEFAULT_INTERLINK_COLOR;
    const isPreset = PRESET_COLORS.some((c) => c.value.toLowerCase() === ruleColor.toLowerCase());
    if (isPreset) {
      setColorTab('preset');
      setPresetColor(ruleColor);
      setCustomColor(ruleColor);
    } else {
      setColorTab('picker');
      setCustomColor(ruleColor);
      setPresetColor(DEFAULT_INTERLINK_COLOR);
    }
    setContextMenu({ show: false, rule: null, x: 0, y: 0 });
    setShowModal(true);
  }, [pages]);

  // Delete rule
  const handleDelete = useCallback(
    async (id: string) => {
      if (!confirm('Are you sure you want to delete this interlink?')) return;

      try {
        const response = await fetch(`/api/interlinking/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) throw new Error('Failed to delete interlink');

        fetchRules();
        setInternalRefreshKey(prev => prev + 1);
        setIframeKey(prev => prev + 1); // Refresh iframe preview
        if (onRefresh) onRefresh();
      } catch (err) {
        alert(err instanceof Error ? err.message : 'Failed to delete interlink');
      }
    },
    [fetchRules, onRefresh]
  );

  // Toggle active status
  const handleToggleActive = useCallback(
    async (rule: InterlinkRule) => {
      try {
        const response = await fetch(`/api/interlinking/${rule._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            isActive: !rule.isActive,
          }),
        });

        if (!response.ok) throw new Error('Failed to update interlink');

        fetchRules();
        setInternalRefreshKey(prev => prev + 1);
        setIframeKey(prev => prev + 1); // Refresh iframe preview
        if (onRefresh) onRefresh();
      } catch (err) {
        alert(err instanceof Error ? err.message : 'Failed to update interlink');
      }
    },
    [fetchRules, onRefresh]
  );

  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  useEffect(() => {
    fetchRules();
  }, [fetchRules, refreshKey, internalRefreshKey]);

  // Update iframe when page changes - add delay to prevent concurrent server overload
  useEffect(() => {
    if (!selectedPage) {
      setIframeReady(false);
      return;
    }
    
    // Reset iframe ready state when page changes
    setIframeReady(false);
    
    // Small delay to let the rules fetch complete first
    // This prevents multiple concurrent database operations from overwhelming the server
    const timer = setTimeout(() => {
      setIframeKey(prev => prev + 1);
      setIframeReady(true);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [selectedPage]);

  const filteredRules = rules.filter(rule => {
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      return (
        rule.selectedText.toLowerCase().includes(searchLower) ||
        rule.url.toLowerCase().includes(searchLower) ||
        rule.pagePath.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Interlinking Management</h1>
            <p className="text-sm text-gray-600 mt-1">
              Select text on any page to create interlinks automatically
            </p>
          </div>
          <button
            onClick={() => {
              fetchPages();
              fetchRules();
            }}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>

        {/* Page Selector */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Page to Manage Interlinks
          </label>
          <select
            value={selectedPage}
            onChange={e => setSelectedPage(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">-- Select a page --</option>
            {pages.map(page => (
              <option key={page.path} value={page.path}>
                {page.path}
              </option>
            ))}
          </select>
        </div>

        {/* Preview iframe */}
        {selectedPage && (
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Page Preview (Select text to create interlink)
            </label>
            <div className="border border-gray-300 rounded-lg overflow-hidden">
              {!iframeReady ? (
                <div className="w-full h-[900px] flex items-center justify-center bg-gray-50">
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                    <span className="text-gray-500">Loading page preview...</span>
                  </div>
                </div>
              ) : (
                <iframe
                  key={iframeKey}
                  src={`${selectedPage}?interlinkingMode=1`}
                  className="w-full h-[900px] border-0"
                  title="Page Preview"
                  loading="lazy"
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Rules List */}
      {selectedPage && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Interlink Rules</h2>
            <div className="flex items-center gap-4">
              <SearchBar
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder="Search interlinks..."
                className="w-64"
              />
              <select
                value={statusFilter}
                onChange={e =>
                  setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')
                }
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">All Status</option>
                <option value="active">Active Only</option>
                <option value="inactive">Inactive Only</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
            </div>
          ) : error ? (
            <Box className="bg-red-50 border border-red-200 rounded-lg p-4">
              <Text className="text-red-800">{error}</Text>
            </Box>
          ) : filteredRules.length === 0 ? (
            <Box className="text-center py-12">
              <Link2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <Text className="text-gray-600">No interlink rules found</Text>
              <Text size="2" className="text-gray-500 mt-2">
                Select text in the preview above to create your first interlink
              </Text>
            </Box>
          ) : (
            <div className="space-y-3">
              {filteredRules.map(rule => (
                <div
                  key={rule._id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge
                          color={rule.isActive ? 'green' : 'gray'}
                          variant="soft"
                          className="text-xs"
                        >
                          {rule.isActive ? (
                            <>
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Active
                            </>
                          ) : (
                            <>
                              <XCircle className="h-3 w-3 mr-1" />
                              Inactive
                            </>
                          )}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          Text: &quot;<strong>{rule.selectedText}</strong>&quot;
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Globe className="h-4 w-4" />
                          Links to: {rule.url}
                        </span>
                        <Badge
                          color={rule.rel === 'nofollow' ? 'orange' : 'blue'}
                          variant="soft"
                          className="text-xs"
                        >
                          {rule.rel === 'nofollow' ? 'nofollow' : 'dofollow'}
                        </Badge>
                      </div>
                      {(rule.contextBefore || rule.contextAfter) && (
                        <div className="mt-2 text-xs text-gray-500">
                          Context: ...{rule.contextBefore}
                          <strong className="text-gray-700">{rule.selectedText}</strong>
                          {rule.contextAfter}...
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleActive(rule)}
                        className="px-3 py-1 text-sm rounded-md border border-gray-300 hover:bg-gray-100 transition-colors"
                        title={rule.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {rule.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDelete(rule._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Context Menu */}
      {contextMenu.show && contextMenu.rule && (
        <div className="fixed inset-0 z-50" onClick={() => setContextMenu({ show: false, rule: null, x: 0, y: 0 })}>
          <div
            className="absolute bg-white rounded-lg shadow-xl border border-gray-200 py-2 min-w-[180px]"
            style={{ left: `${contextMenu.x}px`, top: `${contextMenu.y}px` }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                handleToggleActive(contextMenu.rule!);
                setContextMenu({ show: false, rule: null, x: 0, y: 0 });
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
            >
              {contextMenu.rule.isActive ? (
                <>
                  <XCircle className="h-4 w-4" />
                  Deactivate
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4" />
                  Activate
                </>
              )}
            </button>
            <button
              onClick={() => handleEdit(contextMenu.rule!)}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
            >
              <Link2 className="h-4 w-4" />
              Edit
            </button>
            <button
              onClick={() => {
                handleDelete(contextMenu.rule!._id);
                setContextMenu({ show: false, rule: null, x: 0, y: 0 });
              }}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Create/Edit Interlink Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingRuleId ? 'Edit Interlink' : 'Create Interlink'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Selected Text
                </label>
                {editingRuleId ? (
                  <input
                    type="text"
                    value={selectedText}
                    onChange={(e) => setSelectedText(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <div className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-md">
                    <strong>{selectedText}</strong>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Context Before
                </label>
                {editingRuleId ? (
                  <input
                    type="text"
                    value={contextBefore}
                    onChange={(e) => setContextBefore(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Text before the selected text"
                  />
                ) : (
                  contextBefore && (
                    <div className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-600">
                      ...{contextBefore}
                    </div>
                  )
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Context After
                </label>
                {editingRuleId ? (
                  <input
                    type="text"
                    value={contextAfter}
                    onChange={(e) => setContextAfter(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Text after the selected text"
                  />
                ) : (
                  contextAfter && (
                    <div className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-600">
                      {contextAfter}...
                    </div>
                  )
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Link Target
                </label>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      id="target-page"
                      checked={!useCustomUrl}
                      onChange={() => setUseCustomUrl(false)}
                      className="w-4 h-4"
                    />
                    <label htmlFor="target-page" className="text-sm text-gray-700">
                      Select Internal Page
                    </label>
                  </div>
                  {!useCustomUrl && (
                    <select
                      value={targetPage}
                      onChange={e => setTargetPage(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">-- Select target page --</option>
                      {pages.map(page => (
                        <option key={page.path} value={page.path}>
                          {page.path}
                        </option>
                      ))}
                    </select>
                  )}

                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      id="custom-url"
                      checked={useCustomUrl}
                      onChange={() => setUseCustomUrl(true)}
                      className="w-4 h-4"
                    />
                    <label htmlFor="custom-url" className="text-sm text-gray-700">
                      Custom URL
                    </label>
                  </div>
                  {useCustomUrl && (
                    <input
                      type="text"
                      value={targetUrl}
                      onChange={e => setTargetUrl(e.target.value)}
                      placeholder="https://example.com or /internal-path"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Link Type
                </label>
                <div className="flex items-center gap-3 text-sm">
                  <label
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-md border transition-colors cursor-pointer ${rel === null
                      ? 'bg-green-50 text-green-700 border-green-300'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                  >
                    <input
                      type="radio"
                      name="rel-type"
                      checked={rel === null}
                      onChange={() => setRel(null)}
                      className="accent-green-600"
                    />
                    <span>dofollow</span>
                    {rel === null && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 border border-green-300">
                        active
                      </span>
                    )}
                  </label>
                  <label
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-md border transition-colors cursor-pointer ${rel === 'nofollow'
                      ? 'bg-green-50 text-green-700 border-green-300'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                  >
                    <input
                      type="radio"
                      name="rel-type"
                      checked={rel === 'nofollow'}
                      onChange={() => setRel('nofollow')}
                      className="accent-green-600"
                    />
                    <span>nofollow</span>
                    {rel === 'nofollow' && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 border border-green-300">
                        active
                      </span>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Link Color
                </label>

                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="inline-flex rounded-md border border-gray-300 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setColorTab('preset')}
                      className={`px-3 py-2 text-sm transition-colors ${colorTab === 'preset'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                      Presets
                    </button>
                    <button
                      type="button"
                      onClick={() => setColorTab('picker')}
                      className={`px-3 py-2 text-sm transition-colors ${colorTab === 'picker'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                      Picker
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Preview</span>
                    <span
                      className="px-2 py-1 rounded border border-gray-200 text-sm"
                      style={{ color: (colorTab === 'preset' ? presetColor : customColor) || DEFAULT_INTERLINK_COLOR }}
                    >
                      {selectedText || 'Interlink text'}
                    </span>
                  </div>
                </div>

                {colorTab === 'preset' ? (
                  <select
                    value={presetColor}
                    onChange={(e) => {
                      setPresetColor(e.target.value);
                      setCustomColor(e.target.value);
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {PRESET_COLORS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label} ({c.value})
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={customColor}
                      onChange={(e) => setCustomColor(e.target.value)}
                      className="h-10 w-14 p-1 border border-gray-300 rounded-md"
                      aria-label="Pick color"
                    />
                    <input
                      type="text"
                      value={customColor}
                      onChange={(e) => setCustomColor(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="#2563eb"
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving || !selectedText || (!targetUrl && !targetPage)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {editingRuleId ? 'Updating...' : 'Saving...'}
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      {editingRuleId ? 'Update Link' : 'Save Link'}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



