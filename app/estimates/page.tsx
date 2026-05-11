import Link from "next/link";
import { Bot, Calculator, FileText, Send, Download, Sparkles } from "lucide-react";

const estimates = [
  {
    project: "Демонтаж склада",
    client: "Summit Contractors",
    labor: "$15,000",
    equipment: "$8,500",
    materials: "$6,500",
    transport: "$2,000",
    total: "$32,000",
    status: "Ready",
  },
  {
    project: "Аренда экскаватора",
    client: "Northline Build",
    labor: "$2,000",
    equipment: "$8,000",
    materials: "$0",
    transport: "$2,000",
    total: "$12,000",
    status: "Draft",
  },
];

export default function EstimatesPage() {
  return (
    <main className="min-h-screen bg-[#05070D] text-white flex">
      <aside className="w-72 border-r border-white/10 bg-[#070A12] p-6 hidden lg:block">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Bot size={20} />
          </div>
          <div>
            <p className="font-bold text-lg">ORYVE AI</p>
            <p className="text-xs text-white/40">Estimate Engine</p>
          </div>
        </div>

        <nav className="space-y-2 text-sm">
  {[
    ["Overview", "/dashboard"],
    ["Leads", "/leads"],
    ["Projects", "/projects"],
    ["Estimates", "/estimates"],
    ["Analytics", "/analytics"],
  ].map(([item, href]) => (
    <Link
      key={item}
      href={href}
      className={`block rounded-xl px-4 py-3 ${
        item === "Estimates"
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
        <div className="flex justify-between items-center">
          <div>
            <p className="text-blue-400 text-sm">ORYVE OPS</p>
            <h1 className="text-4xl font-bold mt-1">Estimates</h1>
          </div>

          <button className="rounded-xl bg-blue-600 px-5 py-3 font-medium hover:bg-blue-500 flex items-center gap-2">
            <Sparkles size={18} />
            Generate Estimate
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-5 mt-8">
          {[
            ["Total Estimates", "48", FileText],
            ["AI Generated", "31", Sparkles],
            ["Sent to Clients", "22", Send],
            ["Avg Value", "$18,700", Calculator],
          ].map(([label, value, Icon]: any) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex justify-between">
                <p className="text-white/50">{label}</p>
                <Icon size={20} className="text-blue-400" />
              </div>
              <p className="text-3xl font-bold mt-4">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          {estimates.map((estimate) => (
            <div key={estimate.project} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">{estimate.project}</h2>
                  <p className="text-white/45 mt-1">{estimate.client}</p>
                </div>

                <span className="rounded-full bg-blue-600/20 text-blue-300 px-3 py-1 text-xs h-fit">
                  {estimate.status}
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/45">Работы</span>
                  <span>{estimate.labor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Техника</span>
                  <span>{estimate.equipment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Материалы</span>
                  <span>{estimate.materials}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Транспорт</span>
                  <span>{estimate.transport}</span>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5 flex justify-between items-center">
                <span className="text-white/45">Итого</span>
                <span className="text-3xl font-bold text-green-400">{estimate.total}</span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button className="rounded-xl bg-blue-600 py-3 font-medium hover:bg-blue-500 flex justify-center items-center gap-2">
                  <Send size={18} />
                  Send
                </button>
                <button className="rounded-xl border border-white/10 py-3 font-medium hover:bg-white/5 flex justify-center items-center gap-2">
                  <Download size={18} />
                  PDF
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-6">
          <h2 className="text-xl font-semibold">AI Estimate Summary</h2>
          <p className="mt-3 text-white/70">
            AI рекомендует увеличить стоимость транспортировки на 8–12% по проекту “Демонтаж склада”, так как расстояние и загрузка техники выше среднего.
          </p>
        </div>
      </section>
    </main>
  );
}