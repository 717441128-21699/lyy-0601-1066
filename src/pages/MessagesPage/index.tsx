import { useState, useRef, useEffect } from 'react';
import {
  Search,
  Send,
  Paperclip,
  FileText,
  Calendar,
  MessageSquare,
  User,
  X,
  Plus,
  File,
  Clock,
  Mic,
  Image,
} from 'lucide-react';
import { useMessageStore } from '@/store/messageStore';
import StatusBadge from '@/components/StatusBadge';
import type { UserRole } from '@/types';

export default function MessagesPage() {
  const { conversations, currentConversationId, setCurrentConversation, getCurrentMessages, sendMessage } =
    useMessageStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [meetingContent, setMeetingContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentMessages = getCurrentMessages();
  const currentConversation = conversations.find((c) => c.id === currentConversationId);

  const filteredConversations = conversations.filter(
    (c) =>
      searchTerm === '' ||
      c.demandTitle.includes(searchTerm) ||
      c.productName.includes(searchTerm)
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !currentConversationId) return;
    sendMessage(currentConversationId, newMessage, '我', 'demander');
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'demander':
        return 'bg-blue-500';
      case 'provider':
        return 'bg-emerald-500';
      case 'operator':
        return 'bg-amber-500';
      default:
        return 'bg-slate-500';
    }
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case 'demander':
        return '需求方';
      case 'provider':
        return '提供方';
      case 'operator':
        return '平台运营';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">沟通记录</h1>
          <p className="text-slate-500 mt-1">管理供需双方沟通，追踪合作进展</p>
        </div>
      </div>

      <div className="flex gap-6 bg-white rounded-xl border border-slate-200 overflow-hidden" style={{ height: 'calc(100vh - 220px)' }}>
        <div className="w-80 border-r border-slate-200 flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="搜索会话..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setCurrentConversation(conv.id)}
                className={`p-4 border-b border-slate-50 cursor-pointer transition-all ${
                  currentConversationId === conv.id
                    ? 'bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-l-cyan-500'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-slate-800 text-sm line-clamp-1">
                      {conv.demandTitle}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {conv.productName}
                    </p>
                  </div>
                  {conv.unreadCount > 0 && (
                    <span className="flex-shrink-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <StatusBadge status={conv.status} size="sm" />
                  <span className="text-xs text-slate-400">{conv.lastMessageTime.split(' ')[1]}</span>
                </div>
                <p className="text-xs text-slate-500 mt-2 line-clamp-1">{conv.lastMessage}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col min-w-0">
          {currentConversation ? (
            <>
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div>
                  <h3 className="font-semibold text-slate-800">{currentConversation.demandTitle}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">
                    对接产品：{currentConversation.productName}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={currentConversation.status} />
                  <button
                    onClick={() => setShowMeetingModal(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    记录会议纪要
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30">
                {currentMessages.map((msg) => {
                  const isMe = msg.senderRole === 'demander' && msg.senderId === 'current';

                  if (msg.type === 'meeting') {
                    return (
                      <div key={msg.id} className="flex justify-center">
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 max-w-md">
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-4 h-4 text-amber-600" />
                            <span className="text-sm font-medium text-amber-800">
                              {msg.meetingMinutes}
                            </span>
                          </div>
                          <pre className="text-xs text-amber-700 whitespace-pre-wrap font-sans leading-relaxed">
                            {msg.content}
                          </pre>
                          <p className="text-xs text-amber-500 mt-2 text-right">{msg.timestamp}</p>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}
                    >
                      <div
                        className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-medium ${getRoleColor(
                          msg.senderRole
                        )}`}
                      >
                        {msg.senderName.charAt(0)}
                      </div>
                      <div className={`max-w-md ${isMe ? 'text-right' : ''}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-slate-700">
                            {msg.senderName}
                          </span>
                          <span className="text-xs text-slate-400">
                            {getRoleLabel(msg.senderRole)}
                          </span>
                        </div>
                        <div
                          className={`inline-block px-4 py-2.5 rounded-2xl ${
                            isMe
                              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-tr-sm'
                              : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm'
                          }`}
                        >
                          {msg.type === 'file' && msg.files && (
                            <div className="space-y-2 mb-2">
                              {msg.files.map((file) => (
                                <div
                                  key={file.id}
                                  className={`flex items-center gap-3 p-2 rounded-lg ${
                                    isMe ? 'bg-white/20' : 'bg-slate-50'
                                  }`}
                                >
                                  <File
                                    className={`w-8 h-8 ${
                                      isMe ? 'text-white/80' : 'text-cyan-500'
                                    }`}
                                  />
                                  <div className="flex-1 min-w-0">
                                    <p
                                      className={`text-sm font-medium truncate ${
                                        isMe ? 'text-white' : 'text-slate-700'
                                      }`}
                                    >
                                      {file.name}
                                    </p>
                                    <p
                                      className={`text-xs ${
                                        isMe ? 'text-white/70' : 'text-slate-500'
                                      }`}
                                    >
                                      {file.size}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          {msg.type === 'text' && (
                            <p className="text-sm leading-relaxed">{msg.content}</p>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{msg.timestamp}</p>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-4 border-t border-slate-100 bg-white">
                <div className="flex items-end gap-3">
                  <div className="flex gap-1">
                    <button className="p-2 rounded-lg text-slate-400 hover:text-cyan-600 hover:bg-cyan-50 transition-colors">
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-cyan-600 hover:bg-cyan-50 transition-colors">
                      <Image className="w-5 h-5" />
                    </button>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-cyan-600 hover:bg-cyan-50 transition-colors">
                      <Mic className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex-1 relative">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={handleKeyPress}
                      placeholder="输入消息，按 Enter 发送..."
                      rows={2}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-none text-sm"
                    />
                  </div>
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className={`p-3 rounded-xl transition-all ${
                      newMessage.trim()
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/25'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-400">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">选择一个会话</p>
                <p className="text-sm mt-1">从左侧列表选择会话查看沟通记录</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showMeetingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-amber-500" />
                记录会议纪要
              </h2>
              <button
                onClick={() => setShowMeetingModal(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">会议主题</label>
                <input
                  type="text"
                  value={meetingContent ? meetingContent.split('\n')[0] : ''}
                  onChange={(e) => {
                    const lines = meetingContent.split('\n');
                    lines[0] = e.target.value;
                    setMeetingContent(lines.join('\n'));
                  }}
                  placeholder="请输入会议主题"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">会议内容</label>
                <textarea
                  rows={8}
                  value={meetingContent}
                  onChange={(e) => setMeetingContent(e.target.value)}
                  placeholder="请记录会议内容，包括参会方、主要议题、讨论结果、下一步行动等..."
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setShowMeetingModal(false)}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    if (meetingContent.trim() && currentConversationId) {
                      sendMessage(
                        currentConversationId,
                        meetingContent,
                        '我',
                        'demander'
                      );
                    }
                    setShowMeetingModal(false);
                    setMeetingContent('');
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-medium hover:from-amber-600 hover:to-orange-600 transition-all"
                >
                  保存纪要
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
