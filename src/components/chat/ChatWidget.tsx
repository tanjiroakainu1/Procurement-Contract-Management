import { useState, useRef, useEffect } from 'react';
import { useChat, getGreeting } from '../../context/ChatContext';
import { getQuickQuestions, getSurfaceLabel } from '../../data/chatQuickQuestions';
import { developer } from '../../data/developer';
import { formatChatContent, formatTime } from '../../utils/chatFormat';

const sourceLabels: Record<string, { label: string; color: string }> = {
  knowledge: { label: 'PCMS Knowledge', color: 'bg-emerald-100 text-emerald-700' },
  'live-data': { label: 'Live Data', color: 'bg-cyan-100 text-cyan-700' },
  wikipedia: { label: 'Wikipedia', color: 'bg-sky-100 text-sky-700' },
  general: { label: 'World Knowledge', color: 'bg-teal-100 text-teal-700' },
  system: { label: 'Emerald AI', color: 'bg-primary-100 text-primary-700' },
};

export default function ChatWidget() {
  const { isOpen, isLoading, messages, chatContext, toggleChat, closeChat, sendMessage, clearHistory } = useChat();
  const [input, setInput] = useState('');
  const [showQuick, setShowQuick] = useState(true);
  const [welcomed, setWelcomed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const quickQuestions = getQuickQuestions(chatContext.surface);
  const surfaceLabel = getSurfaceLabel(chatContext.surface);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      if (!welcomed && messages.length === 0) {
        setWelcomed(true);
      }
    }
  }, [isOpen, welcomed, messages.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handleQuickQuestion = (prompt: string) => {
    sendMessage(prompt);
    setShowQuick(false);
  };

  const categories = [...new Set(quickQuestions.map((q) => q.category).filter(Boolean))];

  return (
    <>
      {/* Floating trigger */}
      <button
        type="button"
        onClick={toggleChat}
        className={`chat-fab group ${isOpen ? 'chat-fab-open' : ''}`}
        aria-label="Open Emerald AI chat"
      >
        <span className="chat-fab-ring" />
        <span className="chat-fab-ring chat-fab-ring-delay" />
        <span className="chat-fab-icon">
          {isOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          )}
        </span>
        {!isOpen && <span className="chat-fab-badge">AI</span>}
      </button>

      {/* Chat panel */}
      {isOpen && (
        <div className="chat-panel" role="dialog" aria-label="Emerald AI Assistant">
          {/* Header */}
          <div className="chat-header">
            <div className="flex items-center gap-3">
              <div className="chat-avatar">
                <span className="text-lg">💎</span>
                <span className="chat-avatar-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Emerald AI</h3>
                <p className="flex items-center gap-1.5 text-xs text-emerald-200/80">
                  <span className="chat-status-dot" />
                  {surfaceLabel} · Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowQuick((s) => !s)}
                className="chat-header-btn"
                title="Toggle quick questions"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </button>
              <button type="button" onClick={clearHistory} className="chat-header-btn" title="Clear chat">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              <button type="button" onClick={closeChat} className="chat-header-btn" title="Close">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Quick questions */}
          {showQuick && (
            <div className="chat-quick-panel">
              <p className="mb-2 text-xs font-semibold text-slate-500">
                ⚡ Quick Questions — {surfaceLabel} ({quickQuestions.length})
              </p>
              <div className="chat-quick-scroll scrollbar-thin">
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <div key={cat} className="mb-3">
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-primary-600">{cat}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {quickQuestions
                          .filter((q) => q.category === cat)
                          .map((q) => (
                            <button
                              key={q.id}
                              type="button"
                              onClick={() => handleQuickQuestion(q.prompt)}
                              disabled={isLoading}
                              className="chat-quick-chip"
                            >
                              {q.label}
                            </button>
                          ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {quickQuestions.map((q) => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => handleQuickQuestion(q.prompt)}
                        disabled={isLoading}
                        className="chat-quick-chip"
                      >
                        {q.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="chat-messages scrollbar-thin">
            {messages.length === 0 && (
              <div className="chat-welcome">
                <div className="mb-3 text-3xl">💎</div>
                <div
                  className="text-sm leading-relaxed text-slate-600"
                  dangerouslySetInnerHTML={{ __html: formatChatContent(getGreeting(chatContext)) }}
                />
              </div>
            )}

            {messages.map((msg) => (
              <div key={msg.id} className={`chat-bubble-wrap ${msg.role === 'user' ? 'chat-bubble-user-wrap' : ''}`}>
                {msg.role === 'assistant' && (
                  <div className="chat-bubble-avatar">💎</div>
                )}
                <div className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
                  {msg.source && msg.role === 'assistant' && sourceLabels[msg.source] && (
                    <span className={`chat-source-badge ${sourceLabels[msg.source].color}`}>
                      {sourceLabels[msg.source].label}
                    </span>
                  )}
                  <div
                    className="chat-bubble-content"
                    dangerouslySetInnerHTML={{ __html: formatChatContent(msg.content) }}
                  />
                  <span className="chat-bubble-time">{formatTime(msg.timestamp)}</span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="chat-bubble-wrap">
                <div className="chat-bubble-avatar">💎</div>
                <div className="chat-bubble chat-bubble-ai">
                  <div className="chat-typing">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="chat-input-bar">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about PCMS or the world..."
              className="chat-input"
              disabled={isLoading}
              maxLength={500}
            />
            <button type="submit" disabled={isLoading || !input.trim()} className="chat-send-btn">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>

          <p className="chat-developer-credit" title={`${developer.role} · ${developer.edition}`}>
            <span className="chat-developer-initials">{developer.initials}</span>
            Crafted by <strong>{developer.name}</strong>
          </p>
        </div>
      )}
    </>
  );
}
