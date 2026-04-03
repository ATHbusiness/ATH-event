"use client";

import Topbar from "@/components/admin/Topbar";
import StatCard from "@/components/admin/StatCard";
import DataTable from "@/components/admin/DataTable";
import StatusBadge from "@/components/admin/StatusBadge";

const STATS = [
  {
    label: "Total Events",
    value: "248",
    change: "+12% from last month",
    trend: "up" as const,
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
  {
    label: "Active Leads",
    value: "42",
    change: "+8 this week",
    trend: "up" as const,
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    label: "Revenue",
    value: "$1.2M",
    change: "+23% from last quarter",
    trend: "up" as const,
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "Blog Posts",
    value: "36",
    change: "3 published this month",
    trend: "neutral" as const,
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18V7.125C3 6.504 3.504 6 4.125 6h3.375" />
      </svg>
    ),
  },
];

const RECENT_LEADS = [
  { name: "Sarah Mitchell", email: "sarah@example.com", event: "Corporate Gala", date: "Dec 15, 2024", status: "new" },
  { name: "James Rivera", email: "james@example.com", event: "Wedding Reception", date: "Dec 14, 2024", status: "contacted" },
  { name: "Emily Chen", email: "emily@example.com", event: "Product Launch", date: "Dec 13, 2024", status: "new" },
  { name: "Michael Brooks", email: "michael@example.com", event: "Anniversary Celebration", date: "Dec 12, 2024", status: "contacted" },
  { name: "Olivia Turner", email: "olivia@example.com", event: "Charity Fundraiser", date: "Dec 11, 2024", status: "closed" },
];

const UPCOMING_EVENTS = [
  { title: "Annual Tech Summit 2025", client: "Innovate Corp", date: "Jan 15, 2025", guests: "350", status: "active" },
  { title: "Winter Wedding", client: "The Johnsons", date: "Jan 22, 2025", guests: "200", status: "active" },
  { title: "Luxury Brand Launch", client: "Maison Lumière", date: "Feb 5, 2025", guests: "150", status: "draft" },
  { title: "Executive Retreat", client: "GlobalFin Partners", date: "Feb 18, 2025", guests: "80", status: "active" },
];

const leadColumns = [
  { key: "name", label: "Name", render: (item: Record<string, unknown>) => (
    <span className="font-medium text-neutral-900">{item.name as string}</span>
  )},
  { key: "email", label: "Email" },
  { key: "event", label: "Event Type" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status", render: (item: Record<string, unknown>) => (
    <StatusBadge status={item.status as "new" | "contacted" | "closed"} />
  )},
];

const eventColumns = [
  { key: "title", label: "Event", render: (item: Record<string, unknown>) => (
    <span className="font-medium text-neutral-900">{item.title as string}</span>
  )},
  { key: "client", label: "Client" },
  { key: "date", label: "Date" },
  { key: "guests", label: "Guests" },
  { key: "status", label: "Status", render: (item: Record<string, unknown>) => (
    <StatusBadge status={item.status as "active" | "draft"} />
  )},
];

export default function AdminDashboard() {
  return (
    <>
      <Topbar title="Dashboard" description="Overview of your business" />
      <main className="flex-1 p-8 space-y-8">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        {/* Tables grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Upcoming Events */}
          <div>
            <h2 className="text-sm font-semibold text-neutral-900 mb-4">Upcoming Events</h2>
            <DataTable columns={eventColumns} data={UPCOMING_EVENTS} />
          </div>

          {/* Recent Leads */}
          <div>
            <h2 className="text-sm font-semibold text-neutral-900 mb-4">Recent Leads</h2>
            <DataTable columns={leadColumns} data={RECENT_LEADS} />
          </div>
        </div>
      </main>
    </>
  );
}
