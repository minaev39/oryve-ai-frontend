import Link from "next/link";
import { Bot, Search, Briefcase, MapPin, Calendar, TrendingUp } from "lucide-react";

const projects = [
  {
    title: "Демонтаж склада",
    client: "Summit Contractors",
    location: "Москва",
    budget: "$32,000",
    status: "In Progress",
    profit: "28%",
  },
  {
    title: "Аренда экскаватора",
    client: "Northline Build",
    location: "Казань",
    budget: "$12,000",
    status: "Scheduled",
    profit: "22%",
  },
  {
    title: "Ремонт коммерческого здания",
    client: "Everest Services",
    location: "Санкт-Петербург",
    budget: "$18,500",
    status: "Estimate Sent",
    profit: "19%",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#05070D] text-white flex">
      <aside className="w-72 border-r border-white/10 bg-[#070A12] p-6 hidden lg:block">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Bot size={20} />
          </div>
          <div>
            <p className="font-bold text-lg">ORYVE AI</p>
            <p className="text-xs text-white/40">Project Control</p>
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
        item === "Projects"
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
            <h1 className="text-4xl font-bold mt-1">Projects</h1>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 w-80">
            <Search size={18} className="text-white/40" />
            <span className="text-white/40 text-sm">Search projects...</span>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-5 mt-8">
          {[
            ["Active Projects", "28", Briefcase],
            ["Locations", "12", MapPin],
            ["This Month", "9", Calendar],
            ["Avg Profit", "24%", TrendingUp],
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

        <div className="grid lg:grid-cols-3 gap-5 mt-8">
          {projects.map((project) => (
            <div key={project.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold">{project.title}</h2>
                  <p className="text-white/45 mt-1">{project.client}</p>
                </div>
                <span className="rounded-full bg-blue-600/20 text-blue-300 px-3 py-1 text-xs">
                  {project.status}
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/45">Локация</span>
                  <span>{project.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Бюджет</span>
                  <span className="text-green-400">{project.budget}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Маржинальность</span>
                  <span className="text-green-400">{project.profit}</span>
                </div>
              </div>

              <div className="mt-6 h-2 rounded-full bg-white/10">
                <div className="h-2 w-2/3 rounded-full bg-blue-500" />
              </div>

              <button className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-medium hover:bg-blue-500">
                Открыть проект
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-6">
          <h2 className="text-xl font-semibold">AI Project Insight</h2>
          <p className="mt-3 text-white/70">
            AI видит риск задержки по проекту “Демонтаж склада”. Рекомендуется проверить график техники и подтвердить поставку материалов.
          </p>
        </div>
      </section>
    </main>
  );
}