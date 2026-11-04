import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, Mail, MapPin, Copy, Check, SendHorizontal } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, TERMINAL_COMMANDS } from '../data/portfolioData';
import { soundEngine } from '../utils/audio';

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export default function TerminalSection() {
  // Terminal State
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'ANTIGRAVITY RETRO WORKSTATION v5.0 [READY]' },
    { type: 'system', text: 'OPERATOR: SHRI KAVIN D K // SKCET ENGINEERING' },
    { type: 'system', text: 'Type "help" or click quick commands below to interrogate system.' },
  ]);
  const terminalEndRef = useRef(null);

  // Contact Form State
  const [form, setForm] = useState({ name: '', email: '', subject: 'Research Inquiry', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmissionSuccess, setTransmissionSuccess] = useState(false);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollTop = terminalEndRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    soundEngine.playKeypress();

    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const newEntries = [{ type: 'user', text: `shrikavin@workstation:~$ ${rawCmd}` }];

    if (cmd === 'uplink') {
      newEntries.push({
        type: 'response',
        text: '>> OPENING DIRECT CORRESPONDENCE DISPATCH TO shri.dk.kavin@gmail.com...',
      });
      setTimeout(() => {
        window.location.href = `mailto:${PERSONAL_INFO.email}?subject=Collaboration%20Inquiry%20via%20Portfolio&body=Hello%20Shri%20Kavin,%0D%0A%0D%0AI%20reviewed%20your%20portfolio...`;
      }, 500);
    } else if (TERMINAL_COMMANDS[cmd]) {
      TERMINAL_COMMANDS[cmd].forEach((line) => {
        newEntries.push({ type: 'response', text: line });
      });
    } else {
      newEntries.push({
        type: 'error',
        text: `Command not recognized: "${rawCmd}". Type "help" for valid workstation commands.`,
      });
    }

    setHistory((prev) => [...prev, ...newEntries]);
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    executeCommand(inputVal);
    setInputVal('');
  };

  const copyToClipboard = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    soundEngine.playClick();
    setIsTransmitting(true);

    setTimeout(() => {
      setIsTransmitting(false);
      setTransmissionSuccess(true);
      soundEngine.playSuccess();

      // Confetti Celebration
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F47721', '#FFD84A', '#2857F5', '#17130F', '#E83232'],
      });

      // Mailto Fallback
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        form.subject + ' - ' + form.name
      )}&body=${encodeURIComponent(
        `From: ${form.name} (${form.email})\n\n${form.message}`
      )}`;
      window.open(mailtoUrl, '_blank');

      setTimeout(() => {
        setTransmissionSuccess(false);
        setForm({ name: '', email: '', subject: 'Research Inquiry', message: '' });
      }, 5000);
    }, 800);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="min-h-screen relative flex flex-col justify-center px-4 sm:px-6 md:px-12 py-24 pointer-events-none"
    >
      <div className="w-full max-w-6xl mx-auto relative z-10 pointer-events-auto">
        
        {/* Section Header with User's Exact Requested Headline */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded bg-[#FFD84A] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F] text-[#17130F] text-xs font-mono font-bold mb-3 uppercase">
            <Terminal className="w-3.5 h-3.5 text-[#C94D12]" aria-hidden="true" />
            <span>06 // CORRESPONDENCE DESK & TERMINAL</span>
          </div>
          <h2
            id="contact-heading"
            className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-[#17130F] uppercase tracking-tight mb-3"
          >
            LET'S BUILD SOMETHING INTERESTING.
          </h2>
          <p className="font-serif italic text-lg sm:text-2xl text-stone-700 font-bold">
            "Have an idea, a project or an opportunity? Let's connect."
          </p>
        </div>

        {/* Main Grid: Vintage Workstation Terminal (Left) & Correspondence Desk (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 text-left">
          
          {/* Vintage Computer Workstation (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden flex flex-col h-[480px] sm:h-[520px] bg-[#17130F] border-3 border-[#17130F] shadow-[8px_8px_0px_#C94D12]">
            {/* Bezel Top Bar */}
            <div className="px-4 py-3 bg-[#241E18] border-b-2 border-[#17130F] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#E83232] border border-[#17130F]" aria-hidden="true" />
                <div className="w-3 h-3 rounded-full bg-[#FFD84A] border border-[#17130F]" aria-hidden="true" />
                <div className="w-3 h-3 rounded-full bg-[#10B981] border border-[#17130F]" aria-hidden="true" />
                <h3 className="font-mono text-xs text-[#FFF2DA] ml-2 font-bold tracking-wider">
                  ANTIGRAVITY // WORKSTATION-CONSOLE
                </h3>
              </div>
              <span className="font-mono text-[10px] text-[#FFD84A] bg-[#17130F] px-2 py-0.5 rounded border border-[#FFD84A]/40 font-bold">
                VT-100 EMULATOR
              </span>
            </div>

            {/* Quick Command Buttons */}
            <div className="px-4 py-2 bg-[#1C1713] border-b border-stone-800 flex flex-wrap gap-1.5 text-xs font-mono">
              <span className="text-[#F47721] text-[11px] self-center mr-1 font-bold">EXECUTE:</span>
              {['help', 'whoami', 'about', 'projects', 'skills', 'exp', 'certs', 'awards', 'uplink', 'clear'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => executeCommand(cmd)}
                  className="px-2 py-0.5 rounded bg-[#2A231C] text-[#FFD84A] border border-stone-700 hover:bg-[#F47721] hover:text-white transition-colors text-[11px] font-bold focus-visible:ring-2 focus-visible:ring-[#FFD84A] focus-visible:outline-none"
                  aria-label={`Execute command ${cmd}`}
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Output Log */}
            <div
              ref={terminalEndRef}
              className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-1.5 bg-[#120E0B] text-[#FFF2DA]"
              aria-live="polite"
            >
              {history.map((item, idx) => (
                <div
                  key={idx}
                  className={`${
                    item.type === 'user'
                      ? 'text-[#FFD84A] font-bold'
                      : item.type === 'error'
                      ? 'text-[#E83232] font-bold'
                      : item.type === 'system'
                      ? 'text-[#F47721] italic'
                      : 'text-stone-300'
                  }`}
                >
                  {item.text}
                </div>
              ))}
            </div>

            {/* Terminal Input Row */}
            <form
              onSubmit={handleTerminalSubmit}
              className="px-4 py-3 bg-[#241E18] border-t-2 border-[#17130F] flex items-center gap-2"
            >
              <label htmlFor="terminal-input" className="font-mono text-xs text-[#F47721] font-black shrink-0">
                shrikavin@matrix:~$
              </label>
              <input
                id="terminal-input"
                type="text"
                value={inputVal}
                onChange={(e) => {
                  soundEngine.playKeypress();
                  setInputVal(e.target.value);
                }}
                placeholder="Type 'uplink' or command..."
                className="flex-1 bg-transparent font-mono text-xs text-white placeholder:text-stone-500 focus:outline-none"
                aria-label="Terminal command input"
              />
              <button
                type="submit"
                className="p-1.5 rounded bg-[#F47721] text-white hover:bg-[#C94D12] transition-colors focus-visible:ring-2 focus-visible:ring-[#FFD84A] focus-visible:outline-none font-bold"
                aria-label="Send terminal command"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Retro Correspondence Desk (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Transmission Form Stationery Card */}
            <div className="retro-card p-6 sm:p-7 bg-[#FFF8ED] relative">
              {/* Corner Stamp */}
              <div className="absolute top-4 right-4 rubber-stamp-orange text-[9px] py-0.5">
                DIRECT INBOX
              </div>

              <h3 className="font-display font-black text-xl text-[#17130F] uppercase mb-1">
                Direct Dispatch
              </h3>
              <p className="text-xs text-stone-600 mb-4 font-mono">
                Dispatches transmission directly to Shri Kavin's inbox.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-3 font-mono text-xs">
                <div>
                  <label htmlFor="form-name" className="block text-[#17130F] text-[11px] mb-1 font-bold uppercase">YOUR NAME / CALLSIGN</label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Dr. Alex Mercer / Hiring Lead"
                    className="w-full px-3 py-2 rounded bg-white border-2 border-[#17130F] text-[#17130F] placeholder:text-stone-400 focus:outline-none focus:border-[#F47721] shadow-[2px_2px_0px_#17130F]"
                  />
                </div>

                <div>
                  <label htmlFor="form-email" className="block text-[#17130F] text-[11px] mb-1 font-bold uppercase">RETURN EMAIL</label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@organization.com"
                    className="w-full px-3 py-2 rounded bg-white border-2 border-[#17130F] text-[#17130F] placeholder:text-stone-400 focus:outline-none focus:border-[#F47721] shadow-[2px_2px_0px_#17130F]"
                  />
                </div>

                <div>
                  <label htmlFor="form-subject" className="block text-[#17130F] text-[11px] mb-1 font-bold uppercase">INQUIRY SPECTRUM</label>
                  <select
                    id="form-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3 py-2 rounded bg-white border-2 border-[#17130F] text-[#17130F] focus:outline-none focus:border-[#F47721] shadow-[2px_2px_0px_#17130F] font-bold"
                  >
                    <option value="AI Safety & Research Collaboration">AI Safety & Research Collaboration</option>
                    <option value="Internship / Engineering Opportunity">Internship / Full-time Role</option>
                    <option value="Technical Project Consultation">Technical Project Consultation</option>
                    <option value="General Technical Inquiry">General Technical Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="form-message" className="block text-[#17130F] text-[11px] mb-1 font-bold uppercase">MESSAGE PAYLOAD</label>
                  <textarea
                    id="form-message"
                    rows={3}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Detail research scope, timeline, or engineering objectives..."
                    className="w-full px-3 py-2 rounded bg-white border-2 border-[#17130F] text-[#17130F] placeholder:text-stone-400 focus:outline-none focus:border-[#F47721] shadow-[2px_2px_0px_#17130F] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isTransmitting}
                  className="retro-button w-full py-3 rounded-xl bg-[#F47721] text-white font-display text-xs font-black uppercase tracking-wider hover:bg-[#C94D12] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none"
                  aria-label="Transmit message to Shri Kavin"
                >
                  {isTransmitting ? (
                    <span>DISPATCHING MESSAGE...</span>
                  ) : transmissionSuccess ? (
                    <>
                      <Check className="w-4 h-4 text-[#FFF2DA]" aria-hidden="true" />
                      <span>DISPATCH TRANSMITTED</span>
                    </>
                  ) : (
                    <>
                      <SendHorizontal className="w-4 h-4" aria-hidden="true" />
                      <span>DISPATCH TRANSMISSION</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Direct Verified Contact Channels Card */}
            <div className="retro-card p-5 bg-white space-y-3 font-mono text-xs">
              
              {/* Email with Copy Action */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#FFF2DA] border-2 border-[#17130F] shadow-[2px_2px_0px_#17130F]">
                <div className="flex items-center gap-2.5 truncate">
                  <Mail className="w-4 h-4 text-[#C94D12] shrink-0" aria-hidden="true" />
                  <span className="text-[#17130F] font-bold truncate">{PERSONAL_INFO.email}</span>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="retro-button p-1.5 rounded bg-white text-[#17130F] hover:bg-[#FFD84A] transition-colors focus-visible:ring-2 focus-visible:ring-[#F47721] focus-visible:outline-none"
                  title="Copy Email to Clipboard"
                  aria-label="Copy Email Address"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                </button>
              </div>

              {/* LinkedIn & GitHub Links */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-button flex items-center justify-center gap-2 p-3 rounded-lg bg-white border-2 border-[#17130F] hover:bg-[#2857F5] hover:text-white text-[#17130F] transition-all focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none font-bold"
                  aria-label="Shri Kavin's LinkedIn Profile (opens in new tab)"
                >
                  <LinkedinIcon />
                  <span className="truncate">LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-button flex items-center justify-center gap-2 p-3 rounded-lg bg-white border-2 border-[#17130F] hover:bg-[#FFD84A] text-[#17130F] transition-all focus-visible:ring-2 focus-visible:ring-[#17130F] focus-visible:outline-none font-bold"
                  aria-label="Shri Kavin's GitHub Profile (opens in new tab)"
                >
                  <GithubIcon />
                  <span className="truncate">GitHub</span>
                </a>
              </div>

              {/* Location Stamp */}
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FFF8ED] border border-[#17130F] text-[#17130F] text-[11px] font-bold">
                <MapPin className="w-4 h-4 text-[#F47721] shrink-0" aria-hidden="true" />
                <span>{PERSONAL_INFO.location} ({PERSONAL_INFO.coordinates})</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
