import { create } from 'zustand';
import type { Conversation, Message, UserRole } from '@/types';
import { mockConversations, mockMessages } from '@/data/messages';

interface MessageState {
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  currentConversationId: string | null;
  setCurrentConversation: (id: string | null) => void;
  sendMessage: (conversationId: string, content: string, senderName: string, senderRole: UserRole) => void;
  markAsRead: (conversationId: string) => void;
  getCurrentMessages: () => Message[];
}

export const useMessageStore = create<MessageState>((set, get) => ({
  conversations: mockConversations,
  messages: mockMessages,
  currentConversationId: null,

  setCurrentConversation: (id) => {
    set({ currentConversationId: id });
    if (id) {
      get().markAsRead(id);
    }
  },

  sendMessage: (conversationId, content, senderName, senderRole) => {
    const newMessage: Message = {
      id: `m${Date.now()}`,
      conversationId,
      senderId: 'current',
      senderName,
      senderRole,
      content,
      type: 'text',
      timestamp: new Date().toLocaleString('zh-CN'),
    };

    set((state) => ({
      messages: {
        ...state.messages,
        [conversationId]: [...(state.messages[conversationId] || []), newMessage],
      },
      conversations: state.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              lastMessage: content,
              lastMessageTime: new Date().toLocaleString('zh-CN'),
            }
          : c
      ),
    }));
  },

  markAsRead: (conversationId) => {
    set((state) => ({
      conversations: state.conversations.map((c) =>
        c.id === conversationId ? { ...c, unreadCount: 0 } : c
      ),
    }));
  },

  getCurrentMessages: () => {
    const { currentConversationId, messages } = get();
    if (!currentConversationId) return [];
    return messages[currentConversationId] || [];
  },
}));
