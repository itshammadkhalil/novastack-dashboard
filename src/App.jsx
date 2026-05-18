import { useState, useEffect } from 'react'
import {
  Search, ChevronDown, Zap, Bot, Gauge, Calendar, BarChart2,
  Copy, Edit3, Send, Bell, Settings, CheckCheck, Clock, LayoutDashboard,
  Sparkles, Info, User, ChevronRight, Mail, ExternalLink, Loader2, X
} from 'lucide-react'

// ─────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────
const RECENT_PITCHES = [
  {
    id: 1,
    url: 'burj-al-arab-restaurant.com',
    service: 'AI Chatbot',
    status: 'Sent',
    statusClass: 'badge-green',
    time: '2h ago',
  },
  {
    id: 2,
    url: 'dubai-construction-co.ae',
    service: 'Website Redesign',
    status: 'Drafted',
    statusClass: 'badge-amber',
    time: '5h ago',
  },
  {
    id: 3,
    url: 'jumeirah-boutique.com',
    service: 'Online Booking',
    status: 'Sent',
    statusClass: 'badge-green',
    time: 'Yesterday',
  },
  {
    id: 4,
    url: 'meena-bazar-trading.com',
    service: 'SEO Package',
    status: 'Drafted',
    statusClass: 'badge-amber',
    time: '2d ago',
  },
  {
    id: 5,
    url: 'alhuda-realestate.ae',
    service: 'AI Chatbot',
    status: 'Sent',
    statusClass: 'badge-green',
    time: '3d ago',
  },
]

const ANALYSIS_ITEMS = [
  {
    icon: Bot,
    label: 'Live Chat / Chatbot',
    status: 'Missing',
    statusColor: 'text-rose-400',
    description: 'Opportunity to capture 24/7 leads and reduce patient drop-off.',
    iconColor: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
  },
  {
    icon: Gauge,
    label: 'Mobile Load Time',
    status: 'Slow (6.4s)',
    statusColor: 'text-amber-400',
    description: 'User experience and SEO rankings are negatively affected.',
    iconColor: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
  },
  {
    icon: Calendar,
    label: 'Online Booking System',
    status: 'Dated',
    statusColor: 'text-orange-400',
    description: 'Current system is not mobile-friendly or user-intuitive.',
    iconColor: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
  },
  {
    icon: BarChart2,
    label: 'On-Page SEO',
    status: 'Poor',
    statusColor: 'text-rose-400',
    description: 'Missing meta descriptions on key service pages.',
    iconColor: 'text-green-400',
    bgColor: 'bg-green-500/10',
  },
]

const EMAIL_DRAFT = `Subject: Missing appointments at Al-Barsha Dental? A simple AI solution.

Hi Dr. Al-Mansoori,

I came across the website for your dental clinic (dubai-dental-clinic.com) and was really impressed with your services and patient-first approach. However, I noticed you may be missing out on a significant opportunity for new patient leads — you currently don't have a 24/7 live chat option.

In today's market, missing an evening inquiry can mean losing a patient to a nearby competitor. We help clinics like yours deploy intelligent AI chatbots that can answer patient questions, provide treatment information, and even schedule appointments around the clock — without any extra staff.

My team at NovaStack can set this up with a personalized dental chatbot tailored to your services, potentially increasing your new patient bookings by 30% within the first 90 days.

I'd love to show you a quick 10-minute demo at your convenience. Are you free next Tuesday for a brief call?

You can schedule directly on my calendar here: [Your Calendar Link]

Best regards,
[Your Name]
NovaStack — AI Solutions for Modern Businesses
www.novastack.ae`

// ─────────────────────────────────────────────────────────
// HEADER
// ─────────────────────────────────────────────────────────
function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5" style={{ background: 'rgba(9,9,15,0.85)', backdropFilter: 'blur(20px)' }}>
      <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center logo-glow"
              style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}>
              <Zap size={16} className="text-white" fill="white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-[#09090F]" />
          </div>
          <div>
            <span className="text-white font-bold text-base tracking-tight">Nova</span>
            <span className="text-gradient font-bold text-base tracking-tight">Stack</span>
            <div className="text-[10px] text-slate-500 font-medium -mt-0.5 tracking-wider uppercase">Pitch Engine</div>
          </div>
        </div>

        {/* Nav center */}
        <nav className="hidden md:flex items-center gap-1">
          {['Dashboard', 'Campaigns', 'Analytics', 'Templates'].map((item, i) => (
            <button
              key={item}
              id={`nav-${item.toLowerCase()}`}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                i === 0
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Notification */}
          <button id="btn-notifications" className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200">
            <Bell size={18} />
            <span className="notification-badge">3</span>
          </button>

          {/* Settings */}
          <button id="btn-settings" className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-200">
            <Settings size={18} />
          </button>

          {/* Divider */}
          <div className="w-px h-6 bg-white/10" />

          {/* User */}
          <button id="btn-user-menu" className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/5 transition-all duration-200 group">
            <div className="relative">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}>
                AM
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-[#09090F]" />
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-sm font-medium text-white">Ahmad M.</div>
              <div className="text-[11px] text-slate-500">Sales Rep</div>
            </div>
            <ChevronDown size={14} className="text-slate-500 group-hover:text-slate-300 transition-colors" />
          </button>
        </div>
      </div>
    </header>
  )
}

// ─────────────────────────────────────────────────────────
// SIDEBAR
// ─────────────────────────────────────────────────────────
function Sidebar({ onSelectHistory }) {
  return (
    <aside className="w-72 shrink-0 flex flex-col gap-4">
      {/* Stats overview */}
      <div className="card p-4">
        <div className="section-label mb-3">This Week</div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Pitches Sent', value: '24', icon: Send, color: 'text-blue-400', bg: 'bg-blue-500/10' },
            { label: 'Open Rate', value: '68%', icon: Mail, color: 'text-purple-400', bg: 'bg-purple-500/10' },
            { label: 'Replies', value: '11', icon: CheckCheck, color: 'text-green-400', bg: 'bg-green-500/10' },
            { label: 'Avg. Score', value: '91', icon: BarChart2, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          ].map(stat => (
            <div key={stat.label} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <div className={`w-7 h-7 rounded-lg ${stat.bg} flex items-center justify-center mb-2`}>
                <stat.icon size={14} className={stat.color} />
              </div>
              <div className="text-xl font-bold text-white">{stat.value}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent pitches */}
      <div className="card p-4 flex-1">
        <div className="flex items-center justify-between mb-3">
          <div className="section-label">Recent Pitches</div>
          <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors font-medium">View all</button>
        </div>

        <div className="flex flex-col gap-1">
          {RECENT_PITCHES.map((p, i) => (
            <button
              key={p.id}
              id={`history-item-${p.id}`}
              onClick={() => onSelectHistory(p)}
              className="history-item text-left w-full"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                <ExternalLink size={13} className="text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-slate-200 truncate">{p.url}</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] text-slate-500">{p.service}</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-[10px] text-slate-500">{p.time}</span>
                </div>
              </div>
              <span className={p.statusClass + ' shrink-0'}>{p.status}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Upgrade CTA */}
      <div className="rounded-2xl p-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))', border: '1px solid rgba(99,102,241,0.25)' }}>
        <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />
        <Sparkles size={20} className="text-purple-400 mb-2 relative z-10" />
        <div className="text-sm font-semibold text-white mb-1 relative z-10">Upgrade to Pro</div>
        <div className="text-xs text-slate-400 mb-3 relative z-10">Unlock unlimited pitches & SMTP sending.</div>
        <button id="btn-upgrade" className="w-full btn-primary text-xs py-2 relative z-10">Upgrade Now</button>
      </div>
    </aside>
  )
}

// ─────────────────────────────────────────────────────────
// THINKING INDICATOR
// ─────────────────────────────────────────────────────────
function ThinkingIndicator() {
  const steps = [
    { label: 'Crawling website...', done: true },
    { label: 'Scanning for missing tech stack...', done: true },
    { label: 'Scoring SEO signals...', done: false },
    { label: 'Drafting personalized email...', done: false },
  ]

  return (
    <div className="card p-6 animate-fade-in-up">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center">
          <Loader2 size={18} className="text-blue-400 animate-spin" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Analyzing dubai-dental-clinic.com</div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="thinking-dot" />
            <span className="thinking-dot" />
            <span className="thinking-dot" />
            <span className="text-xs text-slate-500 ml-1">Thinking</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${step.done ? 'bg-green-500/20' : 'bg-blue-500/10'}`}>
              {step.done
                ? <CheckCheck size={11} className="text-green-400" />
                : <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />}
            </div>
            <span className={`text-xs ${step.done ? 'text-slate-400 line-through' : 'text-slate-300'}`}>{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────
// ANALYSIS CARD
// ─────────────────────────────────────────────────────────
function AnalysisCard() {
  return (
    <div className="card p-5 animate-fade-in-up h-full">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="section-label mb-1.5">Analysis Results</div>
          <h2 className="text-sm font-semibold text-white leading-snug">
            Analysis of{' '}
            <span className="text-blue-400 text-xs font-mono break-all">dubai-dental-clinic.com</span>
          </h2>
        </div>
        <div className="shrink-0">
          <span className="badge-blue flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Live Scan
          </span>
        </div>
      </div>

      {/* Score summary */}
      <div className="flex items-center gap-3 p-3 rounded-xl mb-4"
        style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="relative w-12 h-12 shrink-0">
          <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="url(#scoreGrad)" strokeWidth="3"
              strokeDasharray="28 72" strokeLinecap="round" />
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-white">28</span>
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Opportunity Score: <span className="text-rose-400">Low</span></div>
          <div className="text-xs text-slate-500 mt-0.5">4 critical gaps detected · High pitch potential</div>
        </div>
      </div>

      {/* Analysis rows */}
      <div className="flex flex-col gap-1">
        {ANALYSIS_ITEMS.map((item, i) => (
          <div
            key={i}
            className="analysis-row opacity-0-init animate-fade-in-up"
            style={{ animationDelay: `${0.1 + i * 0.1}s`, animationFillMode: 'forwards' }}
          >
            <div className={`w-9 h-9 rounded-xl ${item.bgColor} flex items-center justify-center shrink-0`}>
              <item.icon size={16} className={item.iconColor} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-slate-200">{item.label}</span>
                <span className={`text-xs font-semibold ${item.statusColor}`}>· {item.status}</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer tag */}
      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs text-slate-600">Scan completed · Just now</span>
        <button id="btn-rescan" className="text-xs text-blue-400 hover:text-blue-300 transition-colors font-medium flex items-center gap-1">
          <Search size={11} /> Re-scan
        </button>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────
// EMAIL DRAFT CARD
// ─────────────────────────────────────────────────────────
function EmailDraftCard() {
  const [copied, setCopied] = useState(false)
  const [editing, setEditing] = useState(false)
  const [emailText, setEmailText] = useState(EMAIL_DRAFT)
  const [showSmtpTooltip, setShowSmtpTooltip] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(emailText).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="card p-5 animate-slide-in-right flex flex-col h-full">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="section-label mb-1.5">AI Outreach Email Draft</div>
          <h2 className="text-sm font-semibold text-white">
            To:{' '}
            <span className="text-purple-400">Dr. Ahmed Al-Mansoori</span>
            <span className="text-slate-500">, Al-Barsha Dental Clinic</span>
          </h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400 font-medium">AI Generated</span>
        </div>
      </div>

      {/* Email body */}
      <div className="flex-1 relative rounded-xl overflow-hidden mb-4"
        style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {editing ? (
          <textarea
            id="email-edit-area"
            className="w-full h-full min-h-[280px] p-4 text-sm text-slate-300 leading-relaxed resize-none outline-none"
            style={{ background: 'transparent', fontFamily: 'Inter, sans-serif' }}
            value={emailText}
            onChange={e => setEmailText(e.target.value)}
          />
        ) : (
          <div className="p-4 text-sm text-slate-300 leading-relaxed whitespace-pre-line max-h-[300px] overflow-y-auto">
            {emailText.split('\n').map((line, i) =>
              i === 0
                ? <div key={i} className="font-semibold text-white mb-3">{line}</div>
                : <p key={i} className={line === '' ? 'h-3' : 'mb-1'}>{line}</p>
            )}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          id="btn-copy-email"
          onClick={handleCopy}
          className={`btn-secondary flex items-center gap-2 ${copied ? 'copy-success' : ''}`}
        >
          {copied
            ? <><CheckCheck size={14} className="text-green-400" /> <span className="text-green-400">Copied!</span></>
            : <><Copy size={14} /> Copy to Clipboard</>}
        </button>

        <button
          id="btn-edit-draft"
          onClick={() => setEditing(e => !e)}
          className={`btn-secondary flex items-center gap-2 ${editing ? 'border-purple-500/40 text-purple-400' : ''}`}
        >
          <Edit3 size={14} /> {editing ? 'Done Editing' : 'Edit Draft'}
        </button>

        <div className="relative ml-auto">
          <button
            id="btn-send-smtp"
            className="btn-primary flex items-center gap-2 text-sm py-2.5"
          >
            <Send size={14} /> Send via Hostinger SMTP
          </button>
          <button
            id="btn-smtp-info"
            onClick={() => setShowSmtpTooltip(v => !v)}
            className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-600 flex items-center justify-center hover:bg-blue-500 transition-colors"
          >
            <Info size={9} className="text-white" />
          </button>

          {showSmtpTooltip && (
            <div className="absolute bottom-full right-0 mb-2 w-56 rounded-xl p-3 z-50 text-xs text-slate-300 leading-relaxed shadow-xl"
              style={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.3)' }}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-semibold text-white">SMTP Configuration</span>
                <button onClick={() => setShowSmtpTooltip(false)}><X size={12} className="text-slate-500" /></button>
              </div>
              Connect your Hostinger email account to send pitches directly from your domain.
              <button id="btn-configure-smtp" className="mt-2 w-full py-1 rounded-lg text-blue-400 text-center block hover:text-blue-300 transition-colors"
                style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
                Configure SMTP →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────
// CENTRAL INPUT PANEL
// ─────────────────────────────────────────────────────────
function InputPanel({ onGenerate }) {
  const [url, setUrl] = useState('dubai-dental-clinic.com')
  const [service, setService] = useState('ai-chatbot')

  const services = [
    { value: 'ai-chatbot', label: 'AI Chatbot Implementation' },
    { value: 'website-redesign', label: 'Website Redesign' },
    { value: 'online-booking', label: 'Online Booking System' },
    { value: 'seo-package', label: 'SEO Optimization Package' },
    { value: 'ecommerce', label: 'E-Commerce Setup' },
    { value: 'crm', label: 'CRM Integration' },
  ]

  return (
    <div className="card-glow p-6 md:p-8">
      {/* Title */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 text-xs font-medium"
          style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)', color: '#818CF8' }}>
          <Sparkles size={12} />
          Powered by NovaStack AI
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight">
          Create a Personalized Outreach Pitch
          <span className="block text-gradient">in Seconds</span>
        </h1>
        <p className="text-slate-400 text-sm mt-2">Enter a prospect's website and let AI craft the perfect pitch for you.</p>
      </div>

      {/* Inputs */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        {/* URL input */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          <input
            id="input-website-url"
            type="text"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="Website URL to Analyze"
            className="input-field pl-10"
          />
        </div>

        {/* Service dropdown */}
        <div className="relative sm:w-64">
          <select
            id="select-service"
            value={service}
            onChange={e => setService(e.target.value)}
            className="select-field pr-10"
          >
            {services.map(s => (
              <option key={s.value} value={s.value} style={{ background: '#12121F' }}>{s.label}</option>
            ))}
          </select>
          <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
        </div>
      </div>

      {/* Generate button */}
      <button
        id="btn-generate-pitch"
        onClick={() => onGenerate(url, service)}
        className="btn-primary w-full py-4 text-base flex items-center justify-center gap-2"
      >
        <Zap size={18} fill="currentColor" />
        Generate Pitch
      </button>

      {/* Hint */}
      <p className="text-center text-xs text-slate-600 mt-3">
        Analysis takes ~8 seconds · Works with any business URL
      </p>
    </div>
  )
}

// ─────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────
export default function App() {
  const [phase, setPhase] = useState('idle') // idle | thinking | done

  const handleGenerate = (url, service) => {
    setPhase('thinking')
    setTimeout(() => {
      setPhase('done')
    }, 3200)
  }

  const handleSelectHistory = (item) => {
    setPhase('thinking')
    setTimeout(() => setPhase('done'), 2800)
  }

  return (
    <div className="bg-grid min-h-screen relative">
      {/* Additional light trail overlays */}
      <div className="fixed pointer-events-none z-0"
        style={{
          top: '30%', left: '50%',
          width: '600px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(99,102,241,0.04) 0%, transparent 70%)',
          transform: 'translate(-50%,-50%)'
        }} />

      <div className="relative z-10">
        <Header />

        <main className="max-w-[1600px] mx-auto px-4 md:px-6 py-6">
          <div className="flex gap-6">
            {/* Sidebar */}
            <div className="hidden xl:flex">
              <Sidebar onSelectHistory={handleSelectHistory} />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col gap-5 min-w-0">
              {/* Input panel */}
              <InputPanel onGenerate={handleGenerate} />

              {/* Output area */}
              {phase === 'thinking' && <ThinkingIndicator />}

              {phase === 'done' && (
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
                  {/* Analysis left: 2 cols */}
                  <div className="lg:col-span-2">
                    <AnalysisCard />
                  </div>
                  {/* Email draft right: 3 cols */}
                  <div className="lg:col-span-3">
                    <EmailDraftCard />
                  </div>
                </div>
              )}

              {/* Idle state placeholder */}
              {phase === 'idle' && (
                <div className="card p-8 text-center animate-fade-in-up">
                  <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))', border: '1px solid rgba(99,102,241,0.2)' }}>
                    <LayoutDashboard size={28} className="text-blue-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">Ready to Generate Your First Pitch</h3>
                  <p className="text-sm text-slate-500 max-w-sm mx-auto">
                    Enter a prospect's website URL above, select the service to pitch, and click Generate Pitch. Our AI will analyze the site and craft a personalized outreach email in seconds.
                  </p>
                  <div className="flex items-center justify-center gap-6 mt-6">
                    {[
                      { icon: Search, label: 'Website Analysis' },
                      { icon: Bot, label: 'AI Email Draft' },
                      { icon: Send, label: 'Direct Send' },
                    ].map(f => (
                      <div key={f.label} className="flex flex-col items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                          <f.icon size={18} className="text-blue-400" />
                        </div>
                        <span className="text-xs text-slate-500">{f.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
