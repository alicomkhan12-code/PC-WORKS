import { useState, FormEvent } from 'react';
import { Mail, Shield, CheckCircle, Scale, FileWarning, Info } from 'lucide-react';
import AdSenseUnit from '../components/AdSenseUnit';

// ==========================================
// 1. ABOUT US PAGE
// ==========================================
export function AboutPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      <section className="space-y-4">
        <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 flex items-center space-x-2">
          <Info className="h-7 w-7 text-indigo-500" />
          <span>About Us</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          Welcome to the <strong>PC Shortcuts & GTA Cheat Codes Hub</strong>. We are a passionate team of developers, productivity enthusiasts, and lifelong gamers dedicated to building the most responsive, clean, and complete shortcuts repository on the web.
        </p>
      </section>

      <AdSenseUnit slot="header" />

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 bg-white dark:bg-slate-900/40">
          <h3 className="font-bold text-slate-800 dark:text-slate-100">Our Mission</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Searching for keys shouldn't be a bloated experience filled with popups and broken layouts. We built this directory with a mobile-first focus: fully lightning fast, optimized for standard keyboard layouts, and 100% free of invasive trackers.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 bg-white dark:bg-slate-900/40">
          <h3 className="font-bold text-slate-800 dark:text-slate-100">Gaming & Power Use</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Whether you are typing macros to write reports safely, surfing with Chrome hotkeys, or triggering retro tanks in Grand Theft Auto Vice City, our visual copy-to-clipboard cards reduce frictional search times so you can play and work at maximum efficiency.
          </p>
        </div>
      </section>

      <AdSenseUnit slot="in-content" />
    </div>
  );
}

// ==========================================
// 2. CONTACT US PAGE
// ==========================================
export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);

    // Simulate reliable submitting action
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto pb-16">
      <section className="space-y-3">
        <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 flex items-center space-x-2">
          <Mail className="h-7 w-7 text-indigo-505" />
          <span>Contact Us</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Have an updated cheat code to share, detected a typo in a PC shortcut combo, or have feedback about Google AdSense blocks? Get in touch with us below!
        </p>
      </section>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center space-y-4">
          <div className="mx-auto h-12 w-12 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-500">
            <CheckCircle className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Message Dispatched Successfully</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Thank you for writing. Our gaming community moderators usually check reports and reply back to legitimate inquiries within 24 to 48 hours.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-xs font-bold text-indigo-500 hover:underline pt-2 inline-block"
          >
            Send another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase font-mono">Your Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Niko Bellic"
                className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-2 px-3 text-xs dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase font-mono">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="niko@libertycity.com"
                className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-2 px-3 text-xs dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase font-mono">Subject Matter</label>
            <input
              type="text"
              value={form.subject}
              onChange={e => setForm({ ...form, subject: e.target.value })}
              placeholder="e.g. Broken GTA 5 Buzzard helicoptor button string"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-2 px-3 text-xs dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold tracking-wider text-slate-400 uppercase font-mono">Detailed Messages</label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              placeholder="What keyboard hotkey or cheat input would you like to review?"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-2.5 px-3 text-xs dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white font-bold py-2.5 text-xs transition-colors shadow-md shadow-indigo-600/10 flex items-center justify-center space-x-2 disabled:opacity-50 select-none cursor-pointer"
          >
            {loading ? (
              <span>Polishing packets...</span>
            ) : (
              <span>Transmit Message</span>
            )}
          </button>
        </form>
      )}

      <AdSenseUnit slot="sidebar" />
    </div>
  );
}

// ==========================================
// 3. PRIVACY POLICY
// ==========================================
export function PrivacyPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      <section className="space-y-3">
        <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 flex items-center space-x-2">
          <Shield className="h-7 w-7 text-indigo-500" />
          <span>Privacy Policy</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono">Last Updated: June 20, 2026</p>
      </section>

      <AdSenseUnit slot="header" />

      <div className="text-sm text-slate-500 dark:text-slate-401 space-y-4 leading-relaxed bg-white dark:bg-slate-900/20 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">1. Information Collect Rules</h3>
        <p>
          At PC Shortcuts & GTA Cheat Codes Hub, the privacy of our visitors is of extreme importance to us. This privacy policy document outlines the types of personal information received and collected by our framework and how it is used. We do not require account creation and we store your favorited shortcut list items entirely client-side using standard HTML5 <strong>localStorage</strong>. Your bookmarks are never synced to secondary servers.
        </p>

        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">2. Log Files & Analytics</h3>
        <p>
          Like many other Web sites, we make use of log files. The information inside the log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamp, referring/exit pages, and number of clicks to analyze trends, administer the site, track user’s movement around the site, and gather demographic information. IP addresses and other such information are not linked to any information that is personally identifiable.
        </p>

        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">3. Google DoubleClick DART Cookies & AdSense Ads</h3>
        <p>
          We employ third-party advertising vendors, including Google AdSense, to serve ads when you visit our website. These companies may use cookies, web beacons, or DART cookies to serve ads based on your prior visits to this website or other sites on the Internet.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visit to our sites and/or other sites on the Internet.</li>
          <li>Users may opt-out of personalized advertising by visiting external Google Ads Settings panel links.</li>
        </ul>

        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">4. CCPA & GDPR Legal Compliance rights</h3>
        <p>
          If you are visiting from the European Economic Area (EEA) or California (CCPA), you retain the right to restrict third-party behavioral cookie profiling. You can completely configure cookie permissions within your web browser settings to block advertising telemetry.
        </p>
      </div>

      <AdSenseUnit slot="in-content" />
    </div>
  );
}

// ==========================================
// 4. TERMS & CONDITIONS
// ==========================================
export function TermsPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      <section className="space-y-3">
        <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 flex items-center space-x-2">
          <Scale className="h-7 w-7 text-indigo-500" />
          <span>Terms & Conditions</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono">Effective: June 20, 2026</p>
      </section>

      <AdSenseUnit slot="header" />

      <div className="text-sm text-slate-500 dark:text-slate-401 space-y-4 leading-relaxed bg-white dark:bg-slate-900/20 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
        <p>
          Please read these Terms & Conditions carefully before using our responsive single-page portal. By accessing, bookmarking, or sharing shortcut items hosted on our website, you agree to comply with standard service guidelines.
        </p>

        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">1. Allowed Intellectual Resource Usage</h3>
        <p>
          This website is a completely free, fan-made productivity index resource. You are permitted to view, bookmark, and copy text cheat triggers directly for personal, offline gaming or business software work streams. Re-bundling our aggregate shortcuts list and selling them or hosting scrapers on secondary platforms is strictly prohibited.
        </p>

        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">2. Disclaimer of Liabilities</h3>
        <p>
          Under no circumstances shall our website or moderators be held legally responsible for any dynamic loss of in-game save files, locked game consoles, or physical operating system problems induced by inputting keyboard hotkey patterns or phone dials on personal rigs or consoles. You trigger cheats at your own exclusive risk.
        </p>
      </div>
    </div>
  );
}

// ==========================================
// 5. DISCLAIMER
// ==========================================
export function DisclaimerPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      <section className="space-y-3">
        <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 flex items-center space-x-2">
          <FileWarning className="h-7 w-7 text-indigo-505" />
          <span>Disclaimer</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono">Published: June 20, 2026</p>
      </section>

      <AdSenseUnit slot="header" />

      <div className="text-sm text-slate-500 dark:text-slate-401 space-y-4 leading-relaxed bg-white dark:bg-slate-900/20 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
        <p className="font-semibold text-slate-700 dark:text-slate-200">
          This website is purely an unofficial, fan-made instructional directory. We hold no legal affiliations with Rockstar Games, Rockstar North, Take-Two Interactive, Microsoft Corporation, Google LLC, or Apple Inc.
        </p>
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">1. Trademarks Reserved</h3>
        <p>
          All Grand Theft Auto, GTA V, GTA Vice City, GTA IV titles, icons, symbols, and descriptions are registered trademarks held exclusively by Rockstar Games / Take-Two Interactive. Standard Windows, MS Document, and Browser shortcuts remain properties of Microsoft Corporation and respective internet software developers. Mention of trademarks is strictly under legal fair-use doctrine for instructional reference and educational game assistance.
        </p>
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">2. Reliability of Information</h3>
        <p>
          While we check and test each single combination before upload, we can make no absolute guarantees regarding keyboard layout differences (ISO vs ANSI) or regional game editions changing standard cheat reactions on consoles.
        </p>
      </div>
    </div>
  );
}
