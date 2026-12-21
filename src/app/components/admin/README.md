# Admin Panel Components

This directory contains the UI components for the Make My Brand Admin Panel.

## Components Overview

### Core Layout Components
- **AdminHeader** - Top navigation bar with user profile and notifications
- **AdminSidebar** - Left sidebar navigation with all admin modules
- **AdminLayout** - Main layout wrapper for admin pages

### Authentication Components
- **LoginForm** - Admin login form with email/password and remember me

### Dashboard Components
- **DashboardStats** - Key metrics and statistics cards
- **RecentActivity** - Latest user actions and content updates
- **QuickActions** - Common admin tasks and shortcuts

### User Management Components
- **UserManagement** - User CRUD operations with role-based access control

### Blog Management Components
- **BlogList** - Complete blog listing with bulk actions and status management
- **BlogFilters** - Advanced search and filtering for blogs
- **BlogEditor** - Comprehensive blog creation and editing interface

### FAQ Management Components
- **FAQList** - Complete FAQ listing with bulk actions and status management
- **FAQFilters** - Advanced search and filtering for FAQs
- **FAQEditor** - Comprehensive FAQ creation and editing interface

### Service Meta Management Components
- **ServiceMetaList** - Complete service page listing with meta information and SEO scores
- **ServiceMetaFilters** - Advanced search and filtering for service pages
- **ServiceMetaEditor** - Comprehensive service meta creation and editing interface

### Media Library Components
- **MediaUpload** - Drag and drop file upload with progress tracking
- **MediaFilters** - Advanced search and filtering for media files
- **MediaGallery** - Grid and list view gallery with alt text management

## File Structure

```
src/
├── app/
│   └── admin/
│       ├── layout.tsx          # Admin layout wrapper
│       ├── page.tsx            # Dashboard overview
│       ├── login/
│       │   └── page.tsx        # Login page
│       ├── users/
│       │   └── page.tsx        # User management page
│       ├── blogs/
│       │   ├── page.tsx        # Blog management overview
│       │   ├── new/
│       │   │   └── page.tsx    # Create new blog
│       │   └── [id]/
│       │       └── edit/
│       │           └── page.tsx # Edit existing blog
│       ├── faqs/
│       │   ├── page.tsx        # FAQ management overview
│       │   ├── new/
│       │   │   └── page.tsx    # Create new FAQ
│       │   └── [id]/
│       │       └── edit/
│       │           └── page.tsx # Edit existing FAQ
│       ├── service-meta/
│       │   ├── page.tsx        # Service meta management overview
│       │   ├── new/
│       │   │   └── page.tsx    # Create new service page meta
│       │   └── [id]/
│       │       └── edit/
│       │           └── page.tsx # Edit existing service page meta
│       └── media/
│           └── page.tsx        # Media library overview
└── components/
    └── admin/
        ├── AdminHeader.tsx     # Header component
        ├── AdminSidebar.tsx    # Sidebar navigation
        ├── LoginForm.tsx       # Login form
        ├── DashboardStats.tsx  # Statistics cards
        ├── RecentActivity.tsx  # Activity feed
        ├── QuickActions.tsx    # Quick action buttons
        ├── UserManagement.tsx  # User management table
        ├── BlogList.tsx        # Blog listing and management
        ├── BlogFilters.tsx     # Blog search and filters
        ├── BlogEditor.tsx      # Blog creation/editing
        ├── FAQList.tsx         # FAQ listing and management
        ├── FAQFilters.tsx      # FAQ search and filters
        ├── FAQEditor.tsx       # FAQ creation/editing
        ├── ServiceMetaList.tsx # Service meta listing and management
        ├── ServiceMetaFilters.tsx # Service meta search and filters
        ├── ServiceMetaEditor.tsx # Service meta creation/editing
        ├── MediaUpload.tsx     # Media upload with drag & drop
        ├── MediaFilters.tsx    # Media search and filters
        ├── MediaGallery.tsx    # Media gallery with grid/list views
        └── index.ts            # Component exports
```

## Features Implemented

### ✅ Authentication & User Management (2.1)
- Login form with email/password
- User role management (Admin, Editor, Author)
- User status tracking (Active/Inactive)
- Search and filter functionality
- User CRUD operations UI

### ✅ Dashboard (2.2)
- Quick statistics overview
- Recent activity log
- Quick action shortcuts
- Search functionality (placeholder)
- Responsive design for desktop & tablet

### ✅ Blog Management (2.3)
- **Blog Listing**: Table view with featured images, status, author, tags, and views
- **Advanced Filtering**: Search by title/content, filter by status, author, and date range
- **Bulk Actions**: Select multiple blogs for publish/unpublish/delete operations
- **Blog Editor**: Comprehensive creation and editing interface
- **Content Management**: Rich text editor with basic formatting toolbar
- **Media Management**: Featured image upload with preview and removal
- **Publishing Workflow**: Draft, Preview, Published, and Scheduled statuses
- **SEO Optimization**: Meta titles/descriptions, focus keywords, canonical URLs
- **Social Media**: Open Graph and Twitter Card customization
- **Schema Markup**: Auto-generated JSON-LD with manual editing options
- **Tag Management**: Dynamic tag addition and removal
- **Author Assignment**: Dropdown selection from user list
- **Slug Generation**: Auto-generated from title with manual override

### ✅ FAQ Management (2.4)
- **FAQ Listing**: Table view with questions, answers, categories, mapping, and status
- **Advanced Filtering**: Search by question/answer, filter by category, status, mapping, and date range
- **Bulk Actions**: Select multiple FAQs for activate/deactivate/delete operations
- **FAQ Editor**: Comprehensive creation and editing interface
- **Content Management**: Rich text editor for questions and answers with formatting toolbar
- **Category Management**: Predefined categories with ability to add new ones
- **Category Mapping**: Link FAQs to specific blog posts or service pages
- **Status Management**: Active, Inactive, and Draft statuses
- **Schema Markup**: Toggle to enable/disable FAQPage schema with auto-generation
- **Preview Functionality**: Live preview of FAQ content
- **SEO Information**: Character counts and SEO benefits display
- **Content Organization**: Improved navigation and content relationships

### ✅ Service Page Meta Management (2.5)
- **Service Meta Listing**: Table view with service names, meta information, social media status, and SEO scores
- **Advanced Filtering**: Search by service name/meta content, filter by status, SEO score, service type, and date range
- **Bulk Actions**: Select multiple services for publish/draft/delete operations
- **Service Meta Editor**: Comprehensive creation and editing interface
- **Basic Information**: Service name and URL slug with auto-generation
- **SEO Meta Information**: Meta title (60 char limit), meta description (160 char limit), and canonical URL
- **Social Media Meta**: Open Graph tags (Title, Description, Image) and Twitter Card settings
- **Quick Setup**: Copy SEO meta information to social media fields for consistency
- **Preview Functionality**: Google search preview and social media preview
- **Quick Actions**: Generate URL slug, canonical URL, and copy to social media
- **Status Management**: Draft and Published statuses
- **SEO Analysis**: Character counting and validation for optimal search engine performance

### ✅ Media Library (2.6)
- **Media Upload**: Drag and drop file upload with support for images, videos, and documents
- **Upload Progress**: Real-time progress tracking with visual indicators
- **File Management**: Support for JPG, PNG, GIF, SVG images and MP4, MOV, AVI videos
- **Media Gallery**: Grid and list view modes with responsive design
- **Alt Text Management**: Edit alt text for accessibility and SEO with modal interface
- **Advanced Filtering**: Search by filename, tags, and description with media type and date range filters
- **Tag System**: Organized tagging system for easy categorization and search
- **Usage Tracking**: Monitor how often media files are used across the site
- **Bulk Operations**: Select multiple media items for bulk delete and download operations
- **Quick Actions**: View, copy URL, and edit alt text directly from gallery
- **File Information**: Display file size, dimensions, upload date, and usage statistics
- **Responsive Design**: Optimized for both desktop and tablet viewing
- **Accessibility**: Alt text editing and screen reader friendly interface

## Design System

- **Colors**: Uses Tailwind CSS with primary color scheme
- **Icons**: Lucide React icons for consistency
- **Layout**: Fixed sidebar with responsive main content
- **Components**: Reusable UI components from the main design system

## Next Steps

The following modules still need UI implementation:
- SEO Enhancements (2.7)
- Audit Logs (2.8)
- Backup & Restore (2.9)
- Notifications (2.10)

## Usage

1. Navigate to `/admin` for the main dashboard
2. Use `/admin/login` for authentication
3. Access user management at `/admin/users`
4. Manage blogs at `/admin/blog`
5. Create new blogs at `/admin/blog/new`
6. Edit existing blogs at `/admin/blog/[id]/edit`
7. Manage FAQs at `/admin/faqs`
8. Create new FAQs at `/admin/faqs/new`
9. Edit existing FAQs at `/admin/faqs/[id]/edit`
10. Manage service page meta at `/admin/service-meta`
11. Create new service page meta at `/admin/service-meta/new`
12. Edit existing service page meta at `/admin/service-meta/[id]/edit`
13. Access media library at `/admin/media`
14. All other modules are accessible via the sidebar navigation

## Notes

- All components are currently UI-only (no functionality)
- Authentication logic needs to be implemented
- Data is currently mocked/static
- Responsive design follows the project's design system
- Blog editor includes all fields specified in the requirements document
- FAQ editor includes all fields specified in the requirements document
- Service meta editor includes all fields specified in the requirements document
- Media library includes all features specified in the requirements document
