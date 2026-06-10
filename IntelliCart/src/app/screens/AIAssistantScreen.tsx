import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import SendRounded from '@mui/icons-material/SendRounded';
import MicRounded from '@mui/icons-material/MicRounded';
import PhotoCameraRounded from '@mui/icons-material/PhotoCameraRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import TrendingDownRounded from '@mui/icons-material/TrendingDownRounded';
import BarChartRounded from '@mui/icons-material/BarChartRounded';
import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { PRODUCTS } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  products?: typeof PRODUCTS;
}

const QUICK_PROMPTS = [
  'Build a casual outfit under ₹5000',
  'What to wear for a wedding?',
  'Office wear for monsoon',
  'Trending street style looks',
  'Gym wear recommendations',
  'Date night outfit ideas',
];

const AI_RESPONSES: Record<string, { text: string; productIds: string[] }> = {
  default: {
    text: "I've curated some pieces that align beautifully with your IntelliSense. These match your preference for minimal, quality-first fashion ✦",
    productIds: ['w1', 'w2', 'm1', 'm4'],
  },
  wedding: {
    text: "For a wedding, you want to look elegant without overdoing it. I'd suggest these pieces that balance formal and stylish — all rated 4.5+ for occasion wear.",
    productIds: ['w2', 'w4', 'm1', 'm2'],
  },
  casual: {
    text: "Perfect! I've built a complete casual outfit under ₹5,000. These pieces layer beautifully together and each is rated 4.5+ by real buyers.",
    productIds: ['w3', 'w5', 'm3', 's2'],
  },
  office: {
    text: "Here's a curated office-ready selection. Each piece is versatile enough to go from desk to dinner, crafted from breathable fabrics ideal for this season.",
    productIds: ['w2', 'w4', 'm2', 's1'],
  },
  gym: {
    text: "For gym wear, comfort and performance are key. These picks are breathable, sweat-wicking, and highly rated by active buyers.",
    productIds: ['m3', 'm4', 'w5', 'w6'],
  },
};

function resolveResponse(query: string): { text: string; productIds: string[] } {
  const q = query.toLowerCase();
  if (q.includes('wedding') || q.includes('formal')) return AI_RESPONSES.wedding;
  if (q.includes('casual') || q.includes('5000') || q.includes('outfit')) return AI_RESPONSES.casual;
  if (q.includes('office') || q.includes('work') || q.includes('monsoon')) return AI_RESPONSES.office;
  if (q.includes('gym') || q.includes('sport') || q.includes('fitness')) return AI_RESPONSES.gym;
  return AI_RESPONSES.default;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '0',
    role: 'assistant',
    text: "Hi! I'm your AI Personal Stylist. Ask me anything — build an outfit, find your style, plan for an occasion. I already know your taste ✦",
  },
];

// ─── Copilot types and data ───────────────────────────────────────────────────

const COPILOT_INSIGHTS = [
  {
    icon: TrendingDownRounded,
    color: '#22C55E',
    bg: '#F0FDF4',
    title: 'Price Drop Alert',
    desc: 'Zara Trench Coat dropped ₹800 in the last 2 days',
    action: 'View Deal',
  },
  {
    icon: BarChartRounded,
    color: '#6c47ff',
    bg: '#FFF5F0',
    title: 'Cart Analysis',
    desc: '2 items in your cart have 90%+ purchase confidence',
    action: 'Review Cart',
  },
  {
    icon: WarningAmberRounded,
    color: '#F59E0B',
    bg: '#FFFBEB',
    title: 'Return Risk Warning',
    desc: 'Mango Blazer — buyers with your size often size up',
    action: 'See Details',
  },
  {
    icon: CheckCircleRounded,
    color: '#6366F1',
    bg: '#EEF2FF',
    title: 'Budget Insight',
    desc: "You've saved ₹12,450 using AI recommendations this month",
    action: 'Full Report',
  },
];

const COPILOT_QUICK = [
  'Should I buy this or wait for a sale?',
  "What's my cart total with coupons?",
  'Best time to buy winter wear?',
  'Compare these two products',
  'Will this sell out soon?',
];

interface CopilotMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  metric?: { label: string; value: string; color: string };
}

const COPILOT_RESPONSES: Record<string, { text: string; metric: { label: string; value: string; color: string } }> = {
  buy:    { text: "Based on 6 months of price history, this item rarely dips below current price. With 94% confidence score and low return risk, this is a strong buy right now.", metric: { label: 'Buy Confidence', value: '94%', color: '#22C55E' } },
  coupon: { text: "Your cart of ₹13,998 qualifies for HDFC10 (10% off) and NEW20 (₹200 off). Best combo: use HDFC10 — saves ₹1,399!", metric: { label: 'Max Savings', value: '₹1,399', color: '#6c47ff' } },
  winter: { text: "Historical data shows winter wear prices drop 25–35% in late December. But popular sizes (S/M) sell out by November — buying now secures your size.", metric: { label: 'Price Drop ETA', value: 'Dec', color: '#6366F1' } },
  compare:{ text: "Zara Trench (₹4,999) scores 94% AI match vs H&M Shirtdress (87%). Zara wins on quality ratings; H&M on value. For your style genome — Zara is the better fit.", metric: { label: 'AI Pick', value: 'Zara', color: '#6c47ff' } },
  sellout:{ text: "This item is trending — 3× spike in saves in the last 24 hours. Current stock: 12 units in your size (M). AI predicts sellout in ~2 days.", metric: { label: 'Stock Alert', value: '2 days', color: '#F59E0B' } },
  default:{ text: "I've analyzed your cart, wishlist, and shopping history. Your current selections have an 89% overall confidence score — a very strong collection!", metric: { label: 'Overall Score', value: '89%', color: '#6c47ff' } },
};

function resolveCopilot(query: string) {
  const q = query.toLowerCase();
  if (q.includes('buy') || q.includes('wait') || q.includes('sale')) return COPILOT_RESPONSES.buy;
  if (q.includes('coupon') || q.includes('cart') || q.includes('total')) return COPILOT_RESPONSES.coupon;
  if (q.includes('winter') || q.includes('time') || q.includes('season')) return COPILOT_RESPONSES.winter;
  if (q.includes('compare') || q.includes('vs') || q.includes('better')) return COPILOT_RESPONSES.compare;
  if (q.includes('sell') || q.includes('stock') || q.includes('out')) return COPILOT_RESPONSES.sellout;
  return COPILOT_RESPONSES.default;
}

const INITIAL_COPILOT: CopilotMessage[] = [
  {
    id: '0',
    role: 'assistant',
    text: "I'm your AI Shopping Copilot — I analyze prices, predict deals, assess return risks, and help you buy smarter. What do you want to know? ✦",
  },
];

export function AIAssistantScreen() {
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const [activeTab, setActiveTab] = useState<'stylist' | 'copilot'>('stylist');

  // Stylist state
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Copilot state
  const [copilotMsgs, setCopilotMsgs] = useState<CopilotMessage[]>(INITIAL_COPILOT);
  const [copilotInput, setCopilotInput] = useState('');
  const [copilotTyping, setCopilotTyping] = useState(false);
  const copilotBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    copilotBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [copilotMsgs, copilotTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now().toString(), role: 'user', text }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      const res = resolveResponse(text);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', text: res.text, products: PRODUCTS.filter((p) => res.productIds.includes(p.id)) },
      ]);
    }, 1400);
  };

  const sendCopilot = (text: string) => {
    if (!text.trim()) return;
    setCopilotMsgs((prev) => [...prev, { id: Date.now().toString(), role: 'user', text }]);
    setCopilotInput('');
    setCopilotTyping(true);
    setTimeout(() => {
      const { text: resText, metric } = resolveCopilot(text);
      setCopilotTyping(false);
      setCopilotMsgs((prev) => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', text: resText, metric }]);
    }, 1200);
  };

  const TypingDots = () => (
    <div className="px-4 py-3.5 flex items-center gap-1.5" style={{ background: '#FFFFFF', borderRadius: '0 12px 12px 12px', border: '1px solid #F3F4F6' }}>
      {[0, 1, 2].map((i) => (
        <motion.div key={i} className="w-2 h-2 rounded-full" style={{ background: '#D1D5DB' }}
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col pb-16">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <div className="flex items-center gap-2.5 flex-1">
          <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: activeTab === 'copilot' ? '#111827' : '#6c47ff' }}>
            <AutoAwesomeRounded sx={{ fontSize: 16, color: '#fff' }} />
          </div>
          <div>
            <p style={{ fontSize: '15px', fontWeight: 700, color: '#111827' }}>
              {activeTab === 'stylist' ? 'AI Personal Stylist' : 'AI Shopping Copilot'}
            </p>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <p className="text-xs text-text-secondary">
                {activeTab === 'stylist' ? 'Online · Knows your style' : `Monitoring ${cartItems.length} cart items`}
              </p>
            </div>
          </div>
        </div>
        <button onClick={() => navigate('/visual-search')} className="text-text-secondary">
          <PhotoCameraRounded sx={{ fontSize: 20 }} />
        </button>
      </div>

      {/* Tab Switch */}
      <div className="bg-white border-b border-border flex sticky z-10" style={{ top: '60px' }}>
        {(['stylist', 'copilot'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-2.5 text-sm"
            style={{
              fontWeight: activeTab === tab ? 700 : 500,
              color: activeTab === tab ? (tab === 'copilot' ? '#111827' : '#6c47ff') : '#6B7280',
              borderBottom: activeTab === tab ? `2px solid ${tab === 'copilot' ? '#111827' : '#6c47ff'}` : '2px solid transparent',
            }}
          >
            {tab === 'stylist'
              ? <span className="flex items-center gap-1 justify-center"><AutoAwesomeRounded sx={{ fontSize: 14 }} /> AI Stylist</span>
              : '⚡ Copilot'
            }
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* ── STYLIST TAB ── */}
        {activeTab === 'stylist' && (
          <motion.div key="stylist" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((msg) => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="max-w-[85%]">
                    {msg.role === 'assistant' && (
                      <div className="flex items-start gap-2 mb-1">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: '#6c47ff' }}>
                          <AutoAwesomeRounded sx={{ fontSize: 12, color: '#fff' }} />
                        </div>
                        <div className="px-4 py-3" style={{ background: '#FFFFFF', borderRadius: '0 12px 12px 12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #F3F4F6' }}>
                          <p className="text-sm text-foreground" style={{ lineHeight: 1.55 }}>{msg.text}</p>
                        </div>
                      </div>
                    )}
                    {msg.role === 'user' && (
                      <div className="px-4 py-3" style={{ background: '#6c47ff', borderRadius: '12px 12px 0 12px' }}>
                        <p className="text-sm text-white" style={{ lineHeight: 1.55 }}>{msg.text}</p>
                      </div>
                    )}
                    {msg.products && msg.products.length > 0 && (
                      <div className="mt-2 ml-9">
                        <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
                          {msg.products.map((product) => {
                            const disc = Math.round((1 - product.price / product.originalPrice) * 100);
                            return (
                              <motion.div
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.92 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex-shrink-0 bg-white overflow-hidden cursor-pointer"
                                style={{ width: '130px', borderRadius: '6px', border: '1px solid #F3F4F6', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}
                                onClick={() => navigate('/product', { state: { productId: product.id } })}
                              >
                                <div className="relative" style={{ height: '130px' }}>
                                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                                  {product.aiConfidence && (
                                    <div className="absolute top-1.5 left-1.5 flex items-center gap-0.5 px-1.5 py-0.5" style={{ background: '#6c47ff', borderRadius: '2px' }}>
                                      <AutoAwesomeRounded sx={{ fontSize: 8, color: '#fff' }} />
                                      <span style={{ fontSize: '9px', fontWeight: 700, color: '#fff' }}>{product.aiConfidence}%</span>
                                    </div>
                                  )}
                                </div>
                                <div className="px-2.5 py-2">
                                  <p style={{ fontSize: '10px', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{product.brand}</p>
                                  <p className="truncate mt-0.5" style={{ fontSize: '11px', fontWeight: 500, color: '#111827' }}>{product.name}</p>
                                  <div className="flex items-center gap-1 mt-1">
                                    <span style={{ fontSize: '12px', fontWeight: 700 }}>₹{product.price.toLocaleString('en-IN')}</span>
                                    <span style={{ fontSize: '10px', color: '#6c47ff', fontWeight: 600 }}>{disc}% off</span>
                                  </div>
                                </div>
                                <div className="flex border-t border-border">
                                  <button className="flex-1 py-2 text-xs flex items-center justify-center gap-1" style={{ fontWeight: 600, color: '#6B7280' }} onClick={(e) => e.stopPropagation()}>
                                    <FavoriteBorderRounded sx={{ fontSize: 12 }} /> Save
                                  </button>
                                  <div className="w-px bg-border" />
                                  <button className="flex-1 py-2 text-xs flex items-center justify-center gap-1" style={{ fontWeight: 700, color: '#6c47ff' }} onClick={(e) => { e.stopPropagation(); navigate('/cart'); }}>
                                    <ShoppingBagRounded sx={{ fontSize: 12 }} /> Add
                                  </button>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              <AnimatePresence>
                {isTyping && (
                  <motion.div key="typing" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-end gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#6c47ff' }}>
                      <AutoAwesomeRounded sx={{ fontSize: 12, color: '#fff' }} />
                    </div>
                    <TypingDots />
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={bottomRef} />
            </div>

            {messages.length < 2 && (
              <div className="px-4 pb-3">
                <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
                  {QUICK_PROMPTS.map((prompt) => (
                    <button key={prompt} onClick={() => sendMessage(prompt)} className="flex-shrink-0 px-3 py-2 text-xs bg-white border border-border whitespace-nowrap" style={{ borderRadius: '20px', fontWeight: 500 }}>
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Voice overlay */}
            <AnimatePresence>
              {isListening && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-white/95 z-40 flex flex-col items-center justify-center">
                  <button className="absolute top-12 right-6" onClick={() => setIsListening(false)}>
                    <CloseRounded sx={{ fontSize: 24 }} />
                  </button>
                  <div className="relative mb-8">
                    {[0, 1, 2].map((i) => (
                      <motion.div key={i} className="absolute rounded-full" style={{ inset: `-${(i + 1) * 20}px`, border: '1px solid rgba(255,90,31,0.25)' }}
                        animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.1, 0.4] }}
                        transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
                      />
                    ))}
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: '#6c47ff' }}>
                      <MicRounded sx={{ fontSize: 28, color: '#fff' }} />
                    </div>
                  </div>
                  <p className="text-lg mb-1" style={{ fontWeight: 700 }}>Listening...</p>
                  <p className="text-sm text-text-secondary">Speak your style request</p>
                  <div className="mt-6 space-y-2">
                    {QUICK_PROMPTS.slice(0, 3).map((p) => (
                      <button key={p} onClick={() => { setIsListening(false); sendMessage(p); }} className="block text-xs text-text-secondary">"{p}"</button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="bg-white border-t border-border px-4 py-3 sticky bottom-16" style={{ zIndex: 25 }}>
              <div className="flex items-center gap-2">
                <button onClick={() => setIsListening(true)} className="text-text-secondary flex-shrink-0">
                  <MicRounded sx={{ fontSize: 20 }} />
                </button>
                <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-muted" style={{ borderRadius: '20px' }}>
                  <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                    placeholder="Ask your AI stylist..." className="flex-1 bg-transparent text-sm outline-none placeholder:text-text-secondary" />
                </div>
                <motion.button onClick={() => sendMessage(input)} disabled={!input.trim()} whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: input.trim() ? '#6c47ff' : '#F3F4F6' }}>
                  <SendRounded sx={{ fontSize: 16, color: input.trim() ? '#fff' : '#9CA3AF' }} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── COPILOT TAB ── */}
        {activeTab === 'copilot' && (
          <motion.div key="copilot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col">
            {/* Live insight cards */}
            <div className="px-4 py-3 space-y-2">
              <p className="text-xs text-text-secondary" style={{ fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                Live Insights
              </p>
              {COPILOT_INSIGHTS.map((ins, i) => {
                const Icon = ins.icon;
                return (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="w-full flex items-center gap-3 p-3 text-left"
                    style={{ background: ins.bg, borderRadius: '4px', border: `1px solid ${ins.color}25` }}
                    onClick={() => sendCopilot(ins.desc)}
                  >
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${ins.color}20` }}>
                      <Icon sx={{ fontSize: 16, color: ins.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs" style={{ fontWeight: 700, color: '#111827' }}>{ins.title}</p>
                      <p className="text-xs text-text-secondary truncate mt-0.5">{ins.desc}</p>
                    </div>
                    <span className="text-xs flex-shrink-0" style={{ color: ins.color, fontWeight: 600 }}>{ins.action}</span>
                    <ChevronRightRounded sx={{ fontSize: 14, color: ins.color }} className="flex-shrink-0" />
                  </motion.button>
                );
              })}
            </div>

            {/* Chat */}
            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4">
              {copilotMsgs.map((msg) => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="max-w-[85%]">
                    {msg.role === 'assistant' && (
                      <div className="flex items-start gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: '#111827' }}>
                          <span style={{ fontSize: '11px' }}>⚡</span>
                        </div>
                        <div>
                          <div className="px-4 py-3" style={{ background: '#FFFFFF', borderRadius: '0 12px 12px 12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #F3F4F6' }}>
                            <p className="text-sm text-foreground" style={{ lineHeight: 1.55 }}>{msg.text}</p>
                          </div>
                          {msg.metric && (
                            <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                              className="mt-2 flex items-center gap-2 px-3 py-2"
                              style={{ background: `${msg.metric.color}12`, borderRadius: '4px', border: `1px solid ${msg.metric.color}30` }}>
                              <span className="text-xs text-text-secondary">{msg.metric.label}:</span>
                              <span className="text-sm" style={{ fontWeight: 800, color: msg.metric.color }}>{msg.metric.value}</span>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    )}
                    {msg.role === 'user' && (
                      <div className="px-4 py-3" style={{ background: '#111827', borderRadius: '12px 12px 0 12px' }}>
                        <p className="text-sm text-white" style={{ lineHeight: 1.55 }}>{msg.text}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              <AnimatePresence>
                {copilotTyping && (
                  <motion.div key="ctyping" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-end gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#111827' }}>
                      <span style={{ fontSize: '11px' }}>⚡</span>
                    </div>
                    <TypingDots />
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={copilotBottomRef} />
            </div>

            {copilotMsgs.length < 2 && (
              <div className="px-4 pb-3">
                <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
                  {COPILOT_QUICK.map((p) => (
                    <button key={p} onClick={() => sendCopilot(p)} className="flex-shrink-0 px-3 py-2 text-xs bg-white border border-border whitespace-nowrap" style={{ borderRadius: '20px', fontWeight: 500 }}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Copilot input */}
            <div className="bg-white border-t border-border px-4 py-3 sticky bottom-16" style={{ zIndex: 25 }}>
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-muted" style={{ borderRadius: '20px' }}>
                  <input value={copilotInput} onChange={(e) => setCopilotInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendCopilot(copilotInput)}
                    placeholder="Ask your shopping copilot..." className="flex-1 bg-transparent text-sm outline-none placeholder:text-text-secondary" />
                </div>
                <motion.button onClick={() => sendCopilot(copilotInput)} disabled={!copilotInput.trim()} whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: copilotInput.trim() ? '#111827' : '#F3F4F6' }}>
                  <SendRounded sx={{ fontSize: 16, color: copilotInput.trim() ? '#fff' : '#9CA3AF' }} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
