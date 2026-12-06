import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Marked } from 'marked';
import DOMPurify from 'dompurify';
import {
  ArrowDown,
  ArrowUpRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  X,
} from 'lucide-react';
import { ROUTE_SEO_META } from '../config/siteConfig';

interface GroundingSource {
  title: string;
  url: string;
}

interface NavigationLink {
  title: string;
  path: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isStreaming?: boolean;
  isFallback?: boolean;
  fallbackLabel?: string;
  navigationLinks?: NavigationLink[];
  sources?: GroundingSource[];
  isError?: boolean;
}

interface ChatApiResult {
  success?: boolean;
  reply?: string;
  error?: string;
  isFallback?: boolean;
  fallbackLabel?: string;
  navigationLinks?: NavigationLink[];
  sources?: GroundingSource[];
}

interface AiAssistantPanelProps {
  isOpen: boolean;
  onClose: () => void;
  launcherRef: React.RefObject<HTMLButtonElement | null>;
}

const INITIAL_GREETING = 'Hi, I am Peritus AI Assistant. How can I help you?';
const CHAT_STORAGE_KEY = 'peritus-chat-session-v1';
const MAX_PROMPT_LENGTH = 1000;

const SUGGESTED_PROMPTS = [
  'What Virtual CFO and accounting services do you offer?',
  'How do you handle GST, GSTR-2B reconciliation, and TDS?',
  'Which countries does Peritus serve and who leads the firm?',
];

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function isSafeInternalRoute(path: string): boolean {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//');
}

function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const chatMarkdown = new Marked({
  gfm: true,
  breaks: true,
});

chatMarkdown.use({
  renderer: {
    heading({ tokens }) {
      const inner = this.parser.parseInline(tokens);
      return `<p><strong>${inner}</strong></p>\n`;
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const safeHref = (href || '').trim();
      const titleAttr = title ? ` title="${escapeAttr(title)}"` : '';
      if (isSafeInternalRoute(safeHref)) {
        return `<a href="${escapeAttr(safeHref)}" data-peritus-route="${escapeAttr(safeHref)}"${titleAttr}>${text}</a>`;
      }
      if (isSafeExternalUrl(safeHref)) {
        return `<a href="${escapeAttr(safeHref)}" target="_blank" rel="noopener noreferrer"${titleAttr}>${text}</a>`;
      }
      return text;
    },
  },
});

function renderSafeMarkdownHtml(markdown: string): string {
  const rawHtml = chatMarkdown.parse(markdown || '', { async: false }) as string;
  return DOMPurify.sanitize(rawHtml, {
    ALLOWED_TAGS: ['p', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'br', 'code'],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'data-peritus-route', 'title'],
  });
}

function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: 'greeting-0',
      role: 'assistant',
      text: INITIAL_GREETING,
    },
  ];
}

function loadSessionMessages(): ChatMessage[] {
  if (typeof window === 'undefined') return createInitialMessages();
  try {
    const raw = window.sessionStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return createInitialMessages();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return createInitialMessages();
    const valid = parsed.filter(
      (m): m is ChatMessage =>
        Boolean(m) &&
        typeof m === 'object' &&
        typeof m.id === 'string' &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.text === 'string' &&
        m.text.trim().length > 0
    );
    if (valid.length === 0) return createInitialMessages();
    return valid.map((m) => ({ ...m, isStreaming: false })).slice(-30);
  } catch {
    return createInitialMessages();
  }
}

export const AiAssistantPanel: React.FC<AiAssistantPanelProps> = ({
  isOpen,
  onClose,
  launcherRef,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [messages, setMessages] = useState<ChatMessage[]>(loadSessionMessages);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showJumpToLatest, setShowJumpToLatest] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const wasOpenRef = useRef(isOpen);

  const currentPageTitle = useMemo(() => {
    const matched = ROUTE_SEO_META[location.pathname];
    return matched?.title || document.title || 'Peritus Business Solutions';
  }, [location.pathname]);

  // Persist non-streaming messages to sessionStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const persistable = messages
        .filter((m) => !m.isStreaming && m.text.trim().length > 0)
        .slice(-30);
      window.sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // Ignore storage quota issues
    }
  }, [messages]);

  // Manage focus & mobile viewport body scroll lock when opened/closed
  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);

      let prevOverflow: string | null = null;
      if (window.innerWidth < 480) {
        prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
      }

      wasOpenRef.current = true;
      return () => {
        window.clearTimeout(timer);
        if (prevOverflow !== null) {
          document.body.style.overflow = prevOverflow;
        }
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      launcherRef.current?.focus();
    }
  }, [isOpen, launcherRef]);

  // Close panel on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Cleanup active stream on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior });
    setShowJumpToLatest(false);
  }, []);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowJumpToLatest(distanceFromBottom > 80);
  };

  useEffect(() => {
    if (!isOpen) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (distanceFromBottom < 140) {
      scrollToBottom('auto');
    }
  }, [messages, isOpen, scrollToBottom]);

  const handleStopStreaming = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
    setMessages((prev) =>
      prev.map((m) =>
        m.isStreaming
          ? {
              ...m,
              isStreaming: false,
              text: m.text.trim() ? m.text : 'Response paused.',
            }
          : m
      )
    );
  };

  const handleClearChat = () => {
    if (isStreaming) {
      handleStopStreaming();
    }
    const fresh = createInitialMessages();
    setMessages(fresh);
    setInputValue('');
    setShowJumpToLatest(false);
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(fresh));
      } catch {
        // Ignore storage error
      }
    }
  };

  const handleNavigateRoute = (path: string) => {
    if (!isSafeInternalRoute(path)) return;
    navigate(path);
    if (window.innerWidth < 640) {
      onClose();
    }
  };

  const handleMessageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement | null)?.closest('a');
    if (!anchor) return;
    const internalRoute = anchor.getAttribute('data-peritus-route') || anchor.getAttribute('href') || '';
    if (isSafeInternalRoute(internalRoute)) {
      e.preventDefault();
      handleNavigateRoute(internalRoute);
    }
  };

  const sendMessage = async (rawPrompt: string) => {
    const prompt = rawPrompt.trim().slice(0, MAX_PROMPT_LENGTH);
    if (!prompt || isStreaming) return;

    const userMsgId = `user-${Date.now()}`;
    const assistantMsgId = `assistant-${Date.now() + 1}`;

    const priorHistory = messages
      .filter((m) => m.id !== 'greeting-0' && !m.isError && !m.isStreaming && m.text.trim())
      .slice(-10)
      .map((m) => ({
        role: m.role,
        text: m.text,
      }));

    setInputValue('');
    setIsStreaming(true);
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: 'user', text: prompt },
      { id: assistantMsgId, role: 'assistant', text: '', isStreaming: true },
    ]);

    window.setTimeout(() => scrollToBottom('smooth'), 20);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const requestBody = JSON.stringify({
      message: prompt,
      history: priorHistory,
      currentRoute: location.pathname,
      pageTitle: currentPageTitle,
    });

    const applyFinalResult = (result: ChatApiResult, accumulatedText: string) => {
      const replyText = (result.reply || accumulatedText || 'Unable to generate a response right now.').trim();
      const navLinks = Array.isArray(result.navigationLinks)
        ? result.navigationLinks.filter((l) => l && l.title && isSafeInternalRoute(l.path)).slice(0, 3)
        : undefined;
      const validSources = Array.isArray(result.sources)
        ? result.sources.filter((s) => s && s.title && isSafeExternalUrl(s.url)).slice(0, 5)
        : undefined;

      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                text: replyText,
                isStreaming: false,
                isFallback: Boolean(result.isFallback),
                fallbackLabel: result.fallbackLabel,
                navigationLinks: navLinks,
                sources: validSources,
              }
            : m
        )
      );
    };

    try {
      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';

      // Graceful fallback if non-SSE JSON response returned (e.g., validation error or proxy JSON)
      if (!contentType.includes('text/event-stream')) {
        const jsonData = (await response.json().catch(() => null)) as ChatApiResult | null;
        if (!response.ok || !jsonData?.success) {
          throw new Error(jsonData?.error || 'Unable to reach the assistant right now.');
        }
        applyFinalResult(jsonData, '');
        return;
      }

      if (!response.body) {
        throw new Error('Streaming response body unavailable.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = '';
      let accumulatedText = '';
      let finalized = false;

      const processEventBlock = (eventBlock: string) => {
        const lines = eventBlock.split(/\r?\n/);
        for (const line of lines) {
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;

          const evt = JSON.parse(jsonStr) as {
            type?: string;
            text?: string;
            result?: ChatApiResult;
            error?: string;
          };

          if (evt.type === 'delta' && typeof evt.text === 'string') {
            accumulatedText += evt.text;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsgId ? { ...m, text: accumulatedText, isStreaming: true } : m
              )
            );
          } else if (evt.type === 'done' && evt.result) {
            finalized = true;
            applyFinalResult(evt.result, accumulatedText);
          } else if (evt.type === 'error') {
            throw new Error(evt.error || 'Assistant response interrupted.');
          }
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        sseBuffer += decoder.decode(value, { stream: true });
        const events = sseBuffer.split(/\r?\n\r?\n/);
        sseBuffer = events.pop() || '';

        for (const eventBlock of events) {
          processEventBlock(eventBlock);
        }
      }

      if (sseBuffer.trim()) {
        processEventBlock(sseBuffer);
      }

      if (!finalized) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  text: accumulatedText.trim() || 'Unable to generate a response right now.',
                  isStreaming: false,
                }
              : m
          )
        );
      }
    } catch (err: unknown) {
      if (controller.signal.aborted) {
        return;
      }

      // Secondary non-streaming fallback attempt only when stream connection fails cleanly
      const errorMessage =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to connect to Peritus AI Assistant. Please try again.';

      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                text: errorMessage,
                isStreaming: false,
                isError: true,
              }
            : m
        )
      );
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setIsStreaming(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(inputValue);
    }
  };

  if (!isOpen) return null;

  const showSuggestions = messages.length === 1 && !isStreaming;

  return (
    <section
      role="dialog"
      aria-label="Peritus AI Assistant"
      aria-modal="false"
      className={`fixed z-[var(--z-chat)] flex flex-col bg-[var(--theme-card)] text-[var(--theme-text)] border border-[var(--theme-border)] shadow-2xl overflow-hidden transition-all duration-200 max-[479px]:inset-0 max-[479px]:rounded-none max-[479px]:w-full max-[479px]:h-full ${
        isExpanded
          ? 'min-[480px]:bottom-20 min-[480px]:right-4 min-[480px]:w-[min(720px,calc(100vw-2rem))] min-[480px]:h-[min(760px,calc(100vh-6rem))] min-[480px]:rounded-xl'
          : 'min-[480px]:bottom-20 min-[480px]:right-4 min-[480px]:w-[400px] min-[480px]:max-w-[calc(100vw-2rem)] min-[480px]:h-[560px] min-[480px]:max-h-[calc(100vh-6.5rem)] min-[480px]:rounded-xl'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#142536] text-white border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold font-body text-white truncate">
              Peritus AI Assistant
            </h2>
            <p className="text-[11px] text-slate-300 truncate">
              Practice guide &amp; navigation
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleClearChat}
            title="Start new conversation"
            aria-label="Start new conversation"
            className="touch-target-mobile p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            title={isExpanded ? 'Restore panel size' : 'Expand panel'}
            aria-label={isExpanded ? 'Restore panel size' : 'Expand panel'}
            className="hidden min-[480px]:inline-flex p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {isExpanded ? (
              <Minimize2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Close assistant"
            aria-label="Close AI Assistant"
            className="touch-target-mobile p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Messages Viewport */}
      <div className="relative flex-1 min-h-0 flex flex-col">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          onClick={handleMessageClick}
          className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[var(--theme-bg)]"
        >
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            const isWaitingFirstDelta = msg.role === 'assistant' && msg.isStreaming && !msg.text;

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed font-body ${
                    isUser
                      ? 'bg-[#142536] dark:bg-[#243B55] text-white'
                      : msg.isError
                      ? 'bg-[var(--theme-error-soft)] border border-red-400/40 text-[var(--theme-error)]'
                      : 'bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)]'
                  }`}
                >
                  {isUser ? (
                    <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                  ) : isWaitingFirstDelta ? (
                    <div className="flex items-center gap-2 text-xs text-[var(--theme-text-muted)] py-0.5">
                      <span className="inline-flex items-center gap-1" aria-hidden="true">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)] animate-bounce [animation-delay:-0.2s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)] animate-bounce [animation-delay:-0.1s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)] animate-bounce" />
                      </span>
                      <span>Researching answer…</span>
                    </div>
                  ) : (
                    <div
                      className="peritus-chat-prose space-y-2 text-[13.5px] leading-relaxed [&_ul]:list-disc [&_ul]:pl-4 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-4 [&_ol]:space-y-1 [&_a]:text-[var(--theme-accent)] dark:[&_a]:text-indigo-300 [&_a]:underline [&_a]:underline-offset-2 [&_strong]:font-semibold [&_code]:text-xs [&_code]:bg-[var(--theme-surface-muted)] [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded"
                      dangerouslySetInnerHTML={{
                        __html: renderSafeMarkdownHtml(msg.text),
                      }}
                    />
                  )}

                  {!isUser && msg.isFallback && !msg.isStreaming && (
                    <p className="mt-2 pt-1.5 border-t border-[var(--theme-border)] text-[11px] text-[var(--theme-text-muted)]">
                      {msg.fallbackLabel || 'Quick answer from our site guide'}
                    </p>
                  )}

                  {!isUser && msg.navigationLinks && msg.navigationLinks.length > 0 && !msg.isStreaming && (
                    <div className="mt-2.5 pt-2 border-t border-[var(--theme-border)] flex flex-wrap gap-1.5">
                      {msg.navigationLinks.map((link) => (
                        <button
                          key={link.path}
                          type="button"
                          onClick={() => handleNavigateRoute(link.path)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--theme-card)] border border-[var(--theme-border)] text-[var(--theme-text)] hover:border-[var(--theme-purple-border)] transition-colors cursor-pointer"
                        >
                          <span>{link.title}</span>
                          <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}

                  {!isUser && msg.sources && msg.sources.length > 0 && !msg.isStreaming && (
                    <div className="mt-2 pt-2 border-t border-[var(--theme-border)] space-y-1">
                      <span className="block text-[11px] font-medium text-[var(--theme-text-muted)]">
                        Verified external references
                      </span>
                      <div className="flex flex-col gap-1">
                        {msg.sources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11.5px] text-[var(--theme-accent)] dark:text-indigo-300 hover:underline truncate"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span className="truncate">{src.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {showSuggestions && (
            <div className="pt-2 space-y-2">
              <p className="text-[11.5px] font-medium text-[var(--theme-text-muted)]">
                Common questions
              </p>
              <div className="flex flex-col gap-1.5">
                {SUGGESTED_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendMessage(q)}
                    className="text-left px-3 py-2 rounded-lg text-xs font-body bg-[var(--theme-surface)] hover:bg-[var(--theme-surface-muted)] border border-[var(--theme-border)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {showJumpToLatest && (
          <button
            type="button"
            onClick={() => scrollToBottom('smooth')}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-[#142536] text-white shadow-lg border border-white/15 hover:bg-[#1C3044] transition-colors cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Jump to latest</span>
          </button>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="p-3 bg-[var(--theme-card)] border-t border-[var(--theme-border)] shrink-0"
      >
        <div className="flex items-end gap-2">
          <div className="flex-1 min-w-0">
            <label htmlFor="peritus-chat-input" className="sr-only">
              Ask Peritus AI Assistant
            </label>
            <textarea
              id="peritus-chat-input"
              ref={inputRef}
              rows={1}
              maxLength={MAX_PROMPT_LENGTH}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleTextareaKeyDown}
              placeholder="Ask about services, GST/TDS, ROC, or careers..."
              disabled={isStreaming}
              className="w-full resize-none rounded-lg px-3 py-2 text-sm font-body bg-[var(--theme-input)] text-[var(--theme-text)] border border-[var(--theme-border-input)] placeholder:text-[var(--theme-text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]/40 disabled:opacity-60 max-h-28 overflow-y-auto"
            />
            {inputValue.length > 800 && (
              <p className="mt-1 text-[10.5px] text-right tabular-nums text-[var(--theme-text-muted)]">
                {inputValue.length}/{MAX_PROMPT_LENGTH}
              </p>
            )}
          </div>

          {isStreaming ? (
            <button
              type="button"
              onClick={handleStopStreaming}
              aria-label="Stop response"
              title="Stop response"
              className="h-9 px-3 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Stop</span>
            </button>
          ) : (
            <button
              type="submit"
              disabled={!inputValue.trim()}
              aria-label="Send message"
              className="h-9 px-3.5 rounded-lg bg-[var(--theme-cta-bg)] hover:bg-[var(--theme-cta-hover)] disabled:opacity-45 text-[var(--theme-cta-text)] text-xs font-medium inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send</span>
            </button>
          )}
        </div>
      </form>
    </section>
  );
};
