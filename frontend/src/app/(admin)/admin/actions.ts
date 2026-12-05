"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/adminAuth";
import { slugify } from "@/lib/utils";
import { deletePost, getPage, getSettings, savePage, savePost, saveSettings } from "@/services/contentService";
import type { Post, PostType } from "@/types/content";

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const refresh = () => revalidatePath("/", "layout");

export async function savePostAction(formData: FormData) {
  await requireAdmin();
  const titleEn = str(formData, "title_en");
  const type: PostType = str(formData, "type") === "news" ? "news" : "blog";
  const post: Post = {
    id: str(formData, "id") || `post-${Date.now()}`,
    slug: slugify(str(formData, "slug") || titleEn) || `post-${Date.now()}`,
    type,
    title: { en: titleEn, bn: str(formData, "title_bn") },
    excerpt: { en: str(formData, "excerpt_en"), bn: str(formData, "excerpt_bn") },
    content: { en: str(formData, "content_en"), bn: str(formData, "content_bn") },
    category: { en: str(formData, "category_en"), bn: str(formData, "category_bn") },
    coverImage: str(formData, "coverImage") || "/images/placeholder-landscape.svg",
    author: str(formData, "author"),
    publishedAt: str(formData, "publishedAt") || new Date().toISOString().slice(0, 10),
    isPublished: formData.get("isPublished") === "on",
  };
  await savePost(post);
  refresh();
  redirect("/admin/posts");
}

export async function deletePostAction(formData: FormData) {
  await requireAdmin();
  await deletePost(str(formData, "id"));
  refresh();
  redirect("/admin/posts");
}

export async function toggleSectionAction(formData: FormData) {
  await requireAdmin();
  const page = await getPage(str(formData, "pageSlug"));
  if (!page) return;
  const id = str(formData, "sectionId");
  page.sections = page.sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s));
  await savePage(page);
  refresh();
  revalidatePath("/admin/pages");
}

export async function moveSectionAction(formData: FormData) {
  await requireAdmin();
  const page = await getPage(str(formData, "pageSlug"));
  if (!page) return;
  const id = str(formData, "sectionId");
  const dir = str(formData, "dir") === "up" ? -1 : 1;
  const i = page.sections.findIndex((s) => s.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= page.sections.length) return;
  [page.sections[i], page.sections[j]] = [page.sections[j], page.sections[i]];
  await savePage(page);
  refresh();
  revalidatePath("/admin/pages");
}

export async function saveSettingsAction(formData: FormData) {
  await requireAdmin();
  const s = await getSettings();
  s.tagline = { en: str(formData, "tagline_en"), bn: str(formData, "tagline_bn") };
  s.contact.phone = str(formData, "phone");
  s.contact.email = str(formData, "email");
  s.contact.address = { en: str(formData, "address_en"), bn: str(formData, "address_bn") };
  s.contact.shortAddress = { en: str(formData, "shortAddress_en"), bn: str(formData, "shortAddress_bn") };
  s.prayerTimes.visible = formData.get("prayerVisible") === "on";
  s.footerCta.visible = formData.get("ctaVisible") === "on";
  await saveSettings(s);
  refresh();
  revalidatePath("/admin/settings");
}
