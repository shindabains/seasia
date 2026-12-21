"use client"
import Image from 'next/image';

import {
  FileText,
  Loader2,
  Newspaper,
  Upload,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ActionButtons from './ActionButtons';
import BlogPreview from './BlogPreview';
import ContentEditor from './ContentEditor';
import FloatingChecklist, { ChecklistItem } from './FloatingChecklist';
import LinkModal from './LinkModal';
import SEOSettings from './SEOSettings';
import { ToastContainer, useToast } from '@/app/components/ui/ToastContainer';
import { compressImageIfNeeded, compressImage } from '@/lib/utils/imageCompression';

// TipTap imports
import { Mark, mergeAttributes } from '@tiptap/core';
import Color from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import ImageExtension from '@tiptap/extension-image';
import LinkExtension from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import { Table } from '@tiptap/extension-table';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import TableRow from '@tiptap/extension-table-row';
import TextAlign from '@tiptap/extension-text-align';
import { TextStyle } from '@tiptap/extension-text-style';
import Underline from '@tiptap/extension-underline';
import { EditorView } from '@tiptap/pm/view';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

// removed unused User interface

interface NewsPrEditorProps {
  newsPrId?: string;
  initialPostType?: 'News' | 'Press Release';
}

// Custom extension for keyword highlighting
const KeywordHighlight = Mark.create({
  name: 'keywordHighlight',

  addOptions() {
    return {
      keywords: [],
    };
  },

  addAttributes() {
    return {
      keyword: {
        default: null,
        parseHTML: element => element.getAttribute('data-keyword'),
        renderHTML: attributes => {
          if (!attributes.keyword) {
            return {};
          }

          return {
            'data-keyword': attributes.keyword,
            'class': 'keyword-highlight',
          };
        },
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-keyword]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes), 0];
  },
});

// Categories are now loaded dynamically from admin Categories module

export default function NewsPrEditor({ newsPrId, initialPostType = 'News' }: NewsPrEditorProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const { showToast, removeToast, toasts } = useToast();

  // Determine the initial postType - use initialPostType for new items, or default to 'News'
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    featuredImage: '',
    featuredImageAlt: '',
    author: '',
    editor: '',
    tags: [] as string[],
    status: 'Draft',
    publishDate: '',
    publishTime: '',
    metaTitle: '',
    metaDescription: '',
    focusKeywords: '',
    canonicalUrl: '',
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    schemaMarkup: '',
    enableSchema: true,
    postType: initialPostType,
  });

  // Ensure postType is set from initialPostType when creating new content (not editing)
  useEffect(() => {
    if (!newsPrId && initialPostType) {
      setFormData(prev => ({
        ...prev,
        postType: initialPostType
      }));
    }
  }, [initialPostType, newsPrId]);

  const [showPreview, setShowPreview] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [availableAuthors, setAvailableAuthors] = useState<Array<{ id: string; name: string; fullName: string }>>([]);
  const [allCategories, setAllCategories] = useState<Array<{ name: string; type?: string }>>([]);
  const [lockAuthorForEditor, setLockAuthorForEditor] = useState(false);
  const sessionEditorName = useMemo(() => {
    const name = (session as unknown as { user?: { name?: string; email?: string } })?.user?.name;
    const email = (session as unknown as { user?: { name?: string; email?: string } })?.user?.email;
    return name || email || '';
  }, [session]);
  const sessionRole = useMemo(() => {
    return (session as unknown as { user?: { role?: 'Admin' | 'Editor' | 'Author' } })?.user?.role || 'Author';
  }, [session]);

  // SEO completion status
  const [seoComplete, setSeoComplete] = useState(false);

  // Keyword density analysis
  const [keywordDensity, setKeywordDensity] = useState<{
    keyword: string;
    count: number;
    density: number;
    status: 'optimal' | 'too-low' | 'too-high';
  }[]>([]);

  // TipTap Editor setup
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      Color,
      Underline,
      Subscript,
      Superscript,
      Highlight.configure({
        multicolor: true,
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
        alignments: ['left', 'center', 'right', 'justify'],
      }),
      KeywordHighlight,
      ImageExtension.configure({
        HTMLAttributes: {
          class: 'max-w-full h-auto rounded-lg',
        },
      }),
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 hover:text-blue-800 underline',
          // Allow rel to be set per-link for SEO control
          rel: null,
        },
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableCell,
      TableHeader,
      Placeholder.configure({
        placeholder: 'Write your news & PR content here...',
      }),
    ],
    content: formData.content || '<p></p>',
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      setFormData(prev => ({ ...prev, content: html }));

      // Real-time validation
      validateField('content', html);
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose-base lg:prose-lg max-w-none focus:outline-none min-h-[300px] p-4 keyword-editor',
      },
      handleKeyDown: (_view: EditorView, event: KeyboardEvent) => {
        if (!editor) return false;

        // Bold: Ctrl+B or Cmd+B
        if ((event.ctrlKey || event.metaKey) && event.key === 'b') {
          event.preventDefault();
          editor.chain().focus().toggleBold().run();
          return true;
        }

        // Italic: Ctrl+I or Cmd+I
        if ((event.ctrlKey || event.metaKey) && event.key === 'i') {
          event.preventDefault();
          editor.chain().focus().toggleItalic().run();
          return true;
        }

        // Underline: Ctrl+U or Cmd+U
        if ((event.ctrlKey || event.metaKey) && event.key === 'u') {
          event.preventDefault();
          editor.chain().focus().toggleUnderline().run();
          return true;
        }

        // Code: Ctrl+` or Cmd+`
        if ((event.ctrlKey || event.metaKey) && event.key === '`') {
          event.preventDefault();
          editor.chain().focus().toggleCode().run();
          return true;
        }

        // Code Block: Ctrl+Shift+`
        if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === '~') {
          event.preventDefault();
          editor.chain().focus().toggleCodeBlock().run();
          return true;
        }

        // Subscript: Ctrl+,
        if ((event.ctrlKey || event.metaKey) && event.key === ',') {
          event.preventDefault();
          editor.chain().focus().toggleSubscript().run();
          return true;
        }

        // Superscript: Ctrl+.
        if ((event.ctrlKey || event.metaKey) && event.key === '.') {
          event.preventDefault();
          editor.chain().focus().toggleSuperscript().run();
          return true;
        }

        // Clear formatting: Ctrl+\
        if ((event.ctrlKey || event.metaKey) && event.key === '\\') {
          event.preventDefault();
          editor.chain().focus().clearNodes().unsetAllMarks().run();
          return true;
        }

        // Undo: Ctrl+Z or Cmd+Z
        if ((event.ctrlKey || event.metaKey) && event.key === 'z' && !event.shiftKey) {
          event.preventDefault();
          editor.chain().focus().undo().run();
          return true;
        }

        // Redo: Ctrl+Y, Ctrl+Shift+Z, or Cmd+Y, Cmd+Shift+Z
        if (
          ((event.ctrlKey || event.metaKey) && event.key === 'y') ||
          ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'Z')
        ) {
          event.preventDefault();
          editor.chain().focus().redo().run();
          return true;
        }

        // Link: Ctrl+K or Cmd+K
        if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
          event.preventDefault();
          // Open custom link modal instead of browser prompt
          const attrs = editor.getAttributes('link');
          setInitialLinkUrl((attrs?.href as string) || '');
          setInitialLinkRel((attrs?.rel as string) ?? null);
          setInitialOpenInNewTab(((attrs?.target as string) || '') === '_blank');
          setIsLinkModalOpen(true);
          return true;
        }

        return false;
      },
      handlePaste: (_view, event) => {
        const items = event.clipboardData?.items;
        if (!items) return false;

        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          if (item.type.indexOf('image') !== -1) {
            const file = item.getAsFile();
            if (file) {
              // Validate file type
              const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
              if (!allowedTypes.includes(file.type)) {
                event.preventDefault();
                showToast('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.', 'error');
                return true;
              }

              // Prevent default and handle compression/upload manually
              event.preventDefault();

              // Handle upload asynchronously with compression
              (async () => {
                try {
                  // Compress image if needed (will compress to below 1MB)
                  let compressedFile = await compressImageIfNeeded(file, showToast);

                  // Verify compression worked
                  const maxSizeBytes = 1 * 1024 * 1024; // 1MB
                  if (compressedFile.size > maxSizeBytes) {
                    console.warn(`Compressed file is still ${(compressedFile.size / (1024 * 1024)).toFixed(2)}MB, attempting more aggressive compression...`);
                    compressedFile = await compressImage(compressedFile, 0.95, 0.5);
                    if (compressedFile.size > maxSizeBytes) {
                      throw new Error(`Unable to compress image below 1MB. Final size: ${(compressedFile.size / (1024 * 1024)).toFixed(2)}MB`);
                    }
                  }

                  const formDataUpload = new FormData();
                  formDataUpload.append('file', compressedFile);

                  const response = await fetch('/api/admin/media/upload', {
                    method: 'POST',
                    body: formDataUpload,
                  });

                  if (!response.ok) {
                    const contentType = response.headers.get('content-type');
                    let errorData;
                    if (contentType && contentType.includes('application/json')) {
                      errorData = await response.json();
                    } else {
                      const text = await response.text();
                      throw new Error(text || 'Failed to upload image');
                    }
                    throw new Error(errorData.error || 'Failed to upload image');
                  }

                  const result = await response.json();

                  // Insert image into editor
                  if (editor && result.fileUrl) {
                    editor.chain().focus().setImage({ src: result.fileUrl }).run();
                    showToast('Image uploaded successfully!', 'success');
                  }
                } catch (err) {
                  console.error('Image upload error:', err);
                  showToast(err instanceof Error ? err.message : 'Failed to upload image', 'error');
                }
              })();

              return true;
            }
          }
        }
        return false;
      },
      handleDrop: (_view, event) => {
        const files = event.dataTransfer?.files;
        if (!files || files.length === 0) return false;

        const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
        if (imageFiles.length === 0) return false;

        event.preventDefault();

        for (const file of imageFiles) {
          // Validate file type
          const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
          if (!allowedTypes.includes(file.type)) {
            showToast('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.', 'error');
            return true;
          }

          // Handle upload asynchronously with compression
          (async () => {
            try {
              // Compress image if needed (will compress to below 1MB)
              let compressedFile = await compressImageIfNeeded(file, showToast);

              // Verify compression worked
              const maxSizeBytes = 1 * 1024 * 1024; // 1MB
              if (compressedFile.size > maxSizeBytes) {
                console.warn(`Compressed file is still ${(compressedFile.size / (1024 * 1024)).toFixed(2)}MB, attempting more aggressive compression...`);
                compressedFile = await compressImage(compressedFile, 0.95, 0.5);
                if (compressedFile.size > maxSizeBytes) {
                  throw new Error(`Unable to compress image below 1MB. Final size: ${(compressedFile.size / (1024 * 1024)).toFixed(2)}MB`);
                }
              }

              const formDataUpload = new FormData();
              formDataUpload.append('file', compressedFile);

              const response = await fetch('/api/admin/media/upload', {
                method: 'POST',
                body: formDataUpload,
              });

              if (!response.ok) {
                const contentType = response.headers.get('content-type');
                let errorData;
                if (contentType && contentType.includes('application/json')) {
                  errorData = await response.json();
                } else {
                  const text = await response.text();
                  throw new Error(text || 'Failed to upload image');
                }
                throw new Error(errorData.error || 'Failed to upload image');
              }

              const result = await response.json();

              // Insert image into editor
              if (editor && result.fileUrl) {
                editor.chain().focus().setImage({ src: result.fileUrl }).run();
                showToast('Image uploaded successfully!', 'success');
              }
            } catch (err) {
              console.error('Image upload error:', err);
              showToast(err instanceof Error ? err.message : 'Failed to upload image', 'error');
            }
          })();
        }

        return true;
      },
      handleDOMEvents: {
        click: (_view, event) => {
          const target = event.target as HTMLElement | null;
          if (target && target.closest('a')) {
            event.preventDefault();
            event.stopPropagation();
            return true;
          }
          return false;
        },
      },
    },
    immediatelyRender: false, // Prevent SSR hydration mismatches
  });

  // Update editor content when formData.content changes (for loading existing news-pr)
  useEffect(() => {
    if (editor && formData.content !== editor.getHTML()) {
      editor.commands.setContent(formData.content || '<p></p>');
    }
  }, [editor, formData.content]);

  // Lock Author field for editors when post was created by an Author and assigned to this editor
  useEffect(() => {
    const currentRole = sessionRole;
    const editorId = (session as unknown as { user?: { id?: string } })?.user?.id;

    if (!newsPrId || currentRole !== 'Editor' || !editorId) {
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const params = new URLSearchParams({
          postId: newsPrId,
          postType: 'news-pr',
          status: 'editor_assigned_pending_review',
          limit: '1'
        });

        const res = await fetch(`/api/admin/posts/workflow?${params.toString()}`, {
          credentials: 'include'
        });
        if (!res.ok) return;

        const data = await res.json();
        if (!data?.success || !Array.isArray(data.requests) || data.requests.length === 0) return;

        const req = data.requests[0] as {
          requesterRole?: 'Editor' | 'Author';
          assignedEditorId?: string | null;
          authorName?: string;
        };

        if (!cancelled && req.requesterRole === 'Author' && req.assignedEditorId === editorId) {
          setLockAuthorForEditor(true);
          if (req.authorName) {
            setFormData(prev => (prev.author ? prev : { ...prev, author: req.authorName! }));
          }
        }
      } catch (err) {
        console.warn('Failed to check workflow for author lock (news/pr):', err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [newsPrId, session, sessionRole]);

  // Ensure editor is ready before allowing uploads
  const [editorReady, setEditorReady] = useState(false);

  // Link modal state
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [initialLinkUrl, setInitialLinkUrl] = useState<string>('');
  const [initialLinkRel, setInitialLinkRel] = useState<string | null>(null);
  const [initialOpenInNewTab, setInitialOpenInNewTab] = useState<boolean>(true);

  const onConfirmLink = ({ url, rel, openInNewTab }: { url: string; rel: string | null; openInNewTab: boolean }) => {
    try {
      const attrs: { href: string; target?: string | null; rel?: string | null } = { href: url };
      if (rel !== null) attrs.rel = rel;
      if (openInNewTab) attrs.target = '_blank';
      editor?.chain().focus().extendMarkRange('link').setLink(attrs).run();
    } catch (e) {
      console.error('Error inserting link:', e);
      alert('Failed to insert link');
    } finally {
      setIsLinkModalOpen(false);
    }
  };

  useEffect(() => {
    if (editor) {
      setEditorReady(true);
    }
  }, [editor]);

  // Cleanup editor on unmount
  useEffect(() => {
    return () => {
      if (editor) {
        editor.destroy();
      }
    };
  }, [editor]);

  // Function declarations
  const loadNewsPrData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/news-pr/${newsPrId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch news & PR data');
      }
      const response_data = await response.json();
      const newsPr = response_data.newsPr; // Extract news-pr data from nested property

      // Update form data with news-pr data
      setFormData({
        title: newsPr.title || '',
        slug: newsPr.slug || '',
        content: newsPr.content || '',
        excerpt: newsPr.excerpt || '',
        featuredImage: newsPr.featuredImage || '',
        featuredImageAlt: newsPr.featuredImageAlt || '',
        author: newsPr.author || (sessionRole === 'Author' ? sessionEditorName : ''),
        editor: newsPr.editor || (sessionRole !== 'Author' ? sessionEditorName : ''),
        tags: newsPr.tags || [],
        status: newsPr.status || 'Draft',
        publishDate: newsPr.publishDate || '',
        publishTime: (() => {
          const raw = newsPr.publishTime;

          if (typeof raw !== 'string') return '';

          const value = raw.trim();

          // Case 1: Already correct → "08:30"
          if (/^\d{2}:\d{2}$/.test(value)) return value;

          // Case 2: Has seconds → "08:30:00"
          if (/^\d{2}:\d{2}:\d{2}/.test(value)) {
            return value.slice(0, 5);
          }

          // Case 3: ISO string → "2026-04-17T08:30:00.000Z"
          const isoMatch = value.match(/T(\d{2}:\d{2})/);
          if (isoMatch) return isoMatch[1];

          // Case 4: fallback → extract first HH:mm anywhere
          const fallback = value.match(/(\d{1,2}):(\d{2})/);
          if (fallback) {
            const h = fallback[1].padStart(2, '0');
            const m = fallback[2];
            return `${h}:${m}`;
          }

          return '';
        })(),
        metaTitle: newsPr.metaTitle || '',
        metaDescription: newsPr.metaDescription || '',
        focusKeywords: newsPr.focusKeywords || '',
        canonicalUrl: newsPr.canonicalUrl || '',
        ogTitle: newsPr.ogTitle || '',
        ogDescription: newsPr.ogDescription || '',
        ogImage: newsPr.ogImage || '',
        twitterTitle: newsPr.twitterTitle || '',
        twitterDescription: newsPr.twitterDescription || '',
        twitterImage: newsPr.twitterImage || '',
        schemaMarkup: newsPr.schemaMarkup || '',
        enableSchema: newsPr.enableSchema !== false,
        postType: ((newsPr as unknown as { postType?: string }).postType === 'Press Release' ? 'Press Release' : 'News') as 'News' | 'Press Release',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load news & PR data');
    } finally {
      setIsLoading(false);
    }
  }, [newsPrId, sessionEditorName, sessionRole]);

  const loadAuthors = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/authors/personal-data');
      if (response.ok) {
        const data = await response.json();
        if (data.success && Array.isArray(data.authors)) {
          const authorsList = data.authors
            .filter((author: { personalData?: { firstName?: string; lastName?: string } | null }) => {
              // Include authors that have personalData
              return author.personalData !== null && author.personalData !== undefined;
            })
            .map((author: { id: string; name: string; personalData?: { firstName?: string; lastName?: string } | null }) => {
              const firstName = author.personalData?.firstName?.trim() || '';
              const lastName = author.personalData?.lastName?.trim() || '';
              const fullName = `${firstName} ${lastName}`.trim();
              // Use fullName if available, otherwise fall back to author.name
              const displayName = fullName || author.name || '';
              return {
                id: author.id,
                name: author.name,
                fullName: displayName
              };
            })
            .filter((author: { fullName: string; name: string }) => {
              // Only filter out if both fullName and name are empty
              return author.fullName.trim().length > 0 || author.name.trim().length > 0;
            });
          setAvailableAuthors(authorsList);
        } else {
          console.warn('Invalid authors data structure (News/PR):', data);
        }
      } else {
        const errorText = await response.text();
        console.warn('Failed to fetch authors for news & PR:', response.status, errorText);
      }
    } catch (err) {
      console.error('Failed to load authors from API for news & PR:', err);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const params = new URLSearchParams({ limit: '1000', status: 'active' });
      // Add cache-busting timestamp to ensure fresh data
      params.append('_t', Date.now().toString());
      const response = await fetch(`/api/admin/categories?${params.toString()}`, {
        cache: 'no-store', // Prevent Next.js/browser caching
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache',
        }
      });
      if (response.ok) {
        const data = await response.json();
        if (data.categories && Array.isArray(data.categories)) {
          // Store full category objects with type information
          const categoriesWithType = data.categories.map((c: { name: string; type?: string }) => ({
            name: c.name,
            type: c.type
          })).filter((c: { name: string }) => c.name);
          setAllCategories(categoriesWithType);
        }
      } else {
        console.warn('Failed to fetch categories');
      }
    } catch (err) {
      console.warn('Failed to load categories from API:', err);
    }
  }, []);

  // Filter categories - show only categories with type "news" (news-pr categories)
  const filteredCategories = useMemo(() => {
    return allCategories.filter((cat: { name: string; type?: string }) => cat.type === 'news');
  }, [allCategories]);

  // Clear category selection only when categories have loaded AND the selected category no longer exists
  // (Don't clear while categories are still loading - that would wipe the loaded blog's category)
  useEffect(() => {
    if (formData.tags.length > 0 && filteredCategories.length > 0) {
      const selectedCategory = formData.tags[0];
      const categoryExists = filteredCategories.some((cat: { name: string }) => cat.name === selectedCategory);
      if (!categoryExists) {
        setFormData(prev => ({ ...prev, tags: [] }));
      }
    }
  }, [filteredCategories, formData.tags]);

  const highlightKeywordsInEditor = useCallback(() => {
    if (!editor || !formData.focusKeywords.trim()) return;

    const keywords = [...new Set(
      formData.focusKeywords
        .split(',')
        .map(k => k.trim().toLowerCase())
        .filter(k => k.length > 1) // Same filter as density calculation
    )];

    if (keywords.length === 0) return;

    try {
      // Clear existing highlights first
      editor.commands.unsetMark('keywordHighlight');

      // Get plain text from editor for consistent processing
      const plainText = editor.getText();

      if (!plainText.trim()) return;

      // Find all keyword positions
      const allPositions: { keyword: string; from: number; to: number }[] = [];

      keywords.forEach(keyword => {
        try {
          const regex = new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
          let match;
          while ((match = regex.exec(plainText)) !== null) {
            allPositions.push({
              keyword,
              from: match.index,
              to: match.index + match[0].length
            });
          }
        } catch (error) {
          console.warn(`Error creating regex for keyword "${keyword}":`, error);
        }
      });

      // Sort positions by index (descending) to avoid offset issues
      allPositions.sort((a, b) => b.from - a.from);

      // Apply highlights
      allPositions.forEach(({ keyword, from, to }) => {
        try {
          editor.commands.setTextSelection({ from, to });
          editor.commands.setMark('keywordHighlight', { keyword });
        } catch (error) {
          console.warn(`Error highlighting "${keyword}" at position ${from}-${to}:`, error);
        }
      });

      // Reset selection to end
      editor.commands.setTextSelection(editor.state.doc.content.size);
    } catch (error) {
      console.warn('Error highlighting keywords:', error);
    }
  }, [editor, formData.focusKeywords]);

  const calculateKeywordDensity = useCallback(() => {
    if (!formData.focusKeywords.trim() || !formData.content) {
      setKeywordDensity([]);
      return;
    }

    // Parse keywords (comma-separated, trim whitespace, remove duplicates)
    const keywords = [...new Set(
      formData.focusKeywords
        .split(',')
        .map(k => k.trim().toLowerCase())
        .filter(k => k.length > 1)
    )];

    if (keywords.length === 0) {
      setKeywordDensity([]);
      return;
    }

    // Use editor plain text when available to match UI stats; fallback to HTML-stripped content
    const sourceText = editor ? editor.getText() : formData.content.replace(/<[^>]*>/g, ' ');

    // Normalize: lowercase, remove punctuation, collapse spaces
    const normalizedText = sourceText
      .toLowerCase()
      .replace(/[^\w\s]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const words = normalizedText.length ? normalizedText.split(' ') : [];
    const totalWords = words.length;

    if (totalWords === 0) {
      setKeywordDensity([]);
      return;
    }

    // Calculate density for each keyword (supports single words and phrases)
    const densityData = keywords.map(rawKeyword => {
      const normalizedKeyword = rawKeyword
        .toLowerCase()
        .replace(/[^\w\s]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

      let count = 0;
      if (!normalizedKeyword) {
        return { keyword: rawKeyword, count: 0, density: 0, status: 'too-low' as const };
      }

      if (normalizedKeyword.includes(' ')) {
        const phrase = normalizedKeyword.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
        const regex = new RegExp(`\\b${phrase}\\b`, 'g');
        const matches = normalizedText.match(regex);
        count = matches ? matches.length : 0;
      } else {
        const target = normalizedKeyword;
        for (let i = 0; i < words.length; i++) {
          if (words[i] === target) count++;
        }
      }

      const density = (count / totalWords) * 100;

      let status: 'optimal' | 'too-low' | 'too-high';
      if (density < 1) status = 'too-low';
      else if (density > 3) status = 'too-high';
      else status = 'optimal';

      return {
        keyword: rawKeyword,
        count,
        density: Math.round(density * 100) / 100,
        status,
      };
    });

    setKeywordDensity(densityData);
  }, [formData.focusKeywords, formData.content, editor]);

  // Load news-pr data if editing
  // useEffect(() => {
  //   if (newsPrId) {
  //     loadNewsPrData();
  //   }
  //   loadAuthors();
  //   loadCategories();
  // }, [newsPrId, loadNewsPrData, loadCategories, loadAuthors]);


  const hasLoadedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!newsPrId) return;

    if (hasLoadedRef.current === newsPrId) return;
    hasLoadedRef.current = newsPrId;

    let isMounted = true;

    const init = async () => {
      try {
        await Promise.all([
          loadNewsPrData(),
          loadAuthors(),
          loadCategories(),
        ]);
      } catch (err) {
        console.error('Initialization failed:', err);
      }
    };

    init();

    return () => {
      isMounted = false;
    };
  }, [newsPrId, loadNewsPrData, loadAuthors, loadCategories]);





  // Reset when ID changes
  useEffect(() => {
    hasLoadedRef.current = null;
  }, [newsPrId]);

  // Refresh categories when window regains focus (e.g., after updating categories in another tab)
  useEffect(() => {
    const handleFocus = () => {
      loadCategories();
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [loadCategories]);

  // Lock editor to current session user for Admin/Editor only
  useEffect(() => {
    if (sessionRole !== 'Author' && sessionEditorName) {
      setFormData(prev => ({ ...prev, editor: sessionEditorName }));
    }
  }, [sessionEditorName, sessionRole]);

  // For logged-in Authors, pre-fill author name from session and keep editor empty
  useEffect(() => {
    if (sessionRole === 'Author' && sessionEditorName && !formData.author) {
      setFormData(prev => ({ ...prev, author: sessionEditorName, editor: '' }));
    }
  }, [sessionRole, sessionEditorName, formData.author]);

  // Load workflow notice (rework / rejected) for this News/PR post
  useEffect(() => {
    const loadWorkflowNotice = async () => {
      if (!newsPrId || !session) return;
      try {
        const params = new URLSearchParams({ postId: newsPrId, limit: '1' });
        const res = await fetch(`/api/admin/posts/workflow?${params.toString()}`, {
          cache: 'no-store'
        });
        if (!res.ok) return;
        const data = await res.json();
        const req = Array.isArray(data.requests) && data.requests.length > 0
          ? data.requests[0]
          : null;
        if (!req) return;

        const history = Array.isArray(req.history) ? req.history : [];
        const lastWithReason = [...history].reverse().find(
          (h: { type?: string; reason?: string }) => (h.type === 'rework_requested' || h.type === 'rejected') && h.reason
        );

        if (req.status === 'rework_requested' && lastWithReason?.reason) {
          setInfoMessage(`Rework requested by Admin: ${lastWithReason.reason}`);
        } else if (req.status === 'rejected' && lastWithReason?.reason) {
          setInfoMessage(`This post was rejected by Admin: ${lastWithReason.reason}`);
        } else {
          setInfoMessage(null);
        }
      } catch {
        // Ignore
      }
    };

    loadWorkflowNotice();
  }, [newsPrId, session]);



  useEffect(() => {
    if (formData.publishTime) {
      const fixed = String(formData.publishTime).slice(0, 5);

      if (fixed !== formData.publishTime) {
        setFormData(prev => ({
          ...prev,
          publishTime: fixed,
        }));
      }
    }
  }, [formData.publishTime]);

  // No periodic author refresh required when author is fixed to session user

  // Calculate keyword density when keywords or content change
  useEffect(() => {
    // Small delay to ensure editor content is updated
    const timeoutId = setTimeout(() => {
      calculateKeywordDensity();
    }, 100);
    return () => clearTimeout(timeoutId);
  }, [formData.focusKeywords, formData.content, editor, calculateKeywordDensity]);

  // Highlight keywords in editor when they change
  useEffect(() => {
    if (editor && formData.focusKeywords.trim()) {
      highlightKeywordsInEditor();
    }
  }, [formData.focusKeywords, editor, highlightKeywordsInEditor]);

  const validateSEOComplete = useCallback(() => {
    const missingFields: string[] = [];

    // Check required SEO fields
    if (!formData.metaTitle.trim()) {
      missingFields.push('Meta Title');
    }
    if (!formData.metaDescription.trim()) {
      missingFields.push('Meta Description');
    }
    if (!formData.focusKeywords.trim()) {
      missingFields.push('Focus Keywords');
    }
    if (!formData.ogTitle.trim()) {
      missingFields.push('Open Graph Title');
    }
    if (!formData.ogDescription.trim()) {
      missingFields.push('Open Graph Description');
    }
    if (!formData.ogImage.trim()) {
      missingFields.push('Open Graph Image');
    }
    if (!formData.twitterTitle.trim()) {
      missingFields.push('Twitter Title');
    }
    if (!formData.twitterDescription.trim()) {
      missingFields.push('Twitter Description');
    }
    if (!formData.twitterImage.trim()) {
      missingFields.push('Twitter Image');
    }
    if (!formData.schemaMarkup.trim()) {
      missingFields.push('Schema Markup');
    }

    return {
      isComplete: missingFields.length === 0,
      missingFields
    };
  }, [formData.metaTitle, formData.metaDescription, formData.focusKeywords, formData.ogTitle, formData.ogDescription, formData.ogImage, formData.twitterTitle, formData.twitterDescription, formData.twitterImage, formData.schemaMarkup]);

  // Update SEO completion status when SEO fields change
  useEffect(() => {
    const seoValidation = validateSEOComplete();
    setSeoComplete(seoValidation.isComplete);
  }, [formData.metaTitle, formData.metaDescription, formData.focusKeywords, formData.ogTitle, formData.ogDescription, formData.ogImage, formData.twitterTitle, formData.twitterDescription, formData.twitterImage, formData.enableSchema, formData.schemaMarkup, validateSEOComplete]);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Real-time validation
    validateField(name, value);
  };


  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter(tag => tag !== tagToRemove) }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      showToast('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.', 'error');
      return;
    }

    setError(null);

    try {
      // Compress image if needed (will compress to below 1MB)
      const compressedFile = await compressImageIfNeeded(file, showToast);

      const formDataUpload = new FormData();
      formDataUpload.append('file', compressedFile);

      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        const contentType = response.headers.get('content-type');
        let errorData;
        if (contentType && contentType.includes('application/json')) {
          errorData = await response.json();
        } else {
          const text = await response.text();
          throw new Error(text || 'Failed to upload image');
        }
        throw new Error(errorData.error || 'Failed to upload image');
      }

      const result = await response.json();

      setFormData(prev => ({ ...prev, featuredImage: result.fileUrl }));

      // Clear the input
      if (e.target) {
        e.target.value = '';
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload image');
    }
  };

  const handleOgImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      showToast('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.', 'error');
      return;
    }

    setError(null);

    try {
      // Compress image if needed (will compress to below 1MB)
      const compressedFile = await compressImageIfNeeded(file, showToast);

      const formDataUpload = new FormData();
      formDataUpload.append('file', compressedFile);

      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        const contentType = response.headers.get('content-type');
        let errorData;
        if (contentType && contentType.includes('application/json')) {
          errorData = await response.json();
        } else {
          const text = await response.text();
          throw new Error(text || 'Failed to upload image');
        }
        throw new Error(errorData.error || 'Failed to upload image');
      }

      const result = await response.json();

      setFormData(prev => ({ ...prev, ogImage: result.fileUrl }));

      // Clear the input
      if (e.target) {
        e.target.value = '';
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload image');
    }
  };

  const handleTwitterImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      showToast('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.', 'error');
      return;
    }

    setError(null);

    try {
      // Compress image if needed (will compress to below 1MB)
      const compressedFile = await compressImageIfNeeded(file, showToast);

      const formDataUpload = new FormData();
      formDataUpload.append('file', compressedFile);

      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        const contentType = response.headers.get('content-type');
        let errorData;
        if (contentType && contentType.includes('application/json')) {
          errorData = await response.json();
        } else {
          const text = await response.text();
          throw new Error(text || 'Failed to upload image');
        }
        throw new Error(errorData.error || 'Failed to upload image');
      }

      const result = await response.json();

      setFormData(prev => ({ ...prev, twitterImage: result.fileUrl }));

      // Clear the input
      if (e.target) {
        e.target.value = '';
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload image');
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/x-msvideo'];
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only MP4, WebM, OGG, MOV, and AVI videos are allowed.');
      return;
    }

    // Validate file size (max 50MB for videos)
    const maxSize = 50 * 1024 * 1024; // 50MB
    if (file.size > maxSize) {
      setError('File too large. Maximum size is 50MB for videos.');
      return;
    }

    setError(null);

    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);

      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        const contentType = response.headers.get('content-type');
        let errorData;
        if (contentType && contentType.includes('application/json')) {
          errorData = await response.json();
        } else {
          const text = await response.text();
          throw new Error(text || 'Failed to upload video');
        }
        throw new Error(errorData.error || 'Failed to upload video');
      }

      const result = await response.json();

      // Insert video into editor
      if (editor && result.fileUrl) {
        const videoHtml = `<video src="${result.fileUrl}" controls style="max-width: 100%; height: auto; margin: 1rem 0;" preload="metadata"></video>`;
        editor.chain().focus().insertContent(videoHtml).run();
      }

      // Clear the input
      if (e.target) {
        e.target.value = '';
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload video');
    }
  };

  const generateSlug = () => {
    const slug = formData.title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
    setFormData(prev => ({ ...prev, slug }));
  };

  const generateCanonicalUrl = useCallback(() => {
    if (!formData.slug.trim()) return;

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.seasiainfotech.com';
    const canonicalUrl = `${baseUrl}/news/${formData.slug}`;
    setFormData(prev => ({ ...prev, canonicalUrl }));
  }, [formData.slug]);

  // Auto-generate canonical URL when slug changes and canonical URL is empty
  useEffect(() => {
    if (formData.slug && !formData.canonicalUrl.trim()) {
      generateCanonicalUrl();
    }
  }, [formData.slug, formData.canonicalUrl, generateCanonicalUrl]);

  const generateSchemaMarkup = () => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "headline": formData.title,
      "description": formData.metaDescription,
      ...(formData.author && {
        "author": {
          "@type": "Person",
          "name": formData.author
        }
      }),
      "datePublished": formData.publishDate,
      "image": formData.featuredImage
    };
    setFormData(prev => ({ ...prev, schemaMarkup: JSON.stringify(schema, null, 2) }));
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.title.trim()) {
      errors.title = 'Title is required';
    } else if (formData.title.length < 5) {
      errors.title = 'Title must be at least 5 characters long';
    }

    if (!formData.slug.trim()) {
      errors.slug = 'Slug is required';
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      errors.slug = 'Slug can only contain lowercase letters, numbers, and hyphens';
    } else if (formData.slug.length < 3) {
      errors.slug = 'Slug must be at least 3 characters long';
    }

    if (!formData.content || !formData.content.trim() || formData.content === '<p></p>') {
      errors.content = 'Content is required';
    } else {
      // Extract text content from HTML for validation
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = formData.content;
      const textContent = tempDiv.textContent || tempDiv.innerText || '';
      if (textContent.trim().length < 100) {
        errors.content = 'Content must be at least 100 characters long';
      }
    }

    if (!formData.excerpt.trim()) {
      errors.excerpt = 'Excerpt is required';
    } else if (formData.excerpt.length < 50) {
      errors.excerpt = 'Excerpt must be at least 50 characters long';
    } else if (formData.excerpt.length > 300) {
      errors.excerpt = 'Excerpt must be less than 300 characters';
    }

    // Author is optional for news & PR

    if (formData.metaTitle && formData.metaTitle.length > 60) {
      errors.metaTitle = 'Meta title must be less than 60 characters';
    }

    if (formData.metaDescription && formData.metaDescription.length > 160) {
      errors.metaDescription = 'Meta description must be less than 160 characters';
    }

    if (formData.ogTitle && formData.ogTitle.length > 60) {
      errors.ogTitle = 'OG title must be less than 60 characters';
    }

    if (formData.ogDescription && formData.ogDescription.length > 160) {
      errors.ogDescription = 'OG description must be less than 160 characters';
    }

    if (formData.twitterTitle && formData.twitterTitle.length > 60) {
      errors.twitterTitle = 'Twitter title must be less than 60 characters';
    }

    if (formData.twitterDescription && formData.twitterDescription.length > 160) {
      errors.twitterDescription = 'Twitter description must be less than 160 characters';
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setError('Please fix the validation errors below');
      return false;
    }

    setError(null);
    return true;
  };


  const validateField = (name: string, value: string) => {
    const errors = { ...fieldErrors };

    switch (name) {
      case 'title':
        if (!value.trim()) {
          errors.title = 'Title is required';
        } else if (value.length < 5) {
          errors.title = 'Title must be at least 5 characters long';
        } else {
          delete errors.title;
        }
        break;
      case 'slug':
        if (!value.trim()) {
          errors.slug = 'Slug is required';
        } else if (!/^[a-z0-9-]+$/.test(value)) {
          errors.slug = 'Slug can only contain lowercase letters, numbers, and hyphens';
        } else if (value.length < 3) {
          errors.slug = 'Slug must be at least 3 characters long';
        } else {
          delete errors.slug;
        }
        break;
      case 'content':
        if (!value || !value.trim() || value === '<p></p>') {
          errors.content = 'Content is required';
        } else {
          // Extract text content from HTML for validation
          const tempDiv = document.createElement('div');
          tempDiv.innerHTML = value;
          const textContent = tempDiv.textContent || tempDiv.innerText || '';
          if (textContent.trim().length < 100) {
            errors.content = 'Content must be at least 100 characters long';
          } else {
            delete errors.content;
          }
        }
        break;
      case 'excerpt':
        if (!value.trim()) {
          errors.excerpt = 'Excerpt is required';
        } else if (value.length < 50) {
          errors.excerpt = 'Excerpt must be at least 50 characters long';
        } else if (value.length > 300) {
          errors.excerpt = 'Excerpt must be less than 300 characters';
        } else {
          delete errors.excerpt;
        }
        break;
      case 'metaTitle':
        if (value && value.length > 60) {
          errors.metaTitle = 'Meta title must be less than 60 characters';
        } else {
          delete errors.metaTitle;
        }
        break;
      case 'metaDescription':
        if (value && value.length > 160) {
          errors.metaDescription = 'Meta description must be less than 160 characters';
        } else {
          delete errors.metaDescription;
        }
        break;
      case 'ogTitle':
        if (value && value.length > 60) {
          errors.ogTitle = 'OG title must be less than 60 characters';
        } else {
          delete errors.ogTitle;
        }
        break;
      case 'ogDescription':
        if (value && value.length > 160) {
          errors.ogDescription = 'OG description must be less than 160 characters';
        } else {
          delete errors.ogDescription;
        }
        break;
      case 'twitterTitle':
        if (value && value.length > 60) {
          errors.twitterTitle = 'Twitter title must be less than 60 characters';
        } else {
          delete errors.twitterTitle;
        }
        break;
      case 'twitterDescription':
        if (value && value.length > 160) {
          errors.twitterDescription = 'Twitter description must be less than 160 characters';
        } else {
          delete errors.twitterDescription;
        }
        break;
    }

    setFieldErrors(errors);
  };

  const saveNewsPr = async (status?: 'Draft' | 'Published', skipValidation = false, skipEditRedirect = false) => {
    // Only validate if not skipping validation (i.e., when publishing)
    if (!skipValidation && !validateForm()) return false;

    setIsSaving(true);
    setError(null);

    try {
      const newsPrData = {
        ...formData,
        // Admin/Editor: lock editor to current user; Author: leave editor for admin assignment
        editor: sessionRole === 'Author'
          ? (formData.editor || '')
          : (sessionEditorName || formData.editor || ''),
        status: status || formData.status
      };

      const url = newsPrId ? `/api/admin/news-pr/${newsPrId}` : '/api/admin/news-pr';
      const method = newsPrId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newsPrData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save news & PR');
      }

      const result = await response.json();

      // If creating new news-pr, redirect to edit mode (unless skipEditRedirect is true)
      // IMPORTANT: When skipEditRedirect is true (publishing), we should NOT redirect here
      // The handlePublish function will handle the redirect to the list page
      if (!newsPrId && result.newsPrId && !skipEditRedirect) {
        router.push(`/admin/news-pr/${result.newsPrId}/edit`);
        return { success: true, newsPrId: result.newsPrId };
      } else {
        // Show success message only if not skipping edit redirect (publish handles its own redirect)
        if (!skipEditRedirect) {
          alert(`News & PR ${newsPrId ? 'updated' : 'created'} successfully!`);
        }
        return { success: true, newsPrId: newsPrId || result.newsPrId };
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save news & PR');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveDraft = async () => {
    // Clear all field errors when saving as draft
    setFieldErrors({});
    setError(null);

    // Skip all validations when saving as draft
    const result = await saveNewsPr('Draft', true);
    if (result) {
      // Redirect to news-pr table after successful draft save
      router.push('/admin/news-pr');
    }
  };

  const handlePublish = async () => {
    setError(null);
    setFieldErrors({});

    const isPublished = formData.status === 'Published';

    // Admin can publish directly (existing behaviour)
    // Editors can directly update already published posts (match Blog editor logic)
    if (sessionRole === 'Admin' || (sessionRole === 'Editor' && isPublished)) {
      const formValid = validateForm();
      if (!formValid) {
        setError('Please fix the form errors before publishing.');
        return;
      }

      const seoValidation = validateSEOComplete();
      if (!seoValidation.isComplete) {
        const missingFieldsText = seoValidation.missingFields.join(', ');
        setError(
          `Cannot publish news & PR. Please complete the following SEO settings: ${missingFieldsText}`
        );
        const seoElement = document.querySelector('[data-seo-section]');
        if (seoElement) {
          seoElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      try {
        const result = await saveNewsPr('Published', false, true);
        const isSuccess =
          result !== false &&
          (typeof result === 'object' &&
            result !== null &&
            (result.success === true || result.success === undefined));

        if (isSuccess) {
          const isNewContent = !newsPrId;

          if (isNewContent) {
            const contentId = typeof result === 'object' ? result?.newsPrId : null;
            const contentType = formData.postType === 'Press Release' ? 'press-release' : 'news';

            if (contentId) {
              localStorage.setItem(
                'pendingNewsletter',
                JSON.stringify({
                  contentId,
                  contentType,
                  timestamp: Date.now()
                })
              );
            }
          }

          await new Promise(resolve => setTimeout(resolve, 300));
          window.location.href = '/admin/news-pr';
        } else {
          console.error('Save news & PR returned false. Check error state and console for details.');
          setError('Failed to publish. Please check the console for details.');
        }
      } catch (err) {
        const errorMsg =
          err instanceof Error ? err.message : 'Failed to publish. Please try again.';
        setError(errorMsg);
        console.error('Publish error:', err);
      }
      return;
    }

    // Editor / Author flow: save as Draft and create a publish request

    const formValid = validateForm();
    if (!formValid) {
      setError('Please fix the form errors before requesting publish.');
      return;
    }

    try {
      const saveResult = await saveNewsPr('Draft', false, true);

      if (!saveResult) {
        setError('Failed to save draft before requesting publish.');
        return;
      }

      let createdId: string | undefined;
      if (typeof saveResult === 'object' && saveResult !== null) {
        createdId = saveResult.newsPrId;
      } else if (newsPrId) {
        createdId = newsPrId;
      }

      if (!createdId) {
        console.warn('No news-pr ID available after saving draft. Cannot create workflow request.');
        setError('Unable to create publish request – missing News & PR ID.');
        return;
      }

      const response = await fetch('/api/admin/posts/workflow/publish-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          postId: createdId,
          postType: 'news-pr',
          title: formData.title,
          authorName: formData.author,
          // For Author role, editor is assigned later by Admin, so keep this empty
          editorName: sessionRole === 'Author'
            ? ''
            : (formData.editor || sessionEditorName)
        })
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const msg = data.error || 'Failed to create publish request';
        setError(msg);
        console.error('Publish request API error (News & PR):', msg);
        return;
      }

      const requestLabel =
        sessionRole === 'Author'
          ? 'Review & Assign Editor Request'
          : 'Review & Publish Request';
      setInfoMessage(`${requestLabel} sent to Admin.`);
      await new Promise(resolve => setTimeout(resolve, 300));
      window.location.href = '/admin/news-pr';
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : 'Failed to create publish request. Please try again.';
      setError(errorMsg);
      console.error('Publish request error (News & PR):', err);
    }
  };


  // Compute publishing checklist completion state (mirrors Blog editor behavior)
  const publishingSeoValidation = validateSEOComplete();
  const publishingBaseItems: ChecklistItem[] = [
    { id: 'title', label: 'Add a title (≥ 5 characters)', done: !fieldErrors.title && !!formData.title.trim() && formData.title.length >= 5 },
    { id: 'slug', label: 'Provide a valid slug (lowercase, numbers, hyphens, ≥ 3)', done: !fieldErrors.slug && !!formData.slug.trim() && /^[a-z0-9-]{3,}$/.test(formData.slug) },
    { id: 'content', label: 'Write content (≥ 100 characters)', done: !fieldErrors.content && !!formData.content && formData.content !== '<p></p>' },
    { id: 'excerpt', label: 'Add an excerpt (50-300 characters)', done: !fieldErrors.excerpt && !!formData.excerpt.trim() && formData.excerpt.length >= 50 && formData.excerpt.length <= 300 },
    { id: 'featuredImage', label: 'Upload a featured image', done: !!(formData.featuredImage || '').trim() },
    { id: 'featuredImageAlt', label: 'Featured Image Alternate Text', done: !fieldErrors.featuredImageAlt && !!formData.featuredImageAlt.trim() },
    { id: 'category', label: 'Select a category', done: !fieldErrors.tags && formData.tags && formData.tags.length > 0 },
    { id: 'status', label: 'Set status', done: !fieldErrors.status && !!formData.status },
    { id: 'publishDate', label: 'Set publish date & time', done: !fieldErrors.publishDate && !fieldErrors.publishTime && !!formData.publishDate.trim() && !!formData.publishTime.trim() },
    { id: 'author', label: 'Author is set', done: !!formData.author.trim() },
    { id: 'canonicalUrl', label: 'Canonical URL', done: !fieldErrors.canonicalUrl && !!formData.canonicalUrl.trim() },
  ];

  const publishingSeoItems: ChecklistItem[] = [
    { id: 'metaTitle', label: 'SEO: Meta Title', done: !!formData.metaTitle.trim() && !fieldErrors.metaTitle },
    { id: 'metaDescription', label: 'SEO: Meta Description', done: !!formData.metaDescription.trim() && !fieldErrors.metaDescription },
    { id: 'focusKeywords', label: 'SEO: Focus Keywords', done: !!formData.focusKeywords.trim() },
    { id: 'canonicalUrl', label: 'SEO: Canonical URL', done: !!formData.canonicalUrl.trim() && !fieldErrors.canonicalUrl },
    { id: 'ogTitle', label: 'SEO: Open Graph Title', done: !!formData.ogTitle.trim() && !fieldErrors.ogTitle },
    { id: 'ogDescription', label: 'SEO: Open Graph Description', done: !!formData.ogDescription.trim() && !fieldErrors.ogDescription },
    { id: 'ogImage', label: 'SEO: Open Graph Image', done: !!formData.ogImage.trim() },
    { id: 'twitterTitle', label: 'SEO: Twitter Title', done: !!formData.twitterTitle.trim() && !fieldErrors.twitterTitle },
    { id: 'twitterDescription', label: 'SEO: Twitter Description', done: !!formData.twitterDescription.trim() && !fieldErrors.twitterDescription },
    { id: 'twitterImage', label: 'SEO: Twitter Image', done: !!formData.twitterImage.trim() },
    { id: 'schemaMarkup', label: 'SEO: Schema Markup', done: !!formData.schemaMarkup.trim() },
  ];

  const publishingCombinedItems = [...publishingBaseItems, ...publishingSeoItems];
  const publishingChecklistComplete = publishingCombinedItems.every(i => i.done);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading news & PR data...</p>
        </div>
      </div>
    );
  }


  if (showPreview) {
    return (
      <BlogPreview
        formData={{
          title: formData.title,
          publishDate: formData.publishDate,
          author: formData.author,
          tags: formData.tags,
          excerpt: formData.excerpt,
          content: formData.content,
          featuredImage: formData.featuredImage
        }}
        onBackToEdit={() => setShowPreview(false)}
      />
    );
  }

  return (
    <div className="relative">
      {/* Keyword highlighting styles */}
      <style jsx>{`
        .keyword-editor .keyword-highlight {
          background-color: #fef3c7;
          border-bottom: 2px solid #f59e0b;
          padding: 2px 0;
          border-radius: 2px;
        }
        .keyword-editor .keyword-highlight[data-keyword] {
          position: relative;
        }
        .keyword-editor .keyword-highlight[data-keyword]:hover::after {
          content: attr(data-keyword);
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          background: #374151;
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          white-space: nowrap;
          z-index: 10;
        }
      `}</style>

      <div className="space-y-6">
        {/* Error + workflow info */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-2">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}
        {infoMessage && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2">
            <p className="text-sm text-blue-800">{infoMessage}</p>
          </div>
        )}
        {/* Action Buttons - align button logic/labels with Blog editor */}
        <ActionButtons
          status={formData.status}
          seoComplete={seoComplete}
          checklistComplete={publishingChecklistComplete}
          isSaving={isSaving}
          showPreview={showPreview}
          onTogglePreview={() => setShowPreview(!showPreview)}
          onSaveDraft={handleSaveDraft}
          onPublish={handlePublish}
          publishLabel={
            sessionRole === 'Admin'
              ? 'Publish'
              : sessionRole === 'Editor'
                ? formData.status === 'Published'
                  ? 'Publish'
                  : 'Raise Review & Publish Request'
                : formData.status === 'Published'
                  ? 'Raise Update Request'
                  : 'Raise Review & Assign Editor Request'
          }
        />

        {/* Floating publishing checklist (aligned with Blog editor behavior) */}
        {(() => {
          const seoValidation = publishingSeoValidation;
          const combined = publishingCombinedItems;
          const checklistComplete = publishingChecklistComplete;
          // Match blog editor visibility: show when anything incomplete OR errors present
          const showChecklist = !checklistComplete || error !== null || Object.keys(fieldErrors).length > 0 || !seoValidation.isComplete;

          const jumpTo = (id: string) => {
            const byName = (name: string) => document.querySelector(`[name="${name}"]`) as HTMLElement | null;
            const smoothScroll = (el: HTMLElement | null) => {
              if (!el) return;
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              if ('focus' in el) {
                try { (el as HTMLInputElement).focus({ preventScroll: true }); } catch { }
              }
            };

            switch (id) {
              case 'title':
                return smoothScroll(byName('title'));
              case 'slug':
                return smoothScroll(byName('slug'));
              case 'content': {
                const anchor = document.getElementById('content-editor-anchor');
                smoothScroll(anchor);
                const prose = document.querySelector('.ProseMirror') as HTMLElement | null;
                if (prose) prose.focus();
                return;
              }
              case 'excerpt':
                return smoothScroll(byName('excerpt'));
              case 'featuredImage': {
                // Scroll near the featured image upload area; it's just above the alt text field
                return smoothScroll(document.querySelector('input[name="featuredImageAlt"]') as HTMLElement | null);
              }
              case 'featuredImageAlt':
                return smoothScroll(byName('featuredImageAlt'));
              case 'category': {
                const categorySelect = document.querySelector('select[value]') || document.querySelector('select');
                return smoothScroll(categorySelect as HTMLElement | null);
              }
              case 'status':
                return smoothScroll(byName('status'));
              case 'publishDate':
                return smoothScroll(byName('publishDate'));
              case 'author':
                return smoothScroll(byName('author'));
              // SEO fields
              case 'metaTitle':
              case 'metaDescription':
              case 'focusKeywords':
              case 'canonicalUrl':
              case 'ogTitle':
              case 'ogDescription':
              case 'ogImage':
              case 'twitterTitle':
              case 'twitterDescription':
              case 'twitterImage':
              case 'schemaMarkup':
                smoothScroll(document.querySelector('[data-seo-section]') as HTMLElement | null);
                return smoothScroll(byName(id));
            }
          };

          return showChecklist ? (
            <FloatingChecklist title="Publishing Checklist" items={combined} hideWhenComplete={true} onItemClick={jumpTo} />
          ) : null;
        })()}

        {/* Post Type Header Banner */}
        <div className={`rounded-lg shadow-sm border-2 p-4 mb-6 ${formData.postType === 'Press Release'
          ? 'bg-gradient-to-r from-purple-50 to-purple-100 border-purple-300'
          : 'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-300'
          }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${formData.postType === 'Press Release' ? 'bg-purple-200' : 'bg-blue-200'
                }`}>
                {formData.postType === 'Press Release' ? (
                  <FileText className="h-6 w-6 text-purple-700" />
                ) : (
                  <Newspaper className="h-6 w-6 text-blue-700" />
                )}
              </div>
              <div>
                <h2 className={`text-xl font-bold ${formData.postType === 'Press Release' ? 'text-purple-900' : 'text-blue-900'
                  }`}>
                  {formData.postType === 'Press Release' ? 'Press Release Editor' : 'News Editor'}
                </h2>
                <p className={`text-sm ${formData.postType === 'Press Release' ? 'text-purple-700' : 'text-blue-700'
                  }`}>
                  {formData.postType === 'Press Release'
                    ? 'Create official press releases for media distribution'
                    : 'Write news articles and updates for your audience'}
                </p>
              </div>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${formData.postType === 'Press Release'
              ? 'bg-purple-200 text-purple-800'
              : 'bg-blue-200 text-blue-800'
              }`}>
              {formData.postType}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className={`bg-white rounded-lg shadow-sm border p-6 ${formData.postType === 'Press Release'
              ? 'border-purple-200'
              : 'border-blue-200'
              }`}>
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-lg font-medium text-gray-900">Basic Information</h3>
                {formData.postType === 'Press Release' && (
                  <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                    Press Release
                  </span>
                )}
                {formData.postType === 'News' && (
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                    News Article
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className={`w-full border rounded-md px-3 py-2 focus:ring-primary focus:border-primary ${fieldErrors.title ? 'border-red-500' : 'border-gray-300'
                      }`}
                    placeholder="Enter news & PR title"
                  />
                  {fieldErrors.title && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.title}</p>
                  )}
                </div>

                {/* Slug */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Slug/URL *
                  </label>
                  <div className="flex space-x-2">
                    <span className="inline-flex items-center px-3 py-2 border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm rounded-l-md">
                      /
                    </span>
                    <input
                      type="text"
                      name="slug"
                      value={formData.slug}
                      onChange={handleInputChange}
                      className={`flex-1 border rounded-r-md px-3 py-2 focus:ring-primary focus:border-primary ${fieldErrors.slug ? 'border-red-500' : 'border-gray-300'
                        }`}
                      placeholder="news-pr-slug"
                    />
                    <button
                      type="button"
                      onClick={generateSlug}
                      className="px-3 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                    >
                      Generate
                    </button>
                  </div>
                  {fieldErrors.slug && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.slug}</p>
                  )}
                </div>

                {/* Content Editor */}
                <div id="content-editor-anchor">
                  <ContentEditor
                    editor={editor}
                    editorReady={editorReady}
                    fieldErrors={fieldErrors}
                    handleVideoUpload={handleVideoUpload}
                  />
                </div>

                {/* Excerpt */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Excerpt *
                    <span className="ml-2 text-xs text-gray-500">
                      ({formData.excerpt.length}/300 characters)
                    </span>
                  </label>
                  <textarea
                    name="excerpt"
                    value={formData.excerpt}
                    onChange={handleInputChange}
                    rows={3}
                    className={`w-full border rounded-md px-3 py-2 focus:ring-primary focus:border-primary ${fieldErrors.excerpt ? 'border-red-500' : 'border-gray-300'
                      }`}
                    placeholder="Brief summary of your news & PR post"
                  />
                  {fieldErrors.excerpt && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.excerpt}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Media & Publishing */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Media & Publishing</h3>

              <div className="space-y-4">
                {/* Featured Image */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Featured Image *
                  </label>
                  <div className="space-y-2">
                    {formData.featuredImage ? (
                      <div className="relative">
                        <Image
                          src={formData.featuredImage}
                          alt={formData.featuredImageAlt || 'Featured image'}
                          width={400}
                          height={192}
                          className="w-full h-48 object-cover rounded-md"
                        />
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, featuredImage: '' }))}
                          className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="mt-2">
                          <label className="cursor-pointer">
                            <span className="text-primary hover:text-primary/80">Upload an image</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                            />
                          </label>
                          <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Featured Image Alt Text */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Featured Image Alternate Text *
                  </label>
                  <input
                    type="text"
                    name="featuredImageAlt"
                    value={formData.featuredImageAlt}
                    onChange={handleInputChange}
                    className="w-full border rounded-md px-3 py-2 focus:ring-primary focus:border-primary border-gray-300"
                    placeholder="Describe the image for accessibility and SEO"
                  />
                  <p className="mt-1 text-xs text-gray-500">Used for accessibility and image alt attribute.</p>
                </div>

                {/* Post Type - Show as badge/indicator, allow change only when not editing */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content Type
                  </label>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${formData.postType === 'Press Release'
                      ? 'bg-purple-100 text-purple-800 border border-purple-200'
                      : 'bg-blue-100 text-blue-800 border border-blue-200'
                      }`}>
                      {formData.postType === 'Press Release' ? '📄 Press Release' : '📰 News'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    {formData.postType === 'Press Release'
                      ? 'Press releases are official announcements for media and public'
                      : 'News articles provide updates and information to your audience'}
                  </p>
                </div>

                {/* Author, Editor & Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Author (News & PR) *
                      </label>
                    </div>
                    <select
                      name="author"
                      value={formData.author}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFormData(prev => ({ ...prev, author: value }));
                        validateField('author', value);
                      }}
                      disabled={availableAuthors.length === 0 || lockAuthorForEditor}
                      className={`w-full border rounded-md px-3 py-2 focus:ring-primary focus:border-primary ${fieldErrors.author ? 'border-red-500 bg-red-50' : 'border-gray-300'
                        } ${availableAuthors.length === 0 || lockAuthorForEditor
                          ? 'bg-gray-100 cursor-not-allowed text-gray-500'
                          : ''
                        }`}
                    >
                      <option value="">Select an author</option>
                      {!availableAuthors.some(author => author.fullName === formData.author) && formData.author && (
                        <option value={formData.author}>{formData.author} (legacy)</option>
                      )}
                      {availableAuthors.map((author) => (
                        <option key={author.id} value={author.fullName}>
                          {author.fullName}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1 text-xs text-gray-500">
                      Authors are managed in the Author Personal Data module
                    </p>
                    {availableAuthors.length === 0 && (
                      <p className="mt-1 text-xs text-yellow-600">
                        No author profiles available. Please add author personal data first.
                      </p>
                    )}
                    {fieldErrors.author && (
                      <p className="mt-1 text-sm text-red-600">{fieldErrors.author}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Editor *
                    </label>
                    <input
                      type="text"
                      name="editor"
                      value={formData.editor}
                      disabled
                      readOnly
                      className="w-full border rounded-md px-3 py-2 bg-gray-100 text-gray-700 cursor-not-allowed border-gray-300"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      {sessionRole === 'Author'
                        ? 'Editor will be assigned by Admin during review'
                        : 'Editor is fixed to your account'}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category *
                    </label>
                    <div className="space-y-2">
                      <div className="relative">
                        <div className="flex space-x-2">
                          <div className="flex-1 relative">
                            <select
                              value={newTag}
                              onChange={(e) => {
                                const selectedCategory = e.target.value;
                                setNewTag(selectedCategory);
                                if (selectedCategory) {
                                  // Allow only ONE category
                                  setFormData(prev => ({ ...prev, tags: [selectedCategory] }));
                                  setNewTag('');
                                }
                              }}
                              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary"
                            >
                              <option value="">Select category</option>
                              {filteredCategories.length === 0 ? (
                                <option value="" disabled>
                                  No news & PR categories available. Create categories in the Categories tab with type &quot;News&quot;.
                                </option>
                              ) : (
                                filteredCategories.map((category: { name: string }, index: number) => (
                                  <option key={index} value={category.name}>
                                    {category.name}
                                  </option>
                                ))
                              )}
                            </select>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mb-2">
                        Select one category from the dropdown above. Only categories with type &quot;News&quot; are shown. Only one category is allowed.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.slice(0, 1).map(tag => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => handleRemoveTag(tag)}
                              className="ml-1 text-blue-600 hover:text-blue-800"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Publishing Settings (status handled via action buttons, like Blog editor) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Publish Date &amp; Time *
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        name="publishDate"
                        value={formData.publishDate}
                        onChange={handleInputChange}
                        className="border border-gray-300 rounded-md px-3 py-2 focus:ring-primary focus:border-primary"
                      />
                      <input
                        type="text"
                        name="publishTime"
                        value={formData.publishTime}
                        placeholder="HH:mm"
                        inputMode="numeric"
                        maxLength={5}
                        onChange={(e) => {
                          let val = e.target.value;

                          // Remove invalid chars
                          val = val.replace(/[^\d:]/g, '');

                          // Auto-format (HH:mm)
                          if (val.length === 2 && !val.includes(':')) {
                            val = val + ':';
                          }

                          // Prevent invalid format
                          if (!/^\d{0,2}:?\d{0,2}$/.test(val)) return;

                          setFormData(prev => ({
                            ...prev,
                            publishTime: val,
                          }));
                        }}
                        onBlur={(e) => {
                          let val = e.target.value;

                          // Final strict validation
                          const match = val.match(/^(\d{1,2}):(\d{2})$/);
                          if (!match) return;

                          let h = Math.min(23, Math.max(0, Number(match[1])));
                          let m = Math.min(59, Math.max(0, Number(match[2])));

                          const formatted =
                            `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

                          setFormData(prev => ({
                            ...prev,
                            publishTime: formatted,
                          }));
                        }}
                        className="border border-gray-300 rounded-md px-3 py-2 focus:ring-primary focus:border-primary"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 sticky">
            <SEOSettings
              formData={{
                metaTitle: formData.metaTitle,
                metaDescription: formData.metaDescription,
                focusKeywords: formData.focusKeywords,
                canonicalUrl: formData.canonicalUrl,
                ogTitle: formData.ogTitle,
                ogDescription: formData.ogDescription,
                ogImage: formData.ogImage,
                twitterTitle: formData.twitterTitle,
                twitterDescription: formData.twitterDescription,
                twitterImage: formData.twitterImage,
                schemaMarkup: formData.schemaMarkup,
                enableSchema: formData.enableSchema
              }}
              keywordDensity={keywordDensity}
              editor={editor}
              handleInputChange={handleInputChange}
              handleOgImageUpload={handleOgImageUpload}
              handleTwitterImageUpload={handleTwitterImageUpload}
              generateSchemaMarkup={generateSchemaMarkup}
              calculateKeywordDensity={calculateKeywordDensity}
              generateCanonicalUrl={generateCanonicalUrl}
            />
          </div>
        </div>
      </div>

      {/* Link Modal */}
      <LinkModal
        isOpen={isLinkModalOpen}
        onCancel={() => setIsLinkModalOpen(false)}
        initialUrl={initialLinkUrl}
        initialRel={initialLinkRel}
        initialOpenInNewTab={initialOpenInNewTab}
        onConfirm={onConfirmLink}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
