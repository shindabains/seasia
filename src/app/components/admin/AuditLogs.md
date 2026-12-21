# Audit Logs Component

## Overview
The Audit Logs component provides comprehensive tracking and monitoring of all user actions and system changes within the admin panel. It maintains a detailed audit trail for compliance, security, and operational purposes.

## Features

### 1. Comprehensive Action Tracking
- **User Actions**: CREATE, EDIT, DELETE, LOGIN, LOGOUT, EXPORT, IMPORT, VIEW, DOWNLOAD, UPLOAD
- **Resource Types**: BLOG, FAQ, USER, MEDIA, SERVICE, SEO, SYSTEM, PAGE, FILE
- **Status Tracking**: SUCCESS, FAILURE, PENDING
- **Real-time Logging**: Automatic logging of all admin activities

### 2. Detailed Information Capture
- **User Details**: User ID, name, email address
- **Resource Information**: Resource type, ID, name, and description
- **Technical Details**: IP address, user agent, timestamp
- **Metadata**: Additional context-specific information
- **Action Details**: Human-readable descriptions of actions performed

### 3. Search and Filtering
- **Text Search**: Search across user names, resource names, actions, and details
- **Action Filtering**: Filter by specific action types
- **Resource Type Filtering**: Filter by content types
- **Status Filtering**: Filter by success/failure status
- **User Filtering**: Filter by specific users
- **Date Range Filtering**: Filter by time periods

### 4. Data Export
- **CSV Export**: Download audit logs in CSV format
- **Filtered Export**: Export only filtered results
- **Timestamp Naming**: Automatic file naming with current date

## Technical Implementation

### API Endpoints
- `GET /api/admin/audit-logs` - Retrieve audit logs with filtering and pagination
- `POST /api/admin/audit-logs` - Create new audit log entries

### Audit Utility Functions
Located in `src/lib/audit.ts`, provides helper functions for common audit actions:

```typescript
import { auditHelpers } from '@/lib/audit';

// Log content creation
await auditHelpers.logCreate(
  userId, userName, userEmail, 'BLOG', 
  resourceId, resourceName, details, metadata
);

// Log content editing
await auditHelpers.logEdit(
  userId, userName, userEmail, 'FAQ',
  resourceId, resourceName, details, metadata
);

// Log user login
await auditHelpers.logLogin(userId, userName, userEmail, details);
```

### Data Structure
```typescript
interface AuditLog {
  id: string;
  timestamp: Date;
  userId: string;
  userName: string;
  userEmail: string;
  action: 'CREATE' | 'EDIT' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'EXPORT' | 'IMPORT';
  resourceType: 'BLOG' | 'FAQ' | 'USER' | 'MEDIA' | 'SERVICE' | 'SEO' | 'SYSTEM';
  resourceId: string;
  resourceName: string;
  details: string;
  ipAddress: string;
  userAgent: string;
  status: 'SUCCESS' | 'FAILURE' | 'PENDING';
  metadata?: Record<string, any>;
}
```

## Usage Examples

### 1. Logging Blog Post Creation
```typescript
// In your blog creation component
const handleCreateBlog = async (blogData) => {
  try {
    const response = await createBlog(blogData);
    
    // Log the action
    await auditHelpers.logCreate(
      currentUser.id,
      currentUser.name,
      currentUser.email,
      'BLOG',
      response.id,
      blogData.title,
      `Created new blog post: "${blogData.title}"`,
      {
        category: blogData.category,
        tags: blogData.tags,
        wordCount: blogData.content.length
      }
    );
    
    // Show success message
    showSuccess('Blog post created successfully');
  } catch (error) {
    // Log failure
    await createAuditLog({
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      action: 'CREATE',
      resourceType: 'BLOG',
      resourceId: 'unknown',
      resourceName: blogData.title,
      details: `Failed to create blog post: ${error.message}`,
      status: 'FAILURE',
      metadata: { error: error.message }
    });
    
    showError('Failed to create blog post');
  }
};
```

### 2. Logging User Login
```typescript
// In your login component
const handleLogin = async (credentials) => {
  try {
    const user = await loginUser(credentials);
    
    // Log successful login
    await auditHelpers.logLogin(
      user.id,
      user.name,
      user.email,
      'User logged in successfully',
      {
        loginMethod: 'password',
        sessionId: session.id,
        userAgent: navigator.userAgent
      }
    );
    
    // Redirect to dashboard
    router.push('/admin');
  } catch (error) {
    // Log failed login attempt
    await createAuditLog({
      userId: 'unknown',
      userName: credentials.email,
      userEmail: credentials.email,
      action: 'LOGIN',
      resourceType: 'SYSTEM',
      resourceId: 'auth',
      resourceName: 'Admin Panel',
      details: `Failed login attempt: ${error.message}`,
      status: 'FAILURE',
      metadata: { 
        error: error.message,
        ipAddress: await getClientIP()
      }
    });
    
    showError('Login failed');
  }
};
```

## Integration Points

### 1. Content Management
- Blog post creation, editing, and deletion
- FAQ management operations
- Media file uploads and deletions
- Service page updates

### 2. User Management
- User creation, editing, and deletion
- Role and permission changes
- Login and logout events

### 3. System Operations
- Data exports and imports
- SEO analysis and updates
- Configuration changes

## Security and Compliance

### 1. Data Retention
- Audit logs are maintained for compliance purposes
- Configurable retention policies
- Secure storage and access controls

### 2. Privacy Protection
- Sensitive data is masked in logs
- User consent for logging personal information
- GDPR compliance considerations

### 3. Access Control
- Only authorized users can view audit logs
- Role-based access to different log sections
- Audit trail for audit log access itself

## Best Practices

### 1. Consistent Logging
- Log all administrative actions
- Use descriptive action details
- Include relevant metadata

### 2. Error Handling
- Log both successful and failed actions
- Include error details for debugging
- Maintain audit trail even when operations fail

### 3. Performance Considerations
- Asynchronous logging for non-critical operations
- Batch logging for high-volume operations
- Efficient filtering and search capabilities

## Future Enhancements

### 1. Advanced Analytics
- User behavior analysis
- Action pattern recognition
- Security threat detection

### 2. Real-time Monitoring
- Live dashboard updates
- Alert notifications for suspicious activities
- Performance metrics

### 3. Integration Features
- Third-party logging services
- Compliance reporting tools
- Automated audit report generation

## Troubleshooting

### 1. Common Issues
- **Missing Logs**: Check API endpoint availability
- **Performance Issues**: Implement pagination and filtering
- **Data Accuracy**: Verify user context and metadata

### 2. Debugging
- Check browser console for API errors
- Verify audit log creation in database
- Test with sample data

### 3. Maintenance
- Regular log cleanup and archiving
- Performance monitoring and optimization
- Security review and updates
