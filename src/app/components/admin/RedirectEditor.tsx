'use client';
import { Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

type RedirectType = 301 | 302;

interface PageOption {
  slug: string;
  path: string;
}

export default function RedirectEditor({ id }: { id?: string }) {
  const router = useRouter();
  const isEditing = Boolean(id);

  const [form, setForm] = useState({
    sourceUrl: '',
    destinationUrl: '',
    type: 301 as RedirectType,
    isActive: true,
    notes: '',
    createdAt: '' as string | Date,
  });
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(isEditing);
  const [error, setError] = useState<string | null>(null);
  const [pages, setPages] = useState<PageOption[]>([]);
  const [pagesLoading, setPagesLoading] = useState(false);
  const [useInternalPage, setUseInternalPage] = useState(true);
  const [selectedInternalPage, setSelectedInternalPage] = useState('');

  // Fetch available internal pages
  const fetchPages = useCallback(async () => {
    try {
      setPagesLoading(true);
      const response = await fetch('/api/all-slugs');
      if (!response.ok) throw new Error('Failed to fetch pages');
      const data = await response.json();
      const pageOptions: PageOption[] = (data.slugs || []).map((slug: string) => ({
        slug,
        path: `/${slug}`,
      }));
      setPages(pageOptions);
    } catch (err) {
      console.error('Error fetching pages:', err);
    } finally {
      setPagesLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  useEffect(() => {
    if (!isEditing) return;
    const run = async () => {
      try {
        const res = await fetch(`/api/admin/redirects/${id}`);
        const data = await res.json();
        if (res.ok) {
          const r = data.redirect;
          const destUrl = r.destinationUrl || '';
          setForm({
            sourceUrl: r.sourceUrl || '',
            destinationUrl: destUrl,
            type: (r.type as RedirectType) || 301,
            isActive: Boolean(r.isActive),
            notes: r.notes || '',
            createdAt: r.createdAt,
          });
          // Check if destination matches an internal page (only if pages are loaded)
          if (pages.length > 0) {
            const matchingPage = pages.find(p => p.path === destUrl);
            if (matchingPage) {
              setUseInternalPage(true);
              setSelectedInternalPage(destUrl);
            } else {
              setUseInternalPage(false);
              setSelectedInternalPage('');
            }
          } else {
            // If pages aren't loaded yet, check if it looks like an internal path
            if (destUrl.startsWith('/') && !destUrl.startsWith('http')) {
              setUseInternalPage(true);
              setSelectedInternalPage(destUrl);
            } else {
              setUseInternalPage(false);
              setSelectedInternalPage('');
            }
          }
        } else {
          setError(data.error || 'Failed to load redirect');
        }
      } finally {
        setInitializing(false);
      }
    };
    run();
  }, [id, isEditing, pages]);

  // Update internal page selection when pages are loaded and we're editing
  useEffect(() => {
    if (!isEditing || pages.length === 0 || !form.destinationUrl) return;
    const matchingPage = pages.find(p => p.path === form.destinationUrl);
    if (matchingPage && !useInternalPage) {
      setUseInternalPage(true);
      setSelectedInternalPage(form.destinationUrl);
    } else if (!matchingPage && useInternalPage && form.destinationUrl && !selectedInternalPage) {
      // Only switch to custom if we haven't explicitly selected an internal page
      setUseInternalPage(false);
    }
  }, [pages, isEditing, form.destinationUrl, useInternalPage, selectedInternalPage]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const method = isEditing ? 'PUT' : 'POST';
      const url = isEditing
        ? `/api/admin/redirects/${id}`
        : '/api/admin/redirects';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceUrl: form.sourceUrl.trim() || undefined,
          destinationUrl: form.destinationUrl.trim() || undefined,
          type: form.type,
          isActive: form.isActive,
          notes: form.notes || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save redirect');
      router.push('/admin/redirects');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save redirect');
    } finally {
      setLoading(false);
    }
  };

  if (initializing) {
    return (
      <div className="flex items-center justify-center p-6 text-gray-600">
        <Loader2 className="animate-spin h-5 w-5 mr-2" /> Loading...
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm max-w-3xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Source URL
          </label>
          <input
            placeholder="Full path e.g. /blogs/old-post or /healthcare"
            value={form.sourceUrl}
            onChange={e => {
              let value = e.target.value.trim()
              // Normalize: if it's a full URL, extract pathname; if it's a path without leading slash, add it
              if (value && !value.startsWith('/')) {
                try {
                  const urlObj = new URL(value)
                  value = urlObj.pathname
                } catch {
                  // Not a valid URL, assume it's a path and add leading slash
                  value = '/' + value
                }
              }
              setForm(prev => ({ ...prev, sourceUrl: value }))
            }}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary"
          />
          <p className="mt-1 text-xs text-gray-500">
            Enter the old URL path (e.g., /healthcare). Full URLs will be automatically converted to paths.
          </p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Destination URL
          </label>
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="destination-internal"
                  checked={useInternalPage}
                  onChange={() => {
                    setUseInternalPage(true);
                    if (selectedInternalPage) {
                      setForm(prev => ({ ...prev, destinationUrl: selectedInternalPage }));
                    }
                  }}
                  className="w-4 h-4 text-primary focus:ring-primary"
                />
                <label htmlFor="destination-internal" className="text-sm text-gray-700 cursor-pointer">
                  Select Internal Page
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="destination-custom"
                  checked={!useInternalPage}
                  onChange={() => setUseInternalPage(false)}
                  className="w-4 h-4 text-primary focus:ring-primary"
                />
                <label htmlFor="destination-custom" className="text-sm text-gray-700 cursor-pointer">
                  Custom URL
                </label>
              </div>
            </div>

            {useInternalPage ? (
              <div>
                <select
                  value={selectedInternalPage}
                  onChange={e => {
                    const selectedPath = e.target.value;
                    setSelectedInternalPage(selectedPath);
                    setForm(prev => ({ ...prev, destinationUrl: selectedPath }));
                  }}
                  disabled={pagesLoading}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary bg-white"
                >
                  <option value="">-- Select internal page --</option>
                  {pages.map(page => (
                    <option key={page.path} value={page.path}>
                      {page.path}
                    </option>
                  ))}
                </select>
                {pagesLoading && (
                  <p className="mt-1 text-xs text-gray-500">Loading pages...</p>
                )}
                {selectedInternalPage && (
                  <p className="mt-1 text-xs text-gray-500">
                    Selected: <span className="font-mono">{selectedInternalPage}</span>
                  </p>
                )}
              </div>
            ) : (
              <input
                placeholder="Full path e.g. /blogs/new-post or external URL"
                value={form.destinationUrl}
                onChange={e =>
                  setForm(prev => ({ ...prev, destinationUrl: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                type="text"
              />
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Redirection Type
          </label>
          <div className="flex gap-2">
            {[301, 302].map(v => (
              <button
                key={v}
                type="button"
                onClick={() =>
                  setForm(prev => ({ ...prev, type: v as RedirectType }))
                }
                className={`px-3 py-2 text-sm rounded-md border ${form.type === v ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                {v}{' '}
                {v === 301
                  ? 'Permanent Move'
                  : v === 302
                    ? 'Temporary Move'
                    : 'Temporary Redirect'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            value={form.isActive ? 'active' : 'inactive'}
            onChange={e =>
              setForm(prev => ({
                ...prev,
                isActive: e.target.value === 'active',
              }))
            }
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary"
          >
            <option value="active">Activate</option>
            <option value="inactive">Deactivate</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <input
            value={form.notes}
            onChange={e =>
              setForm(prev => ({ ...prev, notes: e.target.value }))
            }
            placeholder="Optional notes"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary"
          />
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => router.push('/admin/redirects')}
          className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-white hover:opacity-90 disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}{' '}
          Save Redirection
        </button>
      </div>
    </form>
  );
}
