import Link from "next/link";
import { Bot, BarChart3, TrendingUp, Users, Briefcase, DollarSign } from "lucide-react";

export default function AnalyticsPage() {
  const bars = [35, 48, 42, 60, 72, 68, 85, 91, 78, 96, 110, 125];

  return (
    <main className="min-h-screen bg-[#05070D] text-white flex">
      <aside className="w-72 border-r border-white/10 bg-[#070A12] p-6 hidden lg:block">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Bot size={20} />
          </div>
          <div>
            <p className="font-bold text-lg">ORYVE AI</p>
            <p className="text-xs text-white/40">Analytics Center</p>
          </div>
        </div>

        <nav className="space-y-2 text-sm">
          {["Overview", "Leads", "Projects", "Estimates", "Analytics", "Settings"].map((item) => (
            <Link
              key={item}
              href={item === "Overview" ? "/dashboard" : `/${item.toLowerCase()}`}
              className={`block rounded-xl px-4 py-3 ${
                item === "Analytics"
                  ? "bg-blue-600 text-white"
                  : "text-white/60 hover:bg-white/5"
              }`}
            >
              {item}
            </Link>
          ))}
        </nav>
      </aside>

      <section className="flex-1 p-8">
        <div>
          <p className="text-blue-400 text-sm">ORYVE OPS</p>
          <h1 className="text-4xl font-bold mt-1">Analytics</h1>
        </div>

        <div className="grid md:grid-cols-4 gap-5 mt-8">
          {[
            ["Revenue", "$1.25M", DollarSign],
            ["Conversion", "18.4%", TrendingUp],
            ["Active Leads", "342", Users],
            ["Projects", "28", Briefcase],
          ].map(([label, value, Icon]: any) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex justify-between">
                <p className="text-white/50">{label}</p>
                <Icon size={20} className="text-blue-400" />
              </div>
              <p className="text-3xl font-bold mt-4">{value}</p>
              <p className="text-green-400 text-sm mt-2">+12.5% vs last month</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mt-8">
          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Revenue Growth</h2>
              <span className="text-blue-400 text-sm">2026</span>
            </div>

            <div className="h-80 mt-8 rounded-xl border border-white/10 bg-gradient-to-t from-blue-600/20 to-transparent flex items-end gap-3 p-5">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-lg bg-blue-500/80"
                    style={{ height: `${h * 2}px` }}
                  />
                  <span className="text-[10px] text-white/35">{i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-semibold">AI Recommendations</h2>

            <div className="mt-5 space-y-3">
              {[
                "Увеличить скорость ответа на новые заявки.",
                "Сфокусироваться на проектах от $20k+.",
                "Автоматизировать повторные follow-up.",
                "Оптимизировать загрузку техники по пятницам.",
              ].map((text) => (
                <div key={text} className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white/70">
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {[
            ["Lead Sources", "Telegram 42% / Website 31% / Calls 27%"],
            ["Best Segment", "Строительные компании с бюджетом $15k+"],
            ["Risk Alert", "3 проекта могут выйти за сроки"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <BarChart3 className="text-blue-400" />
              <h3 className="text-xl font-semibold mt-4">{title}</h3>
              <p className="text-white/60 mt-2">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}