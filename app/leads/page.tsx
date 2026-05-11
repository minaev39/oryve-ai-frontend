"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Link from "next/link";
import {
  Bot,
  Search,
  Users,
  Building2,
  Phone,
  BadgeDollarSign,
  Plus,
} from "lucide-react";

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);

  const [newLead, setNewLead] = useState({
    name: "",
    company: "",
    phone: "",
    project: "",
    budget: "",
  });

  async function fetchLeads() {
    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("id", { ascending: false });

    if (data) {
      setLeads(data);
    }
  }

  async function createLead() {
    if (!newLead.name || !newLead.project) return;

    const { error } = await supabase.from("leads").insert([
      {
        name: newLead.name,
        company: newLead.company,
        phone: newLead.phone,
        project: newLead.project,
        budget: Number(newLead.budget),
        status: "NEW",
        ai_score: 80,
      },
    ]);

    if (!error) {
      setNewLead({
        name: "",
        company: "",
        phone: "",
        project: "",
        budget: "",
      });

      fetchLeads();
    }
  }

  useEffect(() => {
    fetchLeads();

    const channel = supabase
      .channel("leads")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "leads",
        },
        () => {
          fetchLeads();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#05070D] text-white flex">
      <aside className="w-72 border-r border-white/10 bg-[#070A12] p-6 hidden lg:block">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Bot size={20} />
          </div>

          <div>
            <p className="font-bold text-lg">ORYVE AI</p>
            <p className="text-xs text-white/40">Lead Intelligence</p>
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
                item === "Leads"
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
            <h1 className="text-5xl font-bold mt-1">Leads</h1>
          </div>

          <div className="flex gap-3">
            <input
              placeholder="Name"
              value={newLead.name}
              onChange={(e) =>
                setNewLead({ ...newLead, name: e.target.value })
              }
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3"
            />

            <input
              placeholder="Project"
              value={newLead.project}
              onChange={(e) =>
                setNewLead({ ...newLead, project: e.target.value })
              }
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3"
            />

            <button
              onClick={createLead}
              className="rounded-xl bg-blue-600 px-5 py-3 font-medium hover:bg-blue-500 transition flex items-center gap-2"
            >
              <Plus size={18} />
              New Lead
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-5 mt-8">
          {[
            ["Total Leads", leads.length, Users],
            [
              "Qualified",
              leads.filter((l) => l.ai_score >= 80).length,
              Building2,
            ],
            ["Calls Today", 24, Phone],
            ["Pipeline Value", "$420,000", BadgeDollarSign],
          ].map(([label, value, Icon]: any) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="flex justify-between">
                <p className="text-white/50">{label}</p>
                <Icon size={20} className="text-blue-400" />
              </div>

              <p className="text-4xl font-bold mt-4">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 overflow-hidden">
          <div className="grid grid-cols-7 gap-4 border-b border-white/10 px-6 py-4 text-sm text-white/50">
            <p>Name</p>
            <p>Company</p>
            <p>Phone</p>
            <p>Project</p>
            <p>Budget</p>
            <p>Status</p>
            <p>AI Score</p>
          </div>

          {leads.map((lead) => (
            <div
              key={lead.id}
              className="grid grid-cols-7 gap-4 px-6 py-5 border-b border-white/5 items-center"
            >
              <p>{lead.name}</p>
              <p>{lead.company}</p>
              <p>{lead.phone}</p>
              <p>{lead.project}</p>
              <p>${lead.budget}</p>

              <div>
                <span className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-xs">
                  {lead.status}
                </span>
              </div>

              <div className="font-bold text-green-400">
                {lead.ai_score}%
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-blue-500/30 bg-blue-500/10 p-6">
          <div className="flex items-center gap-3">
            <Bot className="text-blue-400" />
            <h3 className="font-semibold text-lg">AI Lead Summary</h3>
          </div>

          <p className="text-white/70 mt-4 leading-relaxed">
            AI определил 3 наиболее перспективные заявки. Рекомендуется
            сначала связаться с Summit Contractors: высокий бюджет,
            срочность и вероятность закрытия сделки 91%.
          </p>
        </div>
      </section>
    </main>
  );
}