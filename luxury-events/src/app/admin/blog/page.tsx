"use client";

import { useState } from "react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import StatusBadge from "@/components/admin/StatusBadge";
import Modal, { FormField, FormTextarea, FormSelect } from "@/components/admin/Modal";
import ImageUpload from "@/components/admin/ImageUpload";

type BlogPost = {
  title: string;
  category: string;
  author: string;
  date: string;
  status: string;
  views: string;
};

const POSTS: BlogPost[] = [
  { title: "Top 10 Wedding Trends for 2026", category: "Wedding", author: "Elite Team", date: "Dec 20, 2025", status: "published", views: "2.4K" },
  { title: "Planning a Corporate Gala: Complete Guide", category: "Corporate", author: "Elite Team", date: "Dec 15, 2025", status: "published", views: "1.8K" },
  { title: "Choosing the Perfect Venue", category: "Planning", author: "Elite Team", date: "Dec 10, 2025", status: "published", views: "3.1K" },
  { title: "Luxury Decor Ideas for Intimate Events", category: "Decor", author: "Elite Team", date: "Dec 05, 2025", status: "published", views: "1.2K" },
  { title: "How to Set a Realistic Event Budget", category: "Planning", author: "Elite Team", date: "Nov 28, 2025", status: "draft", views: "—" },
  { title: "Destination Wedding: Goa vs Udaipur", category: "Wedding", author: "Elite Team", date: "Nov 20, 2025", status: "published", views: "4.5K" },
];

const columns = [
  {
    key: "title",
    label: "Title",
    render: (item: BlogPost) => <span className="font-medium text-neutral-900 line-clamp-1">{item.title}</span>,
  },
  { key: "category", label: "Category" },
  { key: "author", label: "Author" },
  { key: "date", label: "Published" },
  {
    key: "status",
    label: "Status",
    render: (item: BlogPost) => <StatusBadge status={item.status as "published" | "draft"} />,
  },
  { key: "views", label: "Views" },
];

export default function AdminBlog() {
  const [modalOpen, setModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  return (
    <>
      <Topbar
        title="Blog"
        description="Manage articles and content"
        action={{ label: "New Post", onClick: () => setModalOpen(true) }}
      />
      <main className="flex-1 p-8">
        <DataTable
          columns={columns}
          data={POSTS}
          onEdit={() => {}}
          onDelete={() => {}}
        />
      </main>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create New Post">
        <form className="space-y-4">
          <FormField label="Title" id="title" placeholder="Post title" required />
          <FormSelect
            label="Category"
            id="category"
            options={[
              { value: "wedding", label: "Wedding" },
              { value: "corporate", label: "Corporate" },
              { value: "planning", label: "Planning" },
              { value: "decor", label: "Decor" },
            ]}
          />
          <FormTextarea label="Content" id="content" placeholder="Write your article..." rows={6} />
          <ImageUpload
            label="Featured Image"
            value={imageUrl}
            folder="blog"
            onChange={setImageUrl}
          />
          <input type="hidden" name="imageUrl" value={imageUrl} />
          <FormSelect
            label="Status"
            id="status"
            options={[
              { value: "draft", label: "Draft" },
              { value: "published", label: "Published" },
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
              Publish Post
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
