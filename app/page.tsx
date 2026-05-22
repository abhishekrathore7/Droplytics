import Link from 'next/link';
import { BarChart3, Zap, Brain, MessageSquare, Download, Shield, ArrowRight, CheckCircle } from 'lucide-react';
import { DashboardPreview } from '@/components/DashboardPreview';
import { Analytics } from "@vercel/analytics/next"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Nav */}
      <nav className="border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white/80 dark:bg-gray-950/80 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center gap-4">
          <div className="flex items-center gap-2 font-semibold text-lg">
            <div className="w-2 h-2 rounded-full bg-indigo-500" />
            Droplytics
          </div>
          <div className="flex-1" />
          <Link href="/auth/login" className="text-sm text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">Log in</Link>
          <Link href="/auth/signup" className="text-sm bg-indigo-600 text-white px-4 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors">Get started free</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-600 bg-indigo-50 dark:bg-indigo-950 px-3 py-1 rounded-full mb-6 border border-indigo-100 dark:border-indigo-900">
          <Zap size={11} /> AI-Powered CSV Analytics
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-5 leading-tight">
          Drag a CSV.<br />Get insights in seconds.
        </h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          AI-powered analytics for spreadsheets, exports, and messy business data. No setup. No SQL. Just answers.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/auth/signup" className="bg-indigo-600 text-white px-7 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2 text-base">
            Start for free <ArrowRight size={16} />
          </Link>
          <Link href="/dashboard" className="text-gray-600 dark:text-gray-300 px-6 py-3 rounded-xl font-medium border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-base">
            View demo
          </Link>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="max-w-5xl mx-auto px-6 mb-24">
        <DashboardPreview />
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Everything you need to understand your data</h2>
          <p className="text-gray-500 dark:text-gray-400">From upload to insight in under 10 seconds.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: 'Instant Analysis', desc: 'Upload any CSV and get automatic schema detection, KPI cards, and charts generated in seconds.' },
            { icon: Brain, title: 'AI Insights', desc: 'Claude AI generates business-style insights: trends, anomalies, top performers, and patterns.' },
            { icon: MessageSquare, title: 'Natural Language Chat', desc: 'Ask questions about your data in plain English. "Which month had the highest revenue?"' },
            { icon: BarChart3, title: 'Smart Charts', desc: 'Automatically generates the right chart type — bar, line, scatter, pie — for your data.' },
            { icon: Download, title: 'Export Everything', desc: 'Export charts as PNG, insights as PDF, or cleaned data as CSV in one click.' },
            { icon: Shield, title: 'Private & Secure', desc: 'Your data stays on your machine during analysis. Only summaries are sent to the AI.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center mb-4">
                <Icon size={18} className="text-indigo-600" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Simple pricing</h2>
          <p className="text-gray-500 dark:text-gray-400">Start free. Scale as you grow.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            {
              name: 'Free', price: '$0', period: 'forever',
              features: ['5 datasets / month', 'Basic charts', 'AI insights (limited)', 'CSV export'],
              cta: 'Get started', primary: false,
            },
            {
              name: 'Pro', price: '$19', period: 'per month',
              features: ['Unlimited datasets', 'All chart types', 'Unlimited AI insights', 'AI Chat', 'PDF export', 'Dataset history'],
              cta: 'Start free trial', primary: true,
            },
          ].map((plan) => (
            <div key={plan.name} className={`p-6 rounded-xl border ${plan.primary ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30' : 'border-gray-200 dark:border-gray-800'}`}>
              <div className="font-semibold text-gray-900 dark:text-white mb-1">{plan.name}</div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{plan.price}</div>
              <div className="text-sm text-gray-500 mb-6">{plan.period}</div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle size={14} className="text-indigo-500 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup" className={`block text-center py-2.5 rounded-lg font-medium text-sm transition-colors ${plan.primary ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            { q: 'What file formats are supported?', a: 'Currently CSV files. Support for Excel (.xlsx) and JSON is coming soon.' },
            { q: 'Is my data stored on your servers?', a: 'CSV data is parsed in your browser. Only statistical summaries are sent to the AI — never your raw data rows.' },
            { q: 'Do I need an API key?', a: 'Droplytics uses your own Anthropic API key for AI features, so you pay only for what you use.' },
            { q: 'What size CSV files are supported?', a: 'Up to 50MB or ~500,000 rows. Larger files use chunked parsing for performance.' },
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-gray-100 dark:border-gray-800 pb-6">
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">{q}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to understand your data?</h2>
        <p className="text-indigo-200 mb-8">Join thousands of analysts, founders, and data teams.</p>
        <Link href="/auth/signup" className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors inline-flex items-center gap-2">
          Get started free <ArrowRight size={16} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" /> Droplytics
          </div>
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} Droplytics. All rights reserved.</p>
        </div>
      </footer>

      <Analytics />
    </div>
  );
}
