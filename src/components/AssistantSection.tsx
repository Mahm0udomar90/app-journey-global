import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, MoonStar } from 'lucide-react';
import { Lang, t } from '@/lib/i18n';

interface AssistantSectionProps {
  lang: Lang;
}

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.mahmoud.sukun';

interface ChatMessage {
  id: number;
  content: string;
  isUser: boolean;
}

const AssistantSection = ({ lang }: AssistantSectionProps) => {
  const tr = t(lang);
  const ar = tr.assistant;
  const isRtl = lang === 'ar';

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, content: ar.greeting, isUser: false },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  // Reset the demo whenever the language changes
  useEffect(() => {
    setMessages([{ id: 0, content: ar.greeting, isUser: false }]);
    idRef.current = 1;
    setInputText('');
    setIsTyping(false);
    setRedirecting(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    const text = inputText.trim();
    if (!text || isTyping || redirecting) return;

    setMessages(prev => [...prev, { id: idRef.current++, content: text, isUser: true }]);
    setInputText('');
    setIsTyping(true);

    window.setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { id: idRef.current++, content: ar.redirectMessage, isUser: false }]);
      setRedirecting(true);

      window.setTimeout(() => {
        window.open(PLAY_STORE_URL, '_blank', 'noopener,noreferrer');
      }, 1400);
    }, 1100);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="assistant" className="py-28 relative" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-glass-gold text-primary text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            {ar.badge}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-gold mb-4">
            {ar.title}
          </h2>
          <p className="text-muted-foreground">{ar.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative max-w-md mx-auto"
        >
          {/* ambient glow behind the phone card */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/[0.08] blur-[90px] pointer-events-none" />

          <div className="relative rounded-[2rem] bg-glass-premium overflow-hidden flex flex-col h-[560px] glow-gold">
            {/* Chat header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-primary/10 bg-card/40">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <MoonStar className="w-4 h-4 text-primary" />
              </div>
              <div className="text-center flex-1 px-2">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm font-bold text-primary">{ar.chatHeaderTitle}</span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-gradient-to-r from-primary to-[hsl(var(--gold-light))] text-[hsl(var(--navy))]">
                    {ar.proLabel}
                  </span>
                </div>
                <span className="text-[11px] text-primary/50">{ar.chatHeaderSubtitle}</span>
              </div>
              <div className="w-9 h-9" />
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              <AnimatePresence initial={false}>
                {messages.map(m => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${m.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                        m.isUser
                          ? 'bg-secondary/25 border border-secondary/30 text-foreground rounded-br-md'
                          : 'bg-card/70 border border-primary/10 text-foreground/90 rounded-bl-md'
                      } ${m.isUser && isRtl ? 'rounded-bl-md rounded-br-2xl' : ''} ${
                        m.isUser && !isRtl ? 'rounded-br-md' : ''
                      }`}
                    >
                      {m.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-card/70 border border-primary/10 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                    {[0, 1, 2].map(i => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {redirecting && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center pt-1"
                >
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:scale-[1.03] transition-transform shimmer"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    {ar.openAppButton}
                  </a>
                </motion.div>
              )}
            </div>

            {/* Input bar */}
            <div className="px-4 py-3 border-t border-primary/10 bg-card/40">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={redirecting}
                  placeholder={ar.placeholder}
                  className="flex-1 bg-transparent border border-primary/20 focus:border-primary/50 outline-none rounded-full px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors disabled:opacity-50"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputText.trim() || isTyping || redirecting}
                  className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors ${
                    inputText.trim() && !isTyping && !redirecting
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-primary/10 text-primary/30'
                  }`}
                  aria-label="send"
                >
                  <Send className={`w-4 h-4 ${isRtl ? 'scale-x-[-1]' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AssistantSection;