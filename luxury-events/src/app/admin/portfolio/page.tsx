"use client";

import { useState } from "react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import StatusBadge from "@/components/admin/StatusBadge";
import Modal, { FormField, FormTextarea, FormSelect } from "@/components/admin/Modal";
import ImageUpload from "@/components/admin/ImageUpload";

type PortfolioItem = {
  title: string;
  category: string;
  client: string;
  date: string;
  status: string;
  images: string;
};

const ITEMS: PortfolioItem[] = [
  { title: "Royal Garden Wedding", category: "Wedding", client: "Mehta Family", date: "Nov 2025", status: "published", images: "24" },
  { title: "Tech Summit 2025", category: "Corporate", client: "Infosys Ltd", date: "Oct 2025", status: "published", images: "18" },
  { title: "Golden Anniversary Gala", category: "Social", client: "The Singhs", date: "Sep 2025", status: "published", images: "15" },
  { title: "Beachside Sangeet Night", category: "Wedding", client: "Kapoor-Jain", date: "Aug 2025", status: "published", images: "32" },
  { title: "Luxury Launch Party", category: "Corporate", client: "Audi India", date: "Dec 2025", status: "draft", images: "12" },
  { title: "Rooftop Birthday Bash", category: "Social", client: "Arjun Reddy", date: "Jul 2025", status: "published", images: "20" },
];

const columns = [
  {
    key: "title",
    label: "Project",
    render: (item: PortfolioItem) => <span className="font-medium text-neutral-900">{item.title}</span>,
  },
  { key: "category", label: "Category" },
  { key: "client", label: "Client" },
  { key: "date", label: "Date" },
  {
    key: "status",
    label: "Status",
    render: (item: PortfolioItem) => <StatusBadge status={item.status as "published" | "draft"} />,
  },
  {
    key: "images",
    label: "Images",
    render: (item: PortfolioItem) => <span className="text-neutral-500">{item.images} photos</span>,
  },
];

export default function AdminPortfolio() {
  const [modalOpen, setModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  return (
    <>
      <Topbar
        title="Portfolio"
        description="Showcase your best event work"
        action={{ label: "Add Project", onClick: () => setModalOpen(true) }}
      />
      <main className="flex-1 p-8">
        <DataTable
          columns={columns}
          data={ITEMS}
          onEdit={() => {}}
          onDelete={() => {}}
        />
      </main>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Portfolio Project">
        <form className="space-y-4">
          <FormField label="Project Title" id="title" placeholder="e.g. Royal Garden Wedding" required />
          <FormSelect
            label="Category"
            id="category"
            options={[
              { value: "wedding", label: "Wedding" },
              { value: "corporate", label: "Corporate" },
              { value: "social", label: "Social" },
            ]}
          />
          <FormField label="Client" id="client" placeholder="Client name" />
          <FormField label="Event Date" id="date" type="month" />
          <FormTextarea label="Description" id="description" placeholder="Describe the event..." />
          <ImageUpload
            label="Cover Image"
            value={imageUrl}
            folder="portfolio"
            onChange={setImageUrl}
          />
          <input type="hidden" name="imageUrl" value={imageUrl} />
          <FormSelect
            label="Status"
            id="status"
            options={[
              { value: "published", label: "Published" },
              { value: "draft", label: "Draft" },
            ]}
          />
          <div className="flex justify-end gap-3 pt-4 border-t border-neutral-100">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-colors"
            >
              Add Project
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
