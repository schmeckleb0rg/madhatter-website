export const dynamic = "force-dynamic";

import { getAdminClient } from "@/lib/supabase";
import MHGalleryForm from "./MHGalleryForm";

const GALLERY_IMAGE_KEYS = [
  "gallery_hero_image",
  "gallery_exp_comedy_image",
  "gallery_exp_piano_image",
  "gallery_exp_art_image",
  "gallery_exp_studios_image",
  "gallery_exp_experiences_image",
  "gallery_second_chances_image",
];

async function getGalleryContent() {
  const db = getAdminClient();
  const { data } = await db
    .from("page_content")
    .select("section_key, content")
    .eq("page_key", "gallery");

  const content: Record<string, string> = {};
  (data ?? []).forEach((row: { section_key: string; content: string }) => {
    content[row.section_key] = row.content;
  });
  return content;
}

async function getGalleryImages() {
  const db = getAdminClient();
  const { data } = await db
    .from("site_settings")
    .select("key, value")
    .in("key", GALLERY_IMAGE_KEYS);

  const images: Record<string, string> = {};
  (data ?? []).forEach((row: { key: string; value: string }) => {
    if (row.value) images[row.key] = row.value;
  });
  return images;
}

export default async function AdminMHGalleryPage() {
  const [content, images] = await Promise.all([
    getGalleryContent(),
    getGalleryImages(),
  ]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-charcoal"
          style={{ fontFamily: "var(--font-display)" }}
        >
          MH Gallery
        </h1>
        <p className="text-sm text-muted mt-1">
          Edit the content and images on the main gallery page.
        </p>
      </div>
      <MHGalleryForm initialContent={content} initialImages={images} />
    </div>
  );
}
