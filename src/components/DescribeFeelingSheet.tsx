import { useState, useEffect, useRef } from 'react';
import { X, Send, RotateCcw } from 'lucide-react';
import { AI_NAME, SHEET_TITLE, PRIVACY_NOTE } from '../config/ai.js';
import { sendMessageToAlya, type ChatMessage } from '../services/alyaChat';

interface DescribeFeelingSheetProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
}

function getInitialGreeting(userName?: string): string {
  const hour = new Date().getHours();
  const namePart = userName ? `, ${userName}` : '';

  if (hour >= 5 && hour < 12) {
    return `Good morning${namePart}. I'm ${AI_NAME} — what's on your mind as the day gets started?`;
  }
  if (hour >= 12 && hour < 17) {
    return `Hey${namePart}. I'm ${AI_NAME} — how's your afternoon going so far?`;
  }
  if (hour >= 17 && hour < 21) {
    return `Good evening${namePart}. I'm ${AI_NAME} — want to talk through your day or anything else on your mind?`;
  }
  return `Hey${namePart}, still awake? I'm ${AI_NAME} — feel free to share whatever's on your mind.`;
}

function createGreetingMessage(userName?: string): ChatMessage {
  return {
    id: `alya-greeting-${Date.now()}`,
    role: 'model',
    text: getInitialGreeting(userName),
  };
}

export function DescribeFeelingSheet({
  isOpen,
  onClose,
  userName,
}: DescribeFeelingSheetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createGreetingMessage(userName),
  ]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [keyboardOffset, setKeyboardOffset] = useState(0);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const requestIdRef = useRef(0);
  const wasOpenRef = useRef(false);

  // Start a fresh conversation when opening a new session
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      requestIdRef.current += 1;
      setMessages([createGreetingMessage(userName)]);
      setText('');
      setError(null);
      setLoading(false);
      const t = setTimeout(() => {
        textareaRef.current?.focus();
      }, 120);
      wasOpenRef.current = true;
      return () => clearTimeout(t);
    }
    if (!isOpen) {
      wasOpenRef.current = false;
    }
  }, [isOpen, userName]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        requestIdRef.current += 1;
        setLoading(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Move sheet above mobile keyboard using visualViewport
  useEffect(() => {
    if (!isOpen) {
      setKeyboardOffset(0);
      return;
    }

    const vv = window.visualViewport;
    if (!vv) return;

    const updateOffset = () => {
      const offset = Math.max(0, window.innerHeight - (vv.height + vv.offsetTop));
      setKeyboardOffset(offset);
    };

    updateOffset();
    vv.addEventListener('resize', updateOffset);
    vv.addEventListener('scroll', updateOffset);
    return () => {
      vv.removeEventListener('resize', updateOffset);
      vv.removeEventListener('scroll', updateOffset);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  function handleClose() {
    requestIdRef.current += 1;
    setLoading(false);
    onClose();
  }

  function handleNewSession() {
    requestIdRef.current += 1;
    setLoading(false);
    setError(null);
    setText('');
    setMessages([createGreetingMessage(userName)]);
    textareaRef.current?.focus();
  }

  async function sendCurrentMessage() {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const reqId = ++requestIdRef.current;
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    // Exclude the synthetic initial greeting when building prior turns
    const historyForApi = messages
      .filter((m) => !m.id.startsWith('alya-greeting-'))
      .map(({ role, text: msgText }) => ({ role, text: msgText }));

    setMessages((prev) => [...prev, userMessage]);
    setText('');
    setError(null);
    setLoading(true);

    try {
      const reply = await sendMessageToAlya({
        message: trimmed,
        history: historyForApi,
        userName,
      });

      if (requestIdRef.current !== reqId) return;

      setMessages((prev) => [
        ...prev,
        {
          id: `alya-${Date.now()}`,
          role: 'model',
          text: reply,
        },
      ]);
    } catch (err) {
      if (requestIdRef.current !== reqId) return;
      const errMsg =
        err instanceof Error
          ? err.message
          : `Couldn't reach ${AI_NAME} just now. Please try again.`;
      setError(errMsg);
    } finally {
      if (requestIdRef.current === reqId) {
        setLoading(false);
      }
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void sendCurrentMessage();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendCurrentMessage();
    }
  }

  const isDisabled = !text.trim() || loading;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center"
      style={{ paddingBottom: `${keyboardOffset}px` }}
    >
      {/* Dimmed backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-sm animate-fade-in"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Chat sheet panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="describe-feeling-title"
        className="relative z-10 w-full max-w-lg max-h-[88dvh] flex flex-col
                   card rounded-t-3xl rounded-b-none sm:rounded-2xl sm:mx-4
                   p-5 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))]
                   shadow-2xl animate-slide-up"
        style={{
          backgroundColor: 'var(--theme-card-bg)',
          borderColor: 'var(--theme-card-border)',
          boxShadow: 'var(--theme-card-shadow)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3 flex-shrink-0">
          <h2
            id="describe-feeling-title"
            className="font-serif text-lg font-medium transition-colors duration-300"
            style={{ color: 'var(--theme-author-text)' }}
          >
            {SHEET_TITLE}
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleNewSession}
              aria-label="Start a new conversation"
              title="New conversation"
              className="p-1.5 rounded-full hover:bg-black/10 transition-colors cursor-pointer
                         focus:outline-none focus:ring-2 focus:ring-[color:var(--theme-insight-border)]"
              style={{ color: 'var(--theme-meta-text)' }}
            >
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="p-1.5 rounded-full hover:bg-black/10 transition-colors cursor-pointer
                         focus:outline-none focus:ring-2 focus:ring-[color:var(--theme-insight-border)]"
              style={{ color: 'var(--theme-meta-text)' }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Conversation history */}
        <div
          className="flex-1 min-h-[160px] overflow-y-auto pr-1 space-y-3 mb-3 scrollbar-hide"
          aria-live="polite"
        >
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap font-light ${
                    isUser ? 'rounded-br-sm' : 'rounded-bl-sm border'
                  }`}
                  style={
                    isUser
                      ? {
                          backgroundColor: 'var(--theme-btn-primary-bg)',
                          color: 'var(--theme-btn-primary-text)',
                        }
                      : {
                          backgroundColor: 'var(--theme-input-bg)',
                          borderColor: 'var(--theme-card-border)',
                          color: 'var(--theme-quote-text)',
                        }
                  }
                >
                  {msg.text}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start" role="status" aria-label={`${AI_NAME} is typing`}>
              <div
                className="rounded-2xl rounded-bl-sm border px-3.5 py-2.5 text-xs font-light animate-pulse"
                style={{
                  backgroundColor: 'var(--theme-input-bg)',
                  borderColor: 'var(--theme-card-border)',
                  color: 'var(--theme-meta-text)',
                }}
              >
                {AI_NAME} is thinking…
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Calm error state */}
        {error && (
          <p
            role="alert"
            className="text-xs leading-relaxed mb-2.5 font-light flex-shrink-0"
            style={{ color: 'var(--theme-quote-text)' }}
          >
            {error}
          </p>
        )}

        {/* Composer */}
        <form onSubmit={handleSubmit} noValidate className="flex-shrink-0">
          <label htmlFor="describe-feeling-input" className="sr-only">
            Message {AI_NAME}
          </label>
          <div className="flex items-end gap-2">
            <textarea
              id="describe-feeling-input"
              ref={textareaRef}
              rows={2}
              maxLength={2000}
              value={text}
              onChange={(e) => {
                setText(e.target.value.slice(0, 2000));
                if (error) setError(null);
              }}
              onKeyDown={handleKeyDown}
              readOnly={loading}
              placeholder={`Message ${AI_NAME}…`}
              className={`flex-1 resize-none rounded-xl p-3 text-sm leading-relaxed border
                         focus:outline-none focus:ring-2 focus:ring-[color:var(--theme-insight-border)]
                         transition-all duration-300 font-light placeholder:opacity-60 ${
                           loading ? 'animate-pulse opacity-80' : ''
                         }`}
              style={{
                backgroundColor: 'var(--theme-input-bg)',
                borderColor: 'var(--theme-input-border)',
                color: 'var(--theme-input-text)',
              }}
            />

            <button
              id="find-my-mood-btn"
              type="submit"
              disabled={isDisabled}
              aria-busy={loading}
              aria-label={loading ? `${AI_NAME} is responding` : 'Send message'}
              className="btn-primary px-4 py-3 rounded-xl flex items-center justify-center gap-1.5 text-sm
                         cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed
                         focus:outline-none focus:ring-2 focus:ring-[color:var(--theme-insight-border)]"
              style={{
                backgroundColor: 'var(--theme-btn-primary-bg)',
                color: 'var(--theme-btn-primary-text)',
              }}
            >
              <Send size={15} aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">
                {loading ? 'Sending…' : 'Send'}
              </span>
            </button>
          </div>

          <p
            className="text-[11px] leading-relaxed text-center mt-2.5 font-light"
            style={{ color: 'var(--theme-meta-text)' }}
          >
            {PRIVACY_NOTE}
          </p>
        </form>
      </div>
    </div>
  );
}
