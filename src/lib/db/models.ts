import type { ObjectId } from 'mongodb';
export interface ContactFormData {
  _id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
  website?: string;
  services?: string;
  nda: boolean;
  files?: {
    name: string;
    size: number;
    type: string;
    url: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
  status: 'new' | 'in_progress' | 'completed' | 'archived';
  source: 'contact_form' | 'other';
  // Source tracking fields for footer contact form
  sourcePage?: string; // Full URL or path where form was submitted
  sourceType?: 'blog' | 'news-pr' | 'thought-leadership' | 'page' | null; // Type of page
  sourceSlug?: string; // Slug of the blog/news-pr/thought-leadership post
}

export interface EmailTemplate {
  to: string;
  from: string;
  subject: string;
  html: string;
  text?: string;
}

export interface BlogPost {
  _id?: string;
  title?: string; // Optional for drafts
  slug?: string; // Optional for drafts
  content?: string; // Optional for drafts
  excerpt?: string; // Optional for drafts
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  editor?: string;
  tags?: string[]; // Optional for drafts
  status: 'Draft' | 'Published' | 'Scheduled';
  publishDate?: string;
  publishTime?: string;
  // Controls search engine indexing for this blog. True = index, False = no-index
  indexed?: boolean;
  metaTitle?: string | undefined;
  metaDescription?: string | undefined;
  focusKeywords?: string | undefined;
  canonicalUrl?: string | undefined;
  ogTitle?: string | undefined;
  ogDescription?: string | undefined;
  ogImage?: string | undefined;
  twitterTitle?: string | undefined;
  twitterDescription?: string | undefined;
  twitterImage?: string | undefined;
  schemaMarkup?: string | undefined;
  enableSchema?: boolean;
  views?: number; // Optional for drafts
  createdAt?: Date; // Set by server
  updatedAt?: Date; // Set by server
  lastModified?: Date;
  /**
   * Immutable origin role for this post.
   * - 'Author'  => Author created
   * - 'Editor'  => Editor created
   * - 'Admin'   => Admin created
   *
   * This is set ONLY at creation time and must never be changed by
   * subsequent edits, workflow requests, or role changes.
   */
  createdByRole?: 'Author' | 'Editor' | 'Admin';
  blogType?: 'Post' | 'News' | 'Thought & Leadership'; // Optional for drafts, defaults to 'Post'
  postType?: 'News' | 'Press Release'; // For news-pr collection to distinguish between News and Press Releases
  isDeleted?: boolean; // Soft delete flag
  deletedAt?: Date | null; // Timestamp when deleted
  deletedBy?: string; // User who deleted (optional)
}

export interface BlogCategory {
  _id?: string | ObjectId;
  name: string;
  slug: string;
  description?: string;
  type?: 'news' | 'blogs' | 'thought & leadership';
  isActive: boolean;
  isDeleted?: boolean; // Soft delete flag
  deletedAt?: Date | null; // Timestamp when deleted
  deletedBy?: string; // User who deleted (optional)
  createdAt: Date;
  updatedAt: Date;
}

export interface ServiceMeta {
  _id?: string;
  serviceName: string;
  slug: string; // route path, e.g., "services/brand-development" or "about"
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  schemaMarkup?: string;
  /**
   * Controls search engine indexing for this service page.
   * - true  => index (allow search engines)
   * - false => noindex (hide from search engines)
   * - undefined => treated as indexed by default for backwards compatibility
   */
  indexed?: boolean;
  /**
   * Controls whether this service page should be visible on the live site.
   * - true / undefined => visible
   * - false            => hidden (can be used by front-end to 404 or gate content)
   */
  isVisible?: boolean;
  status: 'Draft' | 'Published';
  createdAt: Date;
  updatedAt: Date;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQ {
  _id?: string;
  questions: FAQItem[]; // Array of Q&A pairs
  mappedTo?: string; // Service or blog slug
  mappedToBlogId?: string; // Blog ID if mapped to a blog
  status: 'Active' | 'Inactive' | 'Draft';
  schemaEnabled: boolean;
  schemaMarkup?: string;
  author: string;
  /**
   * Editor (logged-in user) who last edited the FAQ.
   * This is optional for backwards compatibility with existing documents.
   */
  editor?: string;
  slug: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    focusKeywords?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface AuditLog {
  _id?: string;
  userId: string;
  userName: string;
  userEmail: string;
  action: 'CREATE' | 'EDIT' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'EXPORT' | 'IMPORT' | 'VIEW' | 'DOWNLOAD' | 'UPLOAD';
  resourceType: 'BLOG' | 'FAQ' | 'USER' | 'MEDIA' | 'SERVICE' | 'SEO' | 'SYSTEM' | 'PAGE' | 'FILE';
  resourceId: string;
  resourceName: string;
  details: string;
  ipAddress: string;
  userAgent: string;
  status: 'SUCCESS' | 'FAILURE' | 'PENDING';
  metadata?: Record<string, unknown>;
  timestamp: Date;
}

export interface BackupSchedule {
  _id?: string;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  time: string;
  isActive: boolean;
  lastRun?: Date;
  nextRun?: Date;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

export interface ExportHistory {
  _id?: string;
  type: string;
  filename: string;
  size: number;
  format: 'csv' | 'json';
  createdAt: Date;
  createdBy: string;
  status: 'completed' | 'failed' | 'in-progress';
}

export interface DatabaseBackup {
  _id?: string;
  filename: string;
  size: number;
  collections: string[];
  createdAt: Date;
  createdBy: string;
  status: 'in-progress' | 'completed' | 'failed';
  type: 'manual' | 'scheduled';
  error?: string;
}

export interface RestoreHistory {
  _id?: string;
  filename: string;
  restoredCollections: string[];
  restoredDocuments: number;
  restoredAt: Date;
  restoredBy: string;
  status: 'in-progress' | 'completed' | 'failed';
  error?: string;
}

export interface Notification {
  _id?: string;
  userId?: string; // If null, it's a system-wide notification
  type: 'blog-scheduled' | 'blog-published' | 'blog-draft' | 'system' | 'user-activity';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  relatedId?: string;
  metadata?: {
    author?: string;
    scheduledDate?: string;
    publishDate?: string;
    tags?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface MediaFile {
  _id?: string;
  filename: string;
  originalName: string;
  path: string;
  url: string;
  type: 'image' | 'video' | 'document';
  mimeType: string;
  size: number;
  dimensions?: {
    width: number;
    height: number;
  };
  altText?: string;
  title?: string;
  caption?: string;
  description?: string;
  tags?: string[];
  pageUrl?: string; // Page where image is used (e.g., /blogs/slug, /news-pr/slug, /thought-leadership/slug)
  uploadedBy: string;
  usedIn: {
    type: 'blog' | 'service' | 'page';
    id: string;
    title: string;
    field?: string; // e.g., 'featuredImage', 'content', 'ogImage', etc.
  }[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PortfolioProjectScopeOrResult {
  description: string;
  chips: string[];
}

export interface PortfolioGalleryRow {
  type:
    | 'full'
    | 'two-column'
    | 'three-column'
    | 'left-large'
    | 'right-large';
  images: string[];
}

export interface PortfolioMainCategory {
  _id?: string | ObjectId;
  title: string;
  description?: string;
  live?: boolean;
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PortfolioSubcategory {
  _id?: string | ObjectId;
  main_category_id: string;
  title: string;
  description?: string;
  live?: boolean;
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PortfolioEntry {
  _id?: string | ObjectId;
  projectId: number;
  slug: string;
  title: string;
  description: string;
  /** @deprecated Prefer main_category_ids and subcategory_ids. */
  category: 'web' | 'mobile' | 'branding';
  main_category_ids?: string[];
  subcategory_ids?: string[];
  industry?: string;
  image: string;
  laptopImage?: string;
  screenshots?: string[];
  client?: string;
  projectDuration?: string;
  overview?: string;
  gallery?: PortfolioGalleryRow[];
  lightboxImages?: string[];
  scope?: PortfolioProjectScopeOrResult;
  result?: PortfolioProjectScopeOrResult;
  relatedImages?: string[];
  status: 'Draft' | 'Published';
  indexed?: boolean;
  isVisible?: boolean;
  isDeleted?: boolean;
  deletedAt?: Date | null;
  deletedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Blog URL Redirections
export interface BlogRedirect {
  _id?: string | ObjectId;
  sourceUrl: string; // full path starting with /
  destinationUrl: string; // full path starting with /
  type: 301 | 302; // HTTP redirect type
  isActive: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubscribeFormData {
  _id?: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  source: 'subscribe_form';
  // Add source tracking fields
  sourcePage?: string;
  sourceType?: 'blog' | 'news' | 'thought_leadership' | null;
}

export interface TestimonialEntry {
  _id?: string | ObjectId;
  clientName: string;
  clientDesignation: string;
  clientCompany: string;
  clientCompanyLogo: string;
  rating: number; // Rating value (e.g., 4.5)
  platformId?: string | ObjectId | null; // Reference to testimonial_platforms collection
  review: string; // Client review text
  projectLink?: string; // Link to the project/case study
  hasProjectLink?: boolean; // Whether to show the project link button
  avatar?: string; // Optional client avatar
  isActive: boolean;
  isFeatured?: boolean; // Whether this testimonial is featured
  isDeleted?: boolean; // Soft delete flag
  deletedAt?: Date | null; // Timestamp when deleted
  deletedBy?: string; // User who deleted (optional)
  createdAt: Date;
  updatedAt: Date;
}

// Legacy interface for backward compatibility during migration
export interface Testimonial extends Omit<TestimonialEntry, 'platformId'> {
  platformLogo?: string; // Deprecated: use platformId instead
}

export interface TestimonialPlatform {
  _id?: string | ObjectId;
  name: string;
  logo: string; // URL to the platform logo image
  description?: string;
  isActive: boolean;
  isDeleted?: boolean; // Soft delete flag
  deletedAt?: Date | null; // Timestamp when deleted
  deletedBy?: string; // User who deleted (optional)
  createdAt: Date;
  updatedAt: Date;
}

// Legacy interface for backward compatibility during migration
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Platform extends Omit<TestimonialPlatform, 'isDeleted' | 'deletedAt' | 'deletedBy'> {}

export interface DailyWorkRecord {
  _id?: string | ObjectId;
  userId: string; // User ID who performed the action
  userName: string; // User name for quick reference
  userEmail: string; // User email for quick reference
  moduleType: 'blog' | 'news' | 'thought' | 'faq' | 'media'; // Module where action was performed
  actionType: 'create' | 'update' | 'delete' | 'publish' | 'draft' | 'unpublish'; // Type of action
  objectId: string; // ID of the object (blog, news, FAQ, etc.)
  objectTitle: string; // Title of the object for display
  objectSlug?: string; // Slug of the object (if applicable)
  actionDetails: string; // Summary of what was changed
  metadata?: {
    fieldsChanged?: string[]; // List of fields that were modified
    previousValues?: Record<string, unknown>; // Previous values (summary)
    newValues?: Record<string, unknown>; // New values (summary)
    status?: string; // Status change (e.g., Draft -> Published)
  };
  ipAddress?: string; // IP address of the user
  userAgent?: string; // User agent/browser info
  timezone?: string; // User's timezone
  timestamp: Date; // When the action was performed
  createdAt: Date; // Record creation time (same as timestamp, but explicit)
}

// Workflow requests for Blogs, News/PR and Thought Leadership
export interface PostWorkflowHistoryEntry {
  type:
    | 'request_created'
    | 'approved'
    | 'rework_requested'
    | 'rework_resubmitted'
    | 'rejected'
    | 'editor_assigned'
    | 'cancelled'
    | 'editor_accepted';
  message: string;
  createdAt: Date;
  createdById: string;
  createdByName: string;
  reason?: string;
}

export type PostWorkflowStatus =
  | 'pending_admin_review'
  | 'rework_requested'
  | 'rejected'
  | 'approved_published'
  | 'editor_assigned_pending_review'
  | 'cancelled';

export interface PostWorkflowRequest {
  _id?: string | ObjectId;
  postId: string;
  postType: 'blog' | 'news-pr' | 'thought';
  title: string;
  /** Copied from post when the publish request is created (for audit / legacy fallback). */
  publishDate?: string;
  publishTime?: string;
  slug?: string;
  publicPath?: string;
  authorName: string;
  editorName: string;
  requesterId: string;
  requesterName: string;
  requesterRole: 'Editor' | 'Author';
  assignedEditorId?: string | null;
  assignedEditorName?: string | null;
  status: PostWorkflowStatus;
  history: PostWorkflowHistoryEntry[];
  createdAt: Date;
  updatedAt: Date;
}

export interface InterlinkRule {
  _id?: string | ObjectId;
  pagePath: string; // Full path of the page (e.g., "/blogs/my-post", "/news-pr/article")
  selectedText: string; // The text that was selected
  contextBefore: string; // Text before the selection (for matching)
  contextAfter: string; // Text after the selection (for matching)
  url: string; // Target URL (can be internal path or external URL)
  color?: string; // CSS color for the linked text (e.g. "#2563eb")
  rel?: string | null; // Link rel attribute: 'nofollow' or null (dofollow)
  isActive: boolean; // Whether this interlink is active
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string; // User who created this rule
}

// Chat and Messaging Models
export interface ChatMessage {
  _id?: string | ObjectId;
  conversationId: string | ObjectId;
  senderId: string; // User ID who sent the message
  senderName: string; // User name for quick reference
  senderEmail: string; // User email for quick reference
  content: string; // Message content
  messageType: 'text' | 'system' | 'task_notification' | 'bot'; // Type of message
  isRead: boolean; // Whether the message has been read
  readAt?: Date; // When the message was read
  /**
   * Per-user soft delete:
   * - When a user \"deletes\" a message or clears a chat, we add their userId here.
   * - The message stays in the database and is still visible to other participants.
   */
  deletedFor?: string[]; // Array of userIds for whom this message is hidden
  relatedTaskId?: string; // If this is a task notification, link to task
  relatedNotificationId?: string; // If this is related to a notification
  metadata?: {
    taskTitle?: string;
    taskStatus?: string;
    notificationType?: string;
    [key: string]: unknown;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatConversation {
  _id?: string | ObjectId;
  participants: string[]; // Array of user IDs
  participantNames: { [userId: string]: string }; // Map of userId to name
  participantEmails: { [userId: string]: string }; // Map of userId to email
  lastMessage?: string; // Last message content for preview
  lastMessageAt?: Date; // Timestamp of last message
  lastMessageSenderId?: string; // Who sent the last message
  unreadCount: { [userId: string]: number }; // Unread count per user
  isGroup: boolean; // Whether this is a group conversation
  groupName?: string; // Name of the group (if group chat)
  createdAt: Date;
  updatedAt: Date;
}
