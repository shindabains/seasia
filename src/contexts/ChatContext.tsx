"use client"
import React, { createContext, useCallback, useContext, useEffect, useState, useRef } from 'react';
import { useSession } from 'next-auth/react';

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderEmail: string;
  content: string;
  messageType: 'text' | 'system' | 'task_notification' | 'bot';
  isRead: boolean;
  readAt?: Date | string;
  relatedTaskId?: string;
  relatedNotificationId?: string;
  metadata?: {
    taskTitle?: string;
    taskStatus?: string;
    taskType?: string;
    notificationType?: string;
    [key: string]: unknown;
  };
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface ChatConversation {
  id: string;
  participants: string[];
  participantNames: { [userId: string]: string };
  participantEmails: { [userId: string]: string };
  lastMessage?: string;
  lastMessageAt?: Date | string;
  lastMessageSenderId?: string;
  unreadCount: number;
  isGroup: boolean;
  groupName?: string;
  otherParticipant?: {
    id: string;
    name: string;
    email: string;
  } | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}

interface ChatContextType {
  conversations: ChatConversation[];
  currentConversation: ChatConversation | null;
  messages: ChatMessage[];
  loading: boolean;
  sending: boolean;
  fetchConversations: () => Promise<void>;
  selectConversation: (conversationId: string) => Promise<void>;
  clearConversation: () => void;
  sendMessage: (content: string, conversationId?: string) => Promise<void>;
  createConversation: (participantIds: string[], groupName?: string) => Promise<ChatConversation | null>;
  markAsRead: (messageId: string) => Promise<void>;
  totalUnreadCount: number;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const POLL_INTERVAL = 10000; // Poll every 10 seconds for new messages

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<ChatConversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastMessageTimeRef = useRef<Date | null>(null);
  const lastMessageIdsRef = useRef<Set<string>>(new Set());

  const fetchConversations = useCallback(async () => {
    if (!session?.user?.id) return;

    try {
      const response = await fetch('/api/admin/chat/conversations', {
        credentials: 'include'
      });

      if (!response.ok) {
        if (response.status === 401) {
          console.error('Unauthorized: Please log in again');
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success && Array.isArray(data.conversations)) {
        setConversations(data.conversations);
      }
    } catch (error) {
      console.error('Error fetching conversations:', error);
    }
  }, [session]);

  const fetchMessages = useCallback(async (conversationId: string) => {
    if (!conversationId) return;

    setLoading(true);
    try {
      const response = await fetch(
        `/api/admin/chat/messages?conversationId=${conversationId}&limit=50`,
        { credentials: 'include' }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success && Array.isArray(data.messages)) {
        setMessages(data.messages);
        // Track the latest message time and IDs for polling
        if (data.messages.length > 0) {
          const latest = data.messages[data.messages.length - 1];
          lastMessageTimeRef.current = new Date(latest.createdAt);
          // Store all message IDs to detect actual changes
          lastMessageIdsRef.current = new Set(data.messages.map((msg: ChatMessage) => msg.id));
        } else {
          lastMessageTimeRef.current = null;
          lastMessageIdsRef.current = new Set();
        }
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const selectConversation = useCallback(async (conversationId: string) => {
    const conversation = conversations.find(c => c.id === conversationId);
    if (conversation) {
      setCurrentConversation(conversation);
      setMessages([]); // Clear messages immediately when switching
      // Reset refs when switching conversations
      lastMessageTimeRef.current = null;
      lastMessageIdsRef.current = new Set();
      await fetchMessages(conversationId);
    }
  }, [conversations, fetchMessages]);

  const sendMessage = useCallback(async (content: string, conversationId?: string) => {
    if (!content.trim() || !session?.user?.id) return;

    const targetConversationId = conversationId || currentConversation?.id;
    if (!targetConversationId) {
      console.error('No conversation selected');
      return;
    }

    setSending(true);
    try {
      const response = await fetch('/api/admin/chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          conversationId: targetConversationId,
          content: content.trim(),
          messageType: 'text'
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success && data.message) {
        // Add message to local state
        setMessages(prev => [...prev, data.message]);
        // Refresh conversations to update last message
        await fetchConversations();
        // Update current conversation
        if (currentConversation?.id === targetConversationId) {
          setCurrentConversation(prev => prev ? {
            ...prev,
            lastMessage: content.substring(0, 100),
            lastMessageAt: new Date().toISOString(),
            lastMessageSenderId: session.user.id
          } : null);
        }
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  }, [session, currentConversation, fetchConversations]);

  const clearConversation = useCallback(() => {
    setCurrentConversation(null);
    setMessages([]);
  }, []);

  const createConversation = useCallback(async (
    participantIds: string[],
    groupName?: string
  ): Promise<ChatConversation | null> => {
    if (!session?.user?.id) return null;

    try {
      const response = await fetch('/api/admin/chat/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          participantIds,
          groupName
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success && data.conversation) {
        // Refresh conversations
        await fetchConversations();
        return data.conversation;
      }
      return null;
    } catch (error) {
      console.error('Error creating conversation:', error);
      return null;
    }
  }, [session, fetchConversations]);

  const markAsRead = useCallback(async (messageId: string) => {
    // Optimistic update
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId ? { ...msg, isRead: true } : msg
      )
    );
  }, []);

  // Poll for new messages
  useEffect(() => {
    if (!session?.user?.id || !currentConversation) {
      // Reset refs when conversation is cleared
      lastMessageTimeRef.current = null;
      lastMessageIdsRef.current = new Set();
      return;
    }

    const pollForNewMessages = async () => {
      try {
        const response = await fetch(
          `/api/admin/chat/messages?conversationId=${currentConversation.id}&limit=50`,
          { credentials: 'include' }
        );

        if (response.ok) {
          const data = await response.json();
          if (data.success && Array.isArray(data.messages)) {
            // Check if messages have actually changed by comparing IDs
            const currentMessageIds = new Set<string>(data.messages.map((msg: ChatMessage) => msg.id as string));
            const hasNewMessages = data.messages.length !== lastMessageIdsRef.current.size ||
              ![...currentMessageIds].every((id: string) => lastMessageIdsRef.current.has(id));

            if (hasNewMessages) {
              // Check for new post-related task notifications
              const newMessages = data.messages.filter((msg: ChatMessage) => 
                !lastMessageIdsRef.current.has(msg.id)
              );
              
              // Dispatch event for post-related notifications
              // Check both task_notification and system messages with post metadata
              newMessages.forEach((msg: ChatMessage) => {
                const hasPostMetadata = msg.metadata?.postId || msg.metadata?.postType || msg.relatedTaskId;
                const isPostRelated = (msg.messageType === 'task_notification' || msg.messageType === 'system') && hasPostMetadata;
                
                if (isPostRelated) {
                  // Dispatch custom event for post-related notification
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('postNotificationReceived', {
                      detail: {
                        messageId: msg.id,
                        postId: msg.metadata?.postId || msg.relatedTaskId,
                        postType: msg.metadata?.postType || msg.metadata?.taskType,
                        taskStatus: msg.metadata?.taskStatus,
                        notificationType: msg.metadata?.notificationType,
                        actionType: msg.metadata?.actionType
                      }
                    }));
                  }
                }
              });

              setMessages(data.messages);
              // Update tracking refs
              if (data.messages.length > 0) {
                const latest = data.messages[data.messages.length - 1];
                lastMessageTimeRef.current = new Date(latest.createdAt);
                lastMessageIdsRef.current = currentMessageIds as Set<string>;
              } else {
                lastMessageTimeRef.current = null;
                lastMessageIdsRef.current = new Set();
              }
              // Refresh conversations to update unread counts
              fetchConversations();
            }
          }
        }
      } catch (error) {
        console.error('Error polling for messages:', error);
      }
    };

    // Initialize refs on first load
    const initializeMessages = async () => {
      setLoading(true);
      await fetchMessages(currentConversation.id);
    };
    initializeMessages();

    // Poll immediately, then set interval
    pollIntervalRef.current = setInterval(pollForNewMessages, POLL_INTERVAL);

    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    };
  }, [session, currentConversation, fetchMessages, fetchConversations]);

  // Poll for conversation updates (new messages in other conversations)
  // Also check for post-related messages in conversations with unread messages
  const processedMessageIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!session?.user?.id) return;

    const pollForConversations = async () => {
      try {
        // Fetch latest conversations
        const response = await fetch('/api/admin/chat/conversations', {
          credentials: 'include'
        });

        if (!response.ok) {
          if (response.status === 401) {
            console.error('Unauthorized: Please log in again');
            return;
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (data.success && Array.isArray(data.conversations)) {
          const updatedConversations = data.conversations;
          setConversations(updatedConversations);
          
          // Check for new conversations or updated conversations with unread messages
          const conversationsWithUnread = updatedConversations.filter((conv: ChatConversation) => conv.unreadCount > 0);
          
          // For each conversation with unread messages, check the latest message
          for (const conv of conversationsWithUnread) {
            try {
              const msgResponse = await fetch(
                `/api/admin/chat/messages?conversationId=${conv.id}&limit=1`,
                { credentials: 'include' }
              );
              
              if (msgResponse.ok) {
                const msgData = await msgResponse.json();
                if (msgData.success && Array.isArray(msgData.messages) && msgData.messages.length > 0) {
                  const latestMessage = msgData.messages[0];
                  const messageId = latestMessage.id;
                  
                  // Only process if we haven't seen this message before
                  if (!processedMessageIdsRef.current.has(messageId)) {
                    processedMessageIdsRef.current.add(messageId);
                    
                    // Check if it's a post-related message (task_notification or system with post metadata)
                    const hasPostMetadata = latestMessage.metadata?.postId || latestMessage.metadata?.postType || latestMessage.relatedTaskId;
                    const isPostRelated = (latestMessage.messageType === 'task_notification' || latestMessage.messageType === 'system') && hasPostMetadata;
                    
                    if (isPostRelated) {
                      // Dispatch custom event for post-related notification
                      if (typeof window !== 'undefined') {
                        window.dispatchEvent(new CustomEvent('postNotificationReceived', {
                          detail: {
                            messageId: latestMessage.id,
                            postId: latestMessage.metadata?.postId || latestMessage.relatedTaskId,
                            postType: latestMessage.metadata?.postType || latestMessage.metadata?.taskType,
                            taskStatus: latestMessage.metadata?.taskStatus,
                            notificationType: latestMessage.metadata?.notificationType,
                            actionType: latestMessage.metadata?.actionType
                          }
                        }));
                      }
                    }
                  }
                }
              }
            } catch (err) {
              // Silently ignore errors for individual conversation checks
              console.warn('Error checking conversation messages:', err);
            }
          }
        }
      } catch (error) {
        console.error('Error polling conversations:', error);
      }
    };

    // Poll every 30 seconds for conversation updates (reduced frequency)
    const interval = setInterval(pollForConversations, 30000);

    return () => clearInterval(interval);
  }, [session]);

  // Fetch conversations on mount
  useEffect(() => {
    if (session?.user?.id) {
      fetchConversations();
    }
  }, [session, fetchConversations]);

  const totalUnreadCount = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);

  return (
    <ChatContext.Provider
      value={{
        conversations,
        currentConversation,
        messages,
        loading,
        sending,
        fetchConversations,
        selectConversation,
      clearConversation,
        sendMessage,
        createConversation,
        markAsRead,
        totalUnreadCount
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}

