"use client";

import { useState } from "react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import StatusBadge from "@/components/admin/StatusBadge";
import Modal, { FormField, FormTextarea, FormSelect } from "@/components/admin/Modal";
import ImageUpload from "@/components/admin/ImageUpload";

type Service = {
  name: string;
  category: string;
  price: string;
  status: string;
  bookings: string;
};

const SERVICES: Service[] = [
  { name: "Luxury Wedding Planning", category: "Wedding", price: "$25,000+", status: "active", bookings: "42" },
  { name: "Corporate Gala Events", category: "Corporate", price: "$15,000+", status: "active", bookings: "28" },
  { name: "Birthday Celebrations", category: "Social", price: "$8,000+", status: "active", bookings: "35" },
  { name: "Destination Weddings", category: "Wedding", price: "$50,000+", status: "active", bookings: "18" },
  { name: "Anniversary Celebrations", category: "Social", price: "$10,000+", status: "draft", bookings: "12" },
  { name: "Award Ceremonies", category: "Corporate", price: "$20,000+", status: "active", bookings: "15" },
  { name: "Product Launch Events", category: "Corporate", price: "$30,000+", status: "draft", bookings: "8" },
];

const columns = [
  {
    key: "name",
    label: "Service",
    render: (item: Service) => <span className="font-medium text-neutral-900">{item.name}</span>,
  },
  { key: "category", label: "Category" },
  { key: "price", label: "Starting Price" },
  {
    key: "status",
    label: "Status",
    render: (item: Service) => <StatusBadge status={item.status as "active" | "draft"} />,
  },
  { key: "bookings", label: "Bookings" },
];

export default function AdminServices() {
  const [modalOpen, setModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  return (
    <>
      <Topbar
        title="Services"
        description="Manage your event service offerings"
        action={{ label: "Add Service", onClick: () => setModalOpen(true) }}
      />
      <main className="flex-1 p-8">
        <DataTable
          columns={columns}
          data={SERVICES}
          onEdit={() => {}}
          onDelete={() => {}}
        />
      </main>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add New Service">
        <form className="space-y-4">
          <FormField label="Service Name" id="name" placeholder="e.g. Luxury Wedding Planning" required />
          <FormSelect
            label="Category"
            id="category"
            options={[
              { value: "wedding", label: "Wedding" },
              { value: "corporate", label: "Corporate" },
              { value: "social", label: "Social" },
            ]}
          />
          <FormField label="Starting Price" id="price" placeholder="e.g. $25,000" />
          <FormTextarea label="Description" id="description" placeholder="Describe the service..." />
          <ImageUpload
            label="Service Image"
            value={imageUrl}
            folder="services"
            onChange={setImageUrl}
          />
          <input type="hidden" name="imageUrl" value={imageUrl} />
          <FormSelect
            label="Status"
            id="status"
            options={[
              { value: "active", label: "Active" },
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
              Add Service
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
