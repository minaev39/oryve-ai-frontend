import Link from "next/link";
import {
  BarChart3,
  Bell,
  Bot,
  Briefcase,
  FileText,
  Home,
  Search,
  Settings,
  Users,
  Wallet,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#05070D] text-white flex">
      <aside className="w-72 border-r border-white/10 bg-[#070A12] p-6 hidden lg:block">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Bot size={20} />
          </div>
          <div>
            <p className="font-bold text-lg">ORYVE AI</p>
            <p className="text-xs text-white/40">Operational System</p>
          </div>
        </div>

        <nav className="space-y-2 text-sm">
          {[
  [Home, "Overview", "/dashboard"],
  [Users, "Leads", "/leads"],
  [Briefcase, "Projects", "/projects"],
  [FileText, "Estimates", "/estimates"],
  [BarChart3, "Analytics", "/analytics"],
  [Settings, "Settings", "/settings"],
].map(([Icon, label, href]: any, index) => (
  <Link
    key={label}
    href={href}
    className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
      index === 0
        ? "bg-blue-600 text-white"
        : "text-white/60 hover:bg-white/5"
    }`}
  >
    <Icon size={18} />
    {label}
  </Link>
))}
        </nav>
      </aside>

      <section className="flex-1">
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-8">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 w-96">
            <Search size={18} className="text-white/40" />
            <span className="text-white/40 text-sm">Search anything...</span>
          </div>

          <div className="flex items-center gap-4">
            <Bell className="text-white/60" size={20} />
            <div className="h-9 w-9 rounded-full bg-blue-600" />
          </div>
        </header>

        <div className="p-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-blue-400 text-sm">ORYVE OPS</p>
              <h1 className="text-4xl font-bold mt-1">Dashboard</h1>
            </div>
            <p className="text-white/40 text-sm">May 12 — May 19, 2026</p>
          </div>

          <div className="grid md:grid-cols-4 gap-5 mt-8">
            {[
              ["Revenue", "$1,250,000", "+12.5%", Wallet],
              ["Profit", "$215,000", "+8.2%", BarChart3],
              ["Leads", "342", "+15.3%", Users],
              ["Projects", "28", "+7.1%", Briefcase],
            ].map(([label, value, growth, Icon]: any) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-white/50">{label}</p>
                  <div className="h-10 w-10 rounded-xl bg-blue-600/20 flex items-center justify-center">
                    <Icon size={20} className="text-blue-400" />
                  </div>
                </div>
                <p className="text-3xl font-bold mt-4">{value}</p>
                <p className="text-green-400 text-sm mt-2">{growth} vs last week</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-5 mt-6">
            <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Revenue Overview</h2>
                <span className="text-sm text-blue-400">Weekly</span>
              </div>

              <div className="h-72 mt-6 rounded-xl bg-gradient-to-t from-blue-600/20 to-transparent border border-white/10 flex items-end gap-3 p-5">
                {[30, 45, 38, 60, 55, 80, 74, 92, 100, 125].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-lg bg-blue-500/70"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-xl font-semibold">AI Insights</h2>

              <div className="mt-5 space-y-3">
                {[
                  "Конверсия лидов выросла на 21%.",
                  "Время подготовки смет снизилось на 34%.",
                  "Проект #2304 может задержаться.",
                  "3 лида имеют высокий потенциал сделки.",
                ].map((text) => (
                  <div
                    key={text}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white/70"
                  >
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 mt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-xl font-semibold">Lead Pipeline</h2>

              <div className="mt-6 space-y-4">
                {[
                  ["New", 68],
                  ["Qualified", 45],
                  ["Estimate Sent", 23],
                  ["Won", 9],
                ].map(([label, value]: any) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm text-white/60">
                      <span>{label}</span>
                      <span>{value}</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-white/10">
                      <div
                        className="h-2 rounded-full bg-blue-500"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-xl font-semibold">Recent Activity</h2>

              <div className="mt-5 space-y-4 text-sm">
                {[
                  "AI создал смету для проекта #2307",
                  "Новая заявка из Telegram",
                  "Получена оплата от Summit Group",
                  "Проект #2304 обновлен",
                ].map((item) => (
                  <div key={item} className="flex justify-between gap-4">
                    <span className="text-white/70">{item}</span>
                    <span className="text-white/30">2 мин</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-xl font-semibold">Tasks</h2>

              <div className="mt-5 space-y-3 text-sm text-white/70">
                <p>□ Связаться с Northline</p>
                <p>□ Проверить смету #2305</p>
                <p>□ Подготовить КП для Everest</p>
                <p>□ Назначить демо-звонок</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}