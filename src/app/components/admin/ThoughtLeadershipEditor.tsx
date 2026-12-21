"use client"
import Image from 'next/image';

import {
  Loader2,
  Upload,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import ActionButtons from './ActionButtons';
import ContentEditor from './ContentEditor';
import FloatingChecklist, { ChecklistItem } from './FloatingChecklist';
import LinkModal from './LinkModal';
import SEOSettings from './SEOSettings';
import ThoughtLeadershipPreview from './ThoughtLeadershipPreview';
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

interface ThoughtLeadershipEditorProps {
  thoughtLeadershipId?: string;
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

export default function ThoughtLeadershipEditor({ thoughtLeadershipId }: ThoughtLeadershipEditorProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const { showToast, removeToast, toasts } = useToast();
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
    blogType: 'Thought & Leadership' as const
  });

  const [showPreview, setShowPreview] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [allCategories, setAllCategories] = useState<Array<{ name: string; type?: string }>>([]);
  const [availableAuthors, setAvailableAuthors] = useState<Array<{ id: string; name: string; fullName: string }>>([]);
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
        placeholder: 'Write your thought leadership content here...',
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

  // Update editor content when formData.content changes (for loading existing content)
  useEffect(() => {
    if (editor && formData.content !== editor.getHTML()) {
      editor.commands.setContent(formData.content || '<p></p>');
    }
  }, [editor, formData.content]);

  // Lock Author field for editor when post was created by an Author and assigned via workflow
  useEffect(() => {
    const currentRole = sessionRole;
    const editorId = (session as unknown as { user?: { id?: string } })?.user?.id;

    if (!thoughtLeadershipId || currentRole !== 'Editor' || !editorId) {
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const params = new URLSearchParams({
          postId: thoughtLeadershipId,
          postType: 'thought',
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
        console.warn('Failed to check workflow for author lock (thought):', err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [thoughtLeadershipId, session, sessionRole]);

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
  const loadThoughtLeadershipData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/thought-leadership/${thoughtLeadershipId}`);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMsg = errorData.error || `Failed to fetch thought leadership data: ${response.status} ${response.statusText}`;
        console.error('Failed to load data:', errorMsg);
        throw new Error(errorMsg);
      }

      const response_data = await response.json();
      const thoughtLeadership = response_data.thoughtLeadership || response_data.blog; // Extract data from nested property

      if (!thoughtLeadership) {
        throw new Error('Thought leadership content not found');
      }

      // Update form data with thought leadership data
      setFormData({
        title: thoughtLeadership.title || '',
        slug: thoughtLeadership.slug || '',
        content: thoughtLeadership.content || '',
        excerpt: thoughtLeadership.excerpt || '',
        featuredImage: thoughtLeadership.featuredImage || '',
        featuredImageAlt: thoughtLeadership.featuredImageAlt || '',
        author: thoughtLeadership.author || (sessionRole === 'Author' ? sessionEditorName : ''),
        editor: thoughtLeadership.editor || (sessionRole !== 'Author' ? sessionEditorName : ''),
        tags: thoughtLeadership.tags || [],
        status: thoughtLeadership.status || 'Draft',
        publishDate: thoughtLeadership.publishDate ? new Date(thoughtLeadership.publishDate).toISOString().split('T')[0] : '',
        publishTime: thoughtLeadership.publishDate ? new Date(thoughtLeadership.publishDate).toTimeString().slice(0, 5) : '',
        metaTitle: thoughtLeadership.metaTitle || '',
        metaDescription: thoughtLeadership.metaDescription || '',
        focusKeywords: thoughtLeadership.focusKeywords || '',
        canonicalUrl: thoughtLeadership.canonicalUrl || '',
        ogTitle: thoughtLeadership.ogTitle || '',
        ogDescription: thoughtLeadership.ogDescription || '',
        ogImage: thoughtLeadership.ogImage || '',
        twitterTitle: thoughtLeadership.twitterTitle || '',
        twitterDescription: thoughtLeadership.twitterDescription || '',
        twitterImage: thoughtLeadership.twitterImage || '',
        schemaMarkup: thoughtLeadership.schemaMarkup || '',
        enableSchema: thoughtLeadership.enableSchema !== false,
        blogType: thoughtLeadership.blogType || 'Thought & Leadership'
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load thought leadership data';
      console.error('Error loading thought leadership data:', err);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [thoughtLeadershipId, sessionEditorName, sessionRole]);

  const loadAuthors = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/authors/personal-data');
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.authors && Array.isArray(data.authors)) {
          const authorsList = data.authors
            .filter((author: { personalData: unknown }) => {
              // Include authors that have personalData
              return author.personalData !== null && author.personalData !== undefined;
            })
            .map((author: { personalData: { firstName: string; lastName: string }; name: string; id: string }) => {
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
          console.warn('Invalid authors data structure (Thought Leadership):', data);
        }
      } else {
        const errorText = await response.text();
        console.warn('Failed to fetch authors (Thought Leadership):', response.status, errorText);
      }
    } catch (err) {
      console.error('Failed to load authors from API (Thought Leadership):', err);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const params = new URLSearchParams({ limit: '1000', status: 'active' });
      params.append('_t', Date.now().toString());
      const response = await fetch(`/api/admin/categories?${params.toString()}`, {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache',
        }
      });
      if (response.ok) {
        const data = await response.json();
        if (data.categories && Array.isArray(data.categories)) {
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

  // Filter categories for thought leadership
  const filteredCategories = useMemo(() => {
    return allCategories.filter((cat: { name: string; type?: string }) => cat.type === 'thought & leadership');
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
        .filter(k => k.length > 1)
    )];

    if (keywords.length === 0) return;

    try {
      editor.commands.unsetMark('keywordHighlight');

      const plainText = editor.getText();

      if (!plainText.trim()) return;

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

      allPositions.sort((a, b) => b.from - a.from);

      allPositions.forEach(({ keyword, from, to }) => {
        try {
          editor.commands.setTextSelection({ from, to });
          editor.commands.setMark('keywordHighlight', { keyword });
        } catch (error) {
          console.warn(`Error highlighting "${keyword}" at position ${from}-${to}:`, error);
        }
      });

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

    const sourceText = editor ? editor.getText() : formData.content.replace(/<[^>]*>/g, ' ');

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

  // Load thought leadership data if editing
  useEffect(() => {
    if (thoughtLeadershipId) {
      loadThoughtLeadershipData();
    }
    loadCategories();
    loadAuthors();
  }, [thoughtLeadershipId, loadThoughtLeadershipData, loadCategories, loadAuthors]);

  // Refresh categories when window regains focus
  useEffect(() => {
    const handleFocus = () => {
      loadCategories();
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [loadCategories]);

  // Set editor to current session user for Admin/Editor only
  useEffect(() => {
    if (sessionRole !== 'Author' && sessionEditorName && !formData.editor) {
      setFormData(prev => ({ ...prev, editor: sessionEditorName }));
    }
  }, [sessionEditorName, sessionRole, formData.editor]);

  // For logged-in Authors, pre-fill author name from session and keep editor empty
  useEffect(() => {
    if (sessionRole === 'Author' && sessionEditorName && !formData.author) {
      setFormData(prev => ({ ...prev, author: sessionEditorName, editor: '' }));
    }
  }, [sessionRole, sessionEditorName, formData.author]);

  // Load workflow notice (rework / rejected) for this Thought Leadership post
  useEffect(() => {
    const loadWorkflowNotice = async () => {
      if (!thoughtLeadershipId || !session) return;
      try {
        const params = new URLSearchParams({ postId: thoughtLeadershipId, limit: '1' });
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
        // ignore
      }
    };

    loadWorkflowNotice();
  }, [thoughtLeadershipId, session]);

  // Calculate keyword density when keywords or content change
  useEffect(() => {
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

    // For thought leadership, only require basic SEO fields
    if (!formData.metaTitle.trim()) {
      missingFields.push('Meta Title');
    }
    if (!formData.metaDescription.trim()) {
      missingFields.push('Meta Description');
    }
    // Focus keywords are optional for thought leadership

    return {
      isComplete: missingFields.length === 0,
      missingFields
    };
  }, [formData.metaTitle, formData.metaDescription]);

  // Update SEO completion status when SEO fields change
  useEffect(() => {
    const seoValidation = validateSEOComplete();
    setSeoComplete(seoValidation.isComplete);
  }, [formData.metaTitle, formData.metaDescription, validateSEOComplete]);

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

    const allowedTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/x-msvideo'];
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only MP4, WebM, OGG, MOV, and AVI videos are allowed.');
      return;
    }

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

      if (editor && result.fileUrl) {
        const videoHtml = `<video src="${result.fileUrl}" controls style="max-width: 100%; height: auto; margin: 1rem 0;" preload="metadata"></video>`;
        editor.chain().focus().insertContent(videoHtml).run();
      }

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

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.makemybrandlabs.com';
    const canonicalUrl = `${baseUrl}/thought-leadership/${formData.slug}`;
    setFormData(prev => ({ ...prev, canonicalUrl }));
  }, [formData.slug]);

  useEffect(() => {
    if (formData.slug && !formData.canonicalUrl.trim()) {
      generateCanonicalUrl();
    }
  }, [formData.slug, formData.canonicalUrl, generateCanonicalUrl]);

  const generateSchemaMarkup = useCallback(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": formData.title,
      "description": formData.metaDescription,
      "datePublished": formData.publishDate,
      "image": formData.featuredImage
    };
    setFormData(prev => ({ ...prev, schemaMarkup: JSON.stringify(schema, null, 2) }));
  }, [formData.title, formData.metaDescription, formData.publishDate, formData.featuredImage]);

  useEffect(() => {
    if (formData.title.trim() && formData.excerpt.trim() && !formData.schemaMarkup.trim()) {
      generateSchemaMarkup();
    }
  }, [formData.title, formData.excerpt, formData.schemaMarkup, generateSchemaMarkup]);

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

    if (!formData.author.trim()) {
      errors.author = 'Author is required';
    }

    if (!formData.featuredImageAlt.trim()) {
      errors.featuredImageAlt = 'Featured Image Alternate Text is required';
    }

    if (!formData.tags || formData.tags.length === 0) {
      errors.tags = 'Category is required';
    }

    if (!formData.status) {
      errors.status = 'Status is required';
    }

    if (!formData.publishDate.trim()) {
      errors.publishDate = 'Publish Date is required';
    }

    if (!formData.publishTime.trim()) {
      errors.publishTime = 'Publish Time is required';
    }

    if (!formData.canonicalUrl.trim()) {
      errors.canonicalUrl = 'Canonical URL is required';
    } else {
      // Validate URL format
      try {
        new URL(formData.canonicalUrl);
      } catch {
        errors.canonicalUrl = 'Canonical URL must be a valid URL';
      }
    }

    if (!formData.content || !formData.content.trim() || formData.content === '<p></p>') {
      errors.content = 'Content is required';
    } else {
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

  const validateField = (name: string, value: string | string[]) => {
    const errors = { ...fieldErrors };

    switch (name) {
      case 'title':
        if (!value || (typeof value === 'string' && !value.trim())) {
          errors.title = 'Title is required';
        } else if (typeof value === 'string' && value.length < 5) {
          errors.title = 'Title must be at least 5 characters long';
        } else {
          delete errors.title;
        }
        break;
      case 'slug':
        if (!value || (typeof value === 'string' && !value.trim())) {
          errors.slug = 'Slug is required';
        } else if (typeof value === 'string' && !/^[a-z0-9-]+$/.test(value)) {
          errors.slug = 'Slug can only contain lowercase letters, numbers, and hyphens';
        } else if (typeof value === 'string' && value.length < 3) {
          errors.slug = 'Slug must be at least 3 characters long';
        } else {
          delete errors.slug;
        }
        break;
      case 'featuredImageAlt':
        if (!value || (typeof value === 'string' && !value.trim())) {
          errors.featuredImageAlt = 'Featured Image Alternate Text is required';
        } else {
          delete errors.featuredImageAlt;
        }
        break;
      case 'tags':
        if (!value || (Array.isArray(value) && value.length === 0)) {
          errors.tags = 'Category is required';
        } else {
          delete errors.tags;
        }
        break;
      case 'status':
        if (!value || (typeof value === 'string' && !value.trim())) {
          errors.status = 'Status is required';
        } else {
          delete errors.status;
        }
        break;
      case 'publishDate':
        if (!value || (typeof value === 'string' && !value.trim())) {
          errors.publishDate = 'Publish Date is required';
        } else {
          delete errors.publishDate;
        }
        break;
      case 'publishTime':
        if (!value || (typeof value === 'string' && !value.trim())) {
          errors.publishTime = 'Publish Time is required';
        } else {
          delete errors.publishTime;
        }
        break;
      case 'canonicalUrl':
        if (!value || (typeof value === 'string' && !value.trim())) {
          errors.canonicalUrl = 'Canonical URL is required';
        } else if (typeof value === 'string') {
          try {
            new URL(value);
            delete errors.canonicalUrl;
          } catch {
            errors.canonicalUrl = 'Canonical URL must be a valid URL';
          }
        } else {
          delete errors.canonicalUrl;
        }
        break;
      case 'content': {
        const val = typeof value === 'string' ? value : '';
        if (!val || !val.trim() || val === '<p></p>') {
          errors.content = 'Content is required';
        } else {
          const tempDiv = document.createElement('div');
          tempDiv.innerHTML = val;
          const textContent = tempDiv.textContent || tempDiv.innerText || '';
          if (textContent.trim().length < 100) {
            errors.content = 'Content must be at least 100 characters long';
          } else {
            delete errors.content;
          }
        }
        break;
      }
      case 'excerpt': {
        const val = typeof value === 'string' ? value : '';
        if (!val.trim()) {
          errors.excerpt = 'Excerpt is required';
        } else if (val.length < 50) {
          errors.excerpt = 'Excerpt must be at least 50 characters long';
        } else if (val.length > 300) {
          errors.excerpt = 'Excerpt must be less than 300 characters';
        } else {
          delete errors.excerpt;
        }
        break;
      }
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

  const saveThoughtLeadership = async (status?: 'Draft' | 'Published', skipValidation = false) => {
    if (!skipValidation && !validateForm()) return false;

    setIsSaving(true);
    setError(null);

    try {
      const thoughtLeadershipData = {
        ...formData,
        status: status || formData.status
      };

      const url = thoughtLeadershipId ? `/api/admin/thought-leadership/${thoughtLeadershipId}` : '/api/admin/thought-leadership';
      const method = thoughtLeadershipId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(thoughtLeadershipData),
      });

      let result;
      try {
        const responseText = await response.text();
        result = responseText ? JSON.parse(responseText) : {};
      } catch (parseError) {
        console.error('Failed to parse response:', parseError);
        if (!response.ok) {
          throw new Error(`Failed to save thought leadership: ${response.status} ${response.statusText}`);
        }
        result = { success: true };
      }

      if (!response.ok) {
        console.error('Save thought leadership error response:', result);
        const errorMsg = result.error || result.message || `Failed to save thought leadership: ${response.status} ${response.statusText}`;
        throw new Error(errorMsg);
      }

      if (result.error) {
        throw new Error(result.error);
      }

      const newId = result.thoughtLeadershipId || result.blogId;
      if (!thoughtLeadershipId && newId) {
        router.push(`/admin/thought-leadership/${newId}/edit`);
        return { success: true, thoughtLeadershipId: newId };
      } else {
        return { success: true, thoughtLeadershipId: thoughtLeadershipId || result.thoughtLeadershipId };
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save thought leadership';
      console.error('Error in saveThoughtLeadership:', err);
      setError(errorMessage);
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveDraft = async () => {
    setFieldErrors({});
    setError(null);

    const result = await saveThoughtLeadership('Draft', true);
    if (result) {
      router.push('/admin/thought-leadership');
    }
  };

  const handlePublish = async () => {
    setError(null);
    setFieldErrors({});

    const isPublished = formData.status === 'Published';

    // Admin can publish directly.
    // Editors can directly update already published posts (same behaviour as BlogEditor).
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
          `Cannot publish thought leadership. Please complete the following SEO settings: ${missingFieldsText}`
        );
        const seoElement = document.querySelector('[data-seo-section]');
        if (seoElement) {
          seoElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      try {
        const result = await saveThoughtLeadership('Published', false);
        const isSuccess = result !== false;

        if (isSuccess) {
          const isNewContent = !thoughtLeadershipId;

          if (isNewContent) {
            const contentId = typeof result === 'object' ? result?.thoughtLeadershipId : null;

            if (contentId) {
              localStorage.setItem(
                'pendingNewsletter',
                JSON.stringify({
                  contentId,
                  contentType: 'thought-leadership',
                  timestamp: Date.now()
                })
              );
            }
          }

          await new Promise(resolve => setTimeout(resolve, 300));
          window.location.href = '/admin/thought-leadership';
        } else {
          console.error(
            'Save thought leadership returned false. Check error state and console for details.'
          );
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
      const saveResult = await saveThoughtLeadership('Draft', false);

      if (!saveResult) {
        setError('Failed to save draft before requesting publish.');
        return;
      }

      let createdId: string | undefined;
      if (typeof saveResult === 'object' && saveResult !== null) {
        createdId = saveResult.thoughtLeadershipId;
      } else if (thoughtLeadershipId) {
        createdId = thoughtLeadershipId;
      }

      if (!createdId) {
        console.warn(
          'No thought-leadership ID available after saving draft. Cannot create workflow request.'
        );
        setError('Unable to create publish request – missing Thought Leadership ID.');
        return;
      }

      const response = await fetch('/api/admin/posts/workflow/publish-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          postId: createdId,
          postType: 'thought',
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
        console.error('Publish request API error (Thought Leadership):', msg);
        return;
      }

      const requestLabel =
        sessionRole === 'Author'
          ? 'Review & Assign Editor Request'
          : 'Review & Publish Request';
      setInfoMessage(`${requestLabel} sent to Admin.`);
      await new Promise(resolve => setTimeout(resolve, 300));
      window.location.href = '/admin/thought-leadership';
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : 'Failed to create publish request. Please try again.';
      setError(errorMsg);
      console.error('Publish request error (Thought Leadership):', err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading thought leadership data...</p>
        </div>
      </div>
    );
  }

  if (showPreview) {
    return (
      <ThoughtLeadershipPreview
        formData={{
          title: formData.title,
          slug: formData.slug,
          publishDate: formData.publishDate,
          publishTime: formData.publishTime,
          author: formData.author,
          editor: formData.editor,
          tags: formData.tags,
          excerpt: formData.excerpt,
          content: formData.content,
          featuredImage: formData.featuredImage,
          featuredImageAlt: formData.featuredImageAlt,
          status: formData.status
        }}
        onBackToEdit={() => setShowPreview(false)}
      />
    );
  }

  return (
    <div className="relative space-y-6">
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

      {/* Error & workflow info */}
      {error && (
        <div
          className="bg-red-50 border border-red-200 rounded-xl p-4 shadow-sm"
          style={{
            background: 'rgba(254, 242, 242, 0.9)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)'
          }}
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3 flex-1">
              <h3 className="text-sm font-medium text-red-800">Error</h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
            </div>
            <div className="ml-auto pl-3">
              <button
                onClick={() => setError(null)}
                className="inline-flex text-red-400 hover:text-red-600 transition-colors"
              >
                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons + Floating checklist (aligned with BlogEditor header logic) */}
      {(() => {
        const seoValidation = validateSEOComplete();
        const items: ChecklistItem[] = [
          { id: 'title', label: 'Add a title (≥ 5 characters)', done: !fieldErrors.title && !!formData.title.trim() && formData.title.length >= 5 },
          { id: 'slug', label: 'Provide a valid slug (lowercase, numbers, hyphens, ≥ 3)', done: !fieldErrors.slug && !!formData.slug.trim() && /^[a-z0-9-]{3,}$/.test(formData.slug) },
          { id: 'content', label: 'Write content (≥ 100 characters)', done: !fieldErrors.content && !!formData.content && formData.content !== '<p></p>' },
          { id: 'excerpt', label: 'Add an excerpt (50-300 characters)', done: !fieldErrors.excerpt && !!formData.excerpt.trim() && formData.excerpt.length >= 50 && formData.excerpt.length <= 300 },
          { id: 'featuredImageAlt', label: 'Featured Image Alternate Text', done: !fieldErrors.featuredImageAlt && !!formData.featuredImageAlt.trim() },
          { id: 'category', label: 'Select a category', done: !fieldErrors.tags && formData.tags && formData.tags.length > 0 },
          { id: 'publishDate', label: 'Set publish date & time', done: !fieldErrors.publishDate && !fieldErrors.publishTime && !!formData.publishDate.trim() && !!formData.publishTime.trim() },
          { id: 'author', label: 'Author is set', done: !!formData.author.trim() },
          { id: 'canonicalUrl', label: 'Canonical URL', done: !fieldErrors.canonicalUrl && !!formData.canonicalUrl.trim() },
        ];

        const seoItems: ChecklistItem[] = [
          { id: 'metaTitle', label: 'SEO: Meta Title', done: !!formData.metaTitle.trim() && !fieldErrors.metaTitle },
          { id: 'metaDescription', label: 'SEO: Meta Description', done: !!formData.metaDescription.trim() && !fieldErrors.metaDescription },
          { id: 'focusKeywords', label: 'SEO: Focus Keywords (Optional)', done: !!formData.focusKeywords.trim() },
          { id: 'ogTitle', label: 'SEO: Open Graph Title', done: !!formData.ogTitle.trim() && !fieldErrors.ogTitle },
          { id: 'ogDescription', label: 'SEO: Open Graph Description', done: !!formData.ogDescription.trim() && !fieldErrors.ogDescription },
          { id: 'ogImage', label: 'SEO: Open Graph Image', done: !!formData.ogImage.trim() },
          { id: 'twitterTitle', label: 'SEO: Twitter Title', done: !!formData.twitterTitle.trim() && !fieldErrors.twitterTitle },
          { id: 'twitterDescription', label: 'SEO: Twitter Description', done: !!formData.twitterDescription.trim() && !fieldErrors.twitterDescription },
          { id: 'twitterImage', label: 'SEO: Twitter Image', done: !!formData.twitterImage.trim() },
          { id: 'schemaMarkup', label: 'SEO: Schema Markup', done: !!formData.schemaMarkup.trim() },
        ];

        const combined = [...items, ...seoItems];
        const checklistComplete = combined.every(i => i.done);
        const showChecklist =
          !checklistComplete || error !== null || Object.keys(fieldErrors).length > 0 || !seoValidation.isComplete;

        const jumpTo = (id: string) => {
          const byName = (name: string) =>
            document.querySelector(`[name="${name}"]`) as HTMLElement | null;
          const smoothScroll = (el: HTMLElement | null) => {
            if (!el) return;
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            if ('focus' in el) {
              try {
                (el as HTMLInputElement).focus({ preventScroll: true });
              } catch {
                // ignore
              }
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
            case 'featuredImageAlt':
              return smoothScroll(byName('featuredImageAlt'));
            case 'category': {
              const categorySelect =
                document.querySelector('select[value]') || document.querySelector('select');
              return smoothScroll(categorySelect as HTMLElement | null);
            }
            case 'publishDate':
              return smoothScroll(byName('publishDate'));
            case 'author':
              return smoothScroll(byName('author'));
            case 'canonicalUrl':
              smoothScroll(document.querySelector('[data-seo-section]') as HTMLElement | null);
              return smoothScroll(byName('canonicalUrl'));
            case 'metaTitle':
            case 'metaDescription':
            case 'focusKeywords':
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

        return (
          <>
            <ActionButtons
              status={formData.status}
              seoComplete={seoComplete}
              checklistComplete={checklistComplete}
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

            {showChecklist && (
              <FloatingChecklist
                title="Publishing Checklist"
                items={combined}
                hideWhenComplete={true}
                onItemClick={jumpTo}
              />
            )}
          </>
        );
      })()}

      <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-3 min-h-[800px]">
          {/* Main Content Area */}
          <div className="lg:col-span-2 p-8 space-y-8 border-r border-sky-200/30 flex flex-col">
            <div className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2 tracking-tight">
                  Title <span className="text-sky-600">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className={`w-full border-2 rounded-lg px-4 py-2.5 text-sm font-normal transition-all focus:border-sky-500 focus:outline-none outline-none ${fieldErrors.title
                    ? 'border-red-300 bg-red-50/50'
                    : 'border-sky-200 bg-white hover:border-sky-300'
                    }`}
                  placeholder="Enter thought leadership title"
                />
                {fieldErrors.title && (
                  <p className="mt-1.5 text-sm  text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {fieldErrors.title}
                  </p>
                )}
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2 tracking-tight">
                  Slug/URL <span className="text-sky-600">*</span>
                </label>
                <div className="flex space-x-2">
                  <span className="inline-flex items-center px-4 py-2.5 border-2 border-r-0 border-sky-200 bg-gradient-to-r from-sky-50 to-blue-50 text-sky-700 text-sm font-semibold rounded-l-lg">
                    /thought-leadership/
                  </span>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleInputChange}
                    className={`flex-1 border-2 rounded-r-lg px-4 py-2.5 text-sm font-normal transition-all focus:border-sky-500 focus:outline-none outline-none ${fieldErrors.slug
                      ? 'border-red-300 bg-red-50/50'
                      : 'border-sky-200 bg-white hover:border-sky-300'
                      }`}
                    placeholder="thought-leadership-slug"
                  />
                  <button
                    type="button"
                    onClick={generateSlug}
                    className="px-4 py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-lg hover:from-sky-600 hover:to-blue-700 transition-all font-semibold text-sm shadow-sm hover:shadow-md"
                  >
                    Generate
                  </button>
                </div>
                {fieldErrors.slug && (
                  <p className="mt-1.5 text-sm  text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {fieldErrors.slug}
                  </p>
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
                <label className="block text-sm font-semibold text-gray-800 mb-2 tracking-tight">
                  Excerpt <span className="text-sky-600">*</span>
                  <span className="ml-2 text-xs  text-sky-600">
                    ({formData.excerpt.length}/300 characters)
                  </span>
                </label>
                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleInputChange}
                  rows={3}
                  className={`w-full border-2 rounded-lg px-4 py-2.5 text-sm font-normal transition-all focus:border-sky-500 focus:outline-none outline-none resize-none ${fieldErrors.excerpt
                    ? 'border-red-300 bg-red-50/50'
                    : 'border-sky-200 bg-white hover:border-sky-300'
                    }`}
                  placeholder="Brief summary of your thought leadership post"
                />
                {fieldErrors.excerpt && (
                  <p className="mt-1.5 text-sm  text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {fieldErrors.excerpt}
                  </p>
                )}
              </div>

              <div className="my-8 border-t border-sky-200/50" />

              {/* Featured Image */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2 tracking-tight">
                  Featured Image
                </label>
                <div className="space-y-2">
                  {formData.featuredImage ? (
                    <div className="relative group">
                      <Image
                        src={formData.featuredImage}
                        alt={formData.featuredImageAlt || 'Featured image'}
                        width={400}
                        height={192}
                        className="w-full h-48 object-cover rounded-lg shadow-md border-2 border-sky-200"
                      />
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, featuredImage: '' }))}
                        className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all shadow-lg hover:shadow-xl"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div
                      className="border-2 border-dashed border-sky-300 rounded-xl p-8 text-center bg-gradient-to-br from-sky-50/50 to-blue-50/50 hover:from-sky-100/50 hover:to-blue-100/50 transition-all"
                      style={{
                        background: 'rgba(239, 246, 255, 0.3)',
                        backdropFilter: 'blur(5px)',
                        WebkitBackdropFilter: 'blur(5px)'
                      }}
                    >
                      <Upload className="mx-auto h-12 w-12 text-sky-400" />
                      <div className="mt-3">
                        <label className="cursor-pointer">
                          <span className="text-sky-600 hover:text-sky-700 font-semibold text-sm transition-colors">Upload an image</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </label>
                        <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                      </div>
                    </div>
                  )}
                  {infoMessage && (
                    <div
                      className="bg-blue-50 border border-blue-200 rounded-xl p-4 shadow-sm"
                      style={{
                        background: 'rgba(239, 246, 255, 0.9)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)'
                      }}
                    >
                      <p className="text-sm text-blue-800">{infoMessage}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Featured Image Alt Text */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2 tracking-tight">
                  Featured Image Alternate Text <span className="text-sky-600">*</span>
                </label>
                <input
                  type="text"
                  name="featuredImageAlt"
                  value={formData.featuredImageAlt}
                  onChange={handleInputChange}
                  className="w-full border-2 border-sky-200 rounded-lg px-4 py-2.5 text-sm font-normal transition-all focus:border-sky-500 focus:outline-none outline-none bg-white hover:border-sky-300"
                  placeholder="Describe the image for accessibility and SEO"
                  required
                />
                <p className="mt-1.5 text-xs text-gray-500 ">Used for accessibility and image alt attribute.</p>
                {fieldErrors.featuredImageAlt && (
                  <p className="mt-1.5 text-sm  text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {fieldErrors.featuredImageAlt}
                  </p>
                )}
              </div>

              {/* Post Type (fixed) */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2 tracking-tight">
                  Post Type <span className="text-sky-600">*</span>
                </label>
                <input
                  type="text"
                  value="Thought Leadership"
                  readOnly
                  className="w-full border-2 border-sky-200 rounded-lg px-4 py-2.5 bg-gradient-to-r from-sky-50 to-blue-50 text-gray-900 font-normal text-sm cursor-not-allowed"
                />
              </div>

              {/* Author, Editor, Category, Publish */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-semibold text-gray-800 tracking-tight">
                      Author <span className="text-sky-600">*</span>
                    </label>
                  </div>
                  <select
                    name="author"
                    value={formData.author}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, author: e.target.value }));
                      validateField('author', e.target.value);
                    }}
                    disabled={availableAuthors.length === 0 || lockAuthorForEditor}
                    className={`w-full border-2 rounded-lg px-4 py-2.5 text-sm font-normal transition-all focus:border-sky-500 focus:outline-none outline-none ${fieldErrors.author ? 'border-red-300 bg-red-50/50' : 'border-sky-200 bg-white hover:border-sky-300'
                      } ${availableAuthors.length === 0 || lockAuthorForEditor
                        ? 'bg-sky-50 cursor-not-allowed text-gray-500'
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
                  <p className="mt-1.5 text-sm text-gray-500 ">
                    Authors are managed in the Author Personal Data module
                  </p>
                  {availableAuthors.length === 0 && (
                    <p className="mt-1.5 text-xs text-amber-600  flex items-center gap-1">
                      <span>⚠️</span> No author profiles available. Please add author personal data first.
                    </p>
                  )}
                  {fieldErrors.author && (
                    <p className="mt-1.5 text-sm  text-red-600 flex items-center gap-1">
                      <span>⚠️</span> {fieldErrors.author}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 tracking-tight">
                    Editor <span className="text-sky-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="editor"
                    value={formData.editor}
                    disabled
                    readOnly
                    className="w-full border-2 border-sky-200 rounded-lg px-4 py-2.5 bg-gradient-to-r from-sky-50 to-blue-50 text-gray-700 font-normal text-sm cursor-not-allowed"
                  />
                  <p className="mt-1.5 text-xs text-gray-500 ">
                    {sessionRole === 'Author'
                      ? 'Editor will be assigned by Admin during review'
                      : 'Editor is fixed to your account'}
                  </p>
                </div>

                {/* Category & Publish Date/Time */}
                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Category */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2 tracking-tight">
                      Category <span className="text-sky-600">*</span>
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
                                  setFormData(prev => ({ ...prev, tags: [selectedCategory] }));
                                  validateField('tags', [selectedCategory]);
                                  setNewTag('');
                                }
                              }}
                              className={`w-full border-2 border-sky-200 rounded-lg px-4 py-2.5 text-sm font-normal transition-all focus:border-sky-500 focus:outline-none outline-none bg-white hover:border-sky-300 ${fieldErrors.tags ? 'border-red-300 bg-red-50/50' : ''}`}
                              required
                            >
                              <option value="">Select category</option>
                              {filteredCategories.length === 0 ? (
                                <option value="" disabled>
                                  No thought leadership categories available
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
                      <p className="text-xs text-gray-500 mb-2 ">
                        Select one category from the dropdown above. Only one category is allowed.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.slice(0, 1).map(tag => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-sky-100 to-blue-100 text-sky-700 border border-sky-200 shadow-sm"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => {
                                handleRemoveTag(tag);
                                validateField('tags', []);
                              }}
                              className="ml-2 text-sky-600 hover:text-sky-800 transition-colors font-bold"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                      {fieldErrors.tags && (
                        <p className="mt-1.5 text-sm  text-red-600 flex items-center gap-1">
                          <span>⚠️</span> {fieldErrors.tags}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Publish Date & Time */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2 tracking-tight">
                      Publish Date & Time <span className="text-sky-600">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        name="publishDate"
                        value={formData.publishDate}
                        onChange={handleInputChange}
                        className="border-2 border-sky-200 rounded-lg px-4 py-2.5 text-sm font-normal transition-all focus:border-sky-500 focus:outline-none outline-none bg-white hover:border-sky-300"
                      />
                      <input
                        type="time"
                        name="publishTime"
                        value={formData.publishTime}
                        onChange={handleInputChange}
                        className="border-2 border-sky-200 rounded-lg px-4 py-2.5 text-sm font-normal transition-all focus:border-sky-500 focus:outline-none outline-none bg-white hover:border-sky-300"
                      />
                    </div>
                    {(fieldErrors.publishDate || fieldErrors.publishTime) && (
                      <p className="mt-1.5 text-sm  text-red-600 flex items-center gap-1">
                        <span>⚠️</span> {fieldErrors.publishDate || fieldErrors.publishTime}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="p-8 space-y-8 flex flex-col overflow-y-auto">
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
                enableSchema: formData.enableSchema,
                blogType: 'Thought & Leadership'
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
