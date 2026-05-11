import { ArrowRight, Bot, BarChart3, Workflow, FileText, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#05070D] text-white">
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Zap size={20} />
          </div>
          <span className="text-xl font-bold tracking-wide">ORYVE AI</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <span>Platform</span>
          <span>Solutions</span>
          <span>Pricing</span>
          <span>About</span>
        </div>

        <button className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-medium hover:bg-blue-500">
          Book Demo
        </button>
      </nav>

      <section className="grid lg:grid-cols-2 gap-10 px-8 py-20 max-w-7xl mx-auto items-center">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            AI-powered operations
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Autonomous Infrastructure For Modern Business
          </h1>

          <p className="mt-6 text-lg text-white/65 max-w-xl">
            ORYVE AI автоматизирует заявки, сметы, CRM, документы и аналитику
            для строительных и сервисных компаний.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="rounded-xl bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500">
              Book Demo
            </button>

            <button className="rounded-xl border border-white/15 px-6 py-3 font-medium text-white/80 hover:bg-white/5 flex items-center gap-2">
              Explore Platform <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-blue-900/30">
          <div className="rounded-2xl bg-[#0B1020] border border-white/10 p-5">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-white/50 text-sm">ORYVE OPS</p>
                <h2 className="text-2xl font-semibold">Dashboard</h2>
              </div>
              <div className="h-3 w-3 rounded-full bg-green-400"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ["Revenue", "$1,250,000"],
                ["Leads", "342"],
                ["Projects", "28"],
                ["Profit", "$215,000"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <p className="text-white/50 text-sm">{label}</p>
                  <p className="mt-2 text-2xl font-bold">{value}</p>
                  <p className="mt-1 text-green-400 text-sm">+12.5%</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-white/[0.04] border border-white/10 p-5">
              <p className="text-sm text-white/50 mb-4">AI Insights</p>
              <div className="space-y-3">
                <p className="rounded-xl bg-blue-500/10 border border-blue-500/20 p-3 text-sm">
                  Lead conversion improved 21% this week.
                </p>
                <p className="rounded-xl bg-white/[0.04] border border-white/10 p-3 text-sm">
                  Estimate turnaround time decreased by 34%.
                </p>
                <p className="rounded-xl bg-white/[0.04] border border-white/10 p-3 text-sm">
                  Project #2304 is at risk of delay.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 pb-20 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center">One intelligent operational platform.</h2>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {[
            [Bot, "AI Dispatch", "AI принимает заявки и квалифицирует клиентов."],
            [Users, "CRM", "Лиды, клиенты, проекты и статусы в одной системе."],
            [BarChart3, "Analytics", "Выручка, конверсия, загрузка и прибыль."],
            [FileText, "Documents", "Сметы, КП, договоры и счета."],
            [Workflow, "Automation", "Автоматические уведомления и процессы."],
            [Zap, "AI Estimates", "AI помогает считать стоимость и формировать предложение."],
          ].map(([Icon, title, text]: any) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <Icon className="text-blue-400" />
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-white/55">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}