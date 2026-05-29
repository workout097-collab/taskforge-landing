'use client';
import { useState } from 'react';

export default function Home() {
  const [lang, setLang] = useState<'ua' | 'en'>('ua');

  const t = {
    ua: {
      hero: { title: 'Контролюй свої фінанси', span: 'фінанси', subtitle: 'не виходячи з Telegram', desc: 'Голосові витрати • AI-аналітика • Цілі • Бюджет • Задачі • Підписки', try: 'Спробувати безкоштовно', features: 'Всі функції' },
      stats: { users: 'активних користувачів', satisfaction: 'задоволених', free: 'безкоштовного Premium', always: 'Доступний завжди', charts: 'Графіки та аналітика', premium: 'Premium підписка', pdf: 'PDF звіти' },
      featuresTitle: 'Що вміє TaskForge AI',
      featuresSubtitle: 'Всі інструменти для контролю фінансів в одному місці',
      expense: 'зберігає витрати, статистика, аналітика',
      analytics: 'графіки та аналіз витрат',
      goals: 'став ціль і слідкуй за прогресом',
      budget: 'місячний бюджет та контроль лімітів',
      subscriptions: 'відстеження підписок та регулярних платежів',
      tasks: 'вбудований таск-менеджер',
      techTitle: 'Технології',
      forDevs: 'Для розробників',
      forDevsDesc: 'Готовий SaaS продукт з відкритим кодом. Docker, SQLite, async aiogram.',
      forEnt: 'Для підприємців',
      forEntDesc: 'Готовий MVP для запуску власного фінансового бота з монетизацією.',
      ctaTitle: 'Почни контролювати фінанси',
      ctaSub: '7 днів Premium безкоштовно',
      ctaBtn: 'Відкрити бота →',
      footer: 'Контролюй свої фінанси з Telegram.'
    },
    en: {
      hero: { title: 'Control your', span: 'finances', subtitle: 'without leaving Telegram', desc: 'Voice expenses • AI analytics • Goals • Budget • Tasks • Subscriptions', try: 'Try for free', features: 'All features' },
      stats: { users: 'active users', satisfaction: 'satisfied', free: 'days free Premium', always: 'Always available', charts: 'Charts & analytics', premium: 'Premium subscription', pdf: 'PDF reports' },
      featuresTitle: 'What TaskForge AI can do',
      featuresSubtitle: 'All financial management tools in one place',
      expense: 'saves expenses, statistics, analytics',
      analytics: 'charts and expense analysis',
      goals: 'set a goal and track your progress',
      budget: 'monthly budget and limit control',
      subscriptions: 'track subscriptions and recurring payments',
      tasks: 'built-in task manager',
      techTitle: 'Technologies',
      forDevs: 'For Developers',
      forDevsDesc: 'Ready-made SaaS product with open source code. Docker, SQLite, async aiogram.',
      forEnt: 'For Entrepreneurs',
      forEntDesc: 'Ready-made MVP to launch your own financial bot with monetization.',
      ctaTitle: 'Start controlling your finances',
      ctaSub: '7 days Premium free',
      ctaBtn: 'Open bot →',
      footer: 'Control your finances with Telegram.'
    }
  };

  const content = t[lang as keyof typeof t];

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">
      <div className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[140px]" />
      <div className="absolute bottom-[-200px] right-[-150px] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[140px]" />

      <nav className="relative z-20 flex items-center justify-between px-8 py-6">
        <h2 className="text-2xl font-black tracking-tight">TaskForge AI</h2>
        <div className="flex gap-3 items-center">
          <button onClick={() => setLang('ua')} className={`px-3 py-1.5 text-sm font-medium rounded-lg transition ${lang === 'ua' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'}`}>UA</button>
          <button onClick={() => setLang('en')} className={`px-3 py-1.5 text-sm font-medium rounded-lg transition ${lang === 'en' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'}`}>EN</button>
          <a href="https://t.me/taskforge_ai_bot" target="_blank" className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition">Try now</a>
        </div>
      </nav>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-2 mb-6">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm text-zinc-300">24/7 on Telegram</span>
        </div>
        <h1 className="text-6xl md:text-7xl font-bold">
          {content.hero.title} <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">{content.hero.span}</span>,<br />
          {content.hero.subtitle}
        </h1>
        <p className="text-zinc-400 text-xl mt-6 max-w-2xl mx-auto">{content.hero.desc}</p>
        <div className="mt-10 flex gap-4 justify-center">
          <a href="https://t.me/taskforge_ai_bot" target="_blank" className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition shadow-lg shadow-green-500/30">{content.hero.try}</a>
          <a href="#features" className="border border-zinc-700 px-8 py-4 rounded-2xl hover:bg-zinc-900 transition">{content.hero.features}</a>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto px-6 py-16">
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 text-center"><div className="text-3xl font-bold text-green-400">24/7</div><div className="text-zinc-400 text-sm mt-1">{content.stats.always}</div></div>
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 text-center"><div className="text-3xl font-bold text-blue-400">📊</div><div className="text-zinc-400 text-sm mt-1">{content.stats.charts}</div></div>
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 text-center"><div className="text-3xl font-bold text-green-400">💎</div><div className="text-zinc-400 text-sm mt-1">{content.stats.premium}</div></div>
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 text-center"><div className="text-3xl font-bold text-blue-400">📄</div><div className="text-zinc-400 text-sm mt-1">{content.stats.pdf}</div></div>
      </div>

      <section id="features" className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">{content.featuresTitle}</h2>
        <p className="text-zinc-400 text-center text-xl mb-16">{content.featuresSubtitle}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 hover:border-green-500/50 transition">
            <div className="text-2xl mb-3">💸</div>
            <h3 className="text-xl font-bold mb-2">Expense Tracker</h3>
            <p className="text-zinc-400 text-sm">/add Food 300, /add Taxi 25 — {content.expense}</p>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 hover:border-blue-500/50 transition">
            <div className="text-2xl mb-3">📊</div>
            <h3 className="text-xl font-bold mb-2">Analytics</h3>
            <p className="text-zinc-400 text-sm">/stats, /chart, /insights, /warnings, /month — {content.analytics}</p>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 hover:border-green-500/50 transition">
            <div className="text-2xl mb-3">🎯</div>
            <h3 className="text-xl font-bold mb-2">Goals System</h3>
            <p className="text-zinc-400 text-sm">/goal 10000 MacBook — {content.goals}</p>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 hover:border-blue-500/50 transition">
            <div className="text-2xl mb-3">💰</div>
            <h3 className="text-xl font-bold mb-2">Budget System</h3>
            <p className="text-zinc-400 text-sm">/budget 5000, /budget_status — {content.budget}</p>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 hover:border-green-500/50 transition">
            <div className="text-2xl mb-3">📦</div>
            <h3 className="text-xl font-bold mb-2">Subscription Tracker</h3>
            <p className="text-zinc-400 text-sm">/subscribe Netflix 40 — {content.subscriptions}</p>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 hover:border-blue-500/50 transition">
            <div className="text-2xl mb-3">✅</div>
            <h3 className="text-xl font-bold mb-2">Task System</h3>
            <p className="text-zinc-400 text-sm">/task Buy milk, /tasks, /done 1 — {content.tasks}</p>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">⚡ {content.techTitle}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['Python', 'Aiogram', 'SQLite', 'Matplotlib', 'ReportLab', 'Docker'].map(tech => <span key={tech} className="bg-zinc-800 px-4 py-2 rounded-full text-sm text-zinc-300">{tech}</span>)}
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 text-center">
            <div className="text-4xl mb-4">👨‍💻</div>
            <h3 className="text-2xl font-bold mb-3">{content.forDevs}</h3>
            <p className="text-zinc-400">{content.forDevsDesc}</p>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 text-center">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-3">{content.forEnt}</h3>
            <p className="text-zinc-400">{content.forEntDesc}</p>
          </div>
        </div>
      </section>

      <div className="relative z-10 text-center py-20 px-6">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/30 rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-4">{content.ctaTitle}</h2>
          <p className="text-zinc-400 text-xl mb-8">{content.ctaSub}</p>
          <a href="https://t.me/taskforge_ai_bot" target="_blank" className="inline-block bg-gradient-to-r from-green-600 to-blue-600 text-white px-10 py-4 rounded-2xl font-semibold hover:scale-105 transition shadow-lg shadow-green-500/30">{content.ctaBtn}</a>
        </div>
      </div>

      <footer className="relative z-10 text-center py-10 text-zinc-500 text-sm border-t border-zinc-800">
        © 2025 TaskForge AI. {content.footer}
      </footer>
    </main>
  );
}