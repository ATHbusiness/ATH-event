"use client";

import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import StatusBadge from "@/components/admin/StatusBadge";

type Lead = {
  name: string;
  email: string;
  eventType: string;
  date: string;
  guests: string;
  status: string;
  submitted: string;
};

const LEADS: Lead[] = [
  { name: "Priya Mehta", email: "priya@email.com", eventType: "Wedding", date: "Mar 2026", guests: "500", status: "new", submitted: "Dec 26, 2025" },
  { name: "Rahul Kapoor", email: "rahul.k@email.com", eventType: "Corporate", date: "Feb 2026", guests: "200", status: "contacted", submitted: "Dec 24, 2025" },
  { name: "Ananya Singh", email: "ananya.s@email.com", eventType: "Birthday", date: "Jan 2026", guests: "80", status: "contacted", submitted: "Dec 22, 2025" },
  { name: "Vikram Jain", email: "v.jain@email.com", eventType: "Wedding", date: "Apr 2026", guests: "350", status: "new", submitted: "Dec 21, 2025" },
  { name: "Neha Reddy", email: "neha.r@email.com", eventType: "Anniversary", date: "Feb 2026", guests: "150", status: "closed", submitted: "Dec 18, 2025" },
  { name: "Arjun Patel", email: "arjun.p@email.com", eventType: "Corporate", date: "Mar 2026", guests: "300", status: "new", submitted: "Dec 15, 2025" },
  { name: "Meera Sharma", email: "meera.s@email.com", eventType: "Wedding", date: "May 2026", guests: "600", status: "contacted", submitted: "Dec 12, 2025" },
];

const columns = [
  {
    key: "name",
    label: "Name",
    render: (item: Lead) => (
      <div>
        <p className="font-medium text-neutral-900">{item.name}</p>
        <p className="text-xs text-neutral-400">{item.email}</p>
      </div>
    ),
  },
  { key: "eventType", label: "Event Type" },
  { key: "date", label: "Event Date" },
  { key: "guests", label: "Guests" },
  {
    key: "status",
    label: "Status",
    render: (item: Lead) => <StatusBadge status={item.status as "new" | "contacted" | "closed"} />,
  },
  { key: "submitted", label: "Submitted" },
];

export default function AdminLeads() {
  return (
    <>
      <Topbar title="Leads" description="Contact form submissions and inquiries" />
      <main className="flex-1 p-8">
        {/* Quick filters */}
        <div className="flex items-center gap-2 mb-6">
          {["All", "New", "Contacted", "Closed"].map((filter) => (
            <button
              key={filter}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                filter === "All"
                  ? "bg-amber-600 text-white"
                  : "text-neutral-500 hover:bg-neutral-100"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <DataTable columns={columns} data={LEADS} onEdit={() => {}} />
      </main>
    </>
  );
}
