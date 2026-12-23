"use server";

import { requireAdmin } from "@/lib/adminAuth";
import { slugify } from "@/lib/utils";
import {
  deleteEvent,
  deletePost,
  getPage,
  getSettings,
  listPrograms,
  saveEvent,
  savePage,
  savePost,
  saveProgram,
  saveSettings,
} from "@/services/contentService";
import type {
  EventItem,
  EventStatus,
  EventsSectionData,
  Post,
  PostType,
  Section,
  StatIcon,
  StatsData,
} from "@/types/content";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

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
    excerpt: {
      en: str(formData, "excerpt_en"),
      bn: str(formData, "excerpt_bn"),
    },
    content: {
      en: str(formData, "content_en"),
      bn: str(formData, "content_bn"),
    },
    category: {
      en: str(formData, "category_en"),
      bn: str(formData, "category_bn"),
    },
    coverImage:
      str(formData, "coverImage") || "/images/placeholder-landscape.svg",
    author: str(formData, "author"),
    publishedAt:
      str(formData, "publishedAt") || new Date().toISOString().slice(0, 10),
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

export async function saveEventAction(formData: FormData) {
  await requireAdmin();
  const localized = (key: string) => ({
    en: str(formData, `${key}_en`),
    bn: str(formData, `${key}_bn`),
  });
  const title = localized("title");
  const excerpt = localized("excerpt");
  const content = localized("content");
  const imageAlt = localized("imageAlt");
  const schedule = localized("schedule");
  const time = localized("time");
  const location = localized("location");
  const galleryAlt = localized("galleryAlt");
  const statusValue = str(formData, "status");
  const status: EventStatus = ["ongoing", "upcoming", "closed"].includes(
    statusValue,
  )
    ? (statusValue as EventStatus)
    : "upcoming";
  const image = str(formData, "image");
  const galleryPaths = str(formData, "gallery")
    .split(/\r?\n/)
    .map((path) => path.trim())
    .filter(Boolean);
  const startsAtDate = str(formData, "startsAt");
  const id = str(formData, "id") || `event-${Date.now()}`;

  if (
    !title.en ||
    !title.bn ||
    !excerpt.en ||
    !excerpt.bn ||
    !content.en ||
    !content.bn ||
    !image ||
    !imageAlt.en ||
    !imageAlt.bn ||
    !schedule.en ||
    !schedule.bn ||
    (galleryPaths.length > 0 && (!galleryAlt.en || !galleryAlt.bn)) ||
    ((time.en || time.bn) && (!time.en || !time.bn)) ||
    ((location.en || location.bn) && (!location.en || !location.bn))
  ) {
    redirect("/admin/events?error=required");
  }

  const event: EventItem = {
    id,
    slug: slugify(str(formData, "slug") || title.en) || `event-${Date.now()}`,
    status,
    title,
    excerpt,
    content,
    image,
    imageAlt,
    gallery: galleryPaths.map((galleryImage) => ({
      image: galleryImage,
      alt: galleryAlt,
    })),
    startsAt: startsAtDate ? `${startsAtDate}T00:00:00` : undefined,
    time: time.en && time.bn ? time : undefined,
    schedule,
    location: location.en && location.bn ? location : undefined,
    isPublished: formData.get("isPublished") === "on",
  };
  await saveEvent(event);
  refresh();
  redirect("/admin/events");
}

export async function deleteEventAction(formData: FormData) {
  await requireAdmin();
  await deleteEvent(str(formData, "id"));
  refresh();
  redirect("/admin/events");
}

export async function toggleSectionAction(formData: FormData) {
  await requireAdmin();
  const page = await getPage(str(formData, "pageSlug"));
  if (!page) return;
  const id = str(formData, "sectionId");
  page.sections = page.sections.map((s) =>
    s.id === id ? { ...s, visible: !s.visible } : s,
  );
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

export async function saveSectionStarterAction(formData: FormData) {
  await requireAdmin();
  const page = await getPage(str(formData, "pageSlug"));
  if (!page) redirect("/admin/pages?error=section-starter");

  const sectionId = str(formData, "sectionId");
  const eyebrowEn = str(formData, "eyebrow_en");
  const eyebrowBn = str(formData, "eyebrow_bn");
  const titleEn = str(formData, "title_en");
  const titleBn = str(formData, "title_bn");
  if (!eyebrowEn || !eyebrowBn || !titleEn || !titleBn) {
    redirect("/admin/pages?error=section-starter");
  }

  const target = page.sections.find(
    (section) => section.id === sectionId && section.type === "sectionStarter",
  );
  if (!target) redirect("/admin/pages?error=section-starter");

  page.sections = page.sections.map((section) =>
    section.id === sectionId && section.type === "sectionStarter"
      ? {
          ...section,
          data: {
            ...section.data,
            eyebrow: { en: eyebrowEn, bn: eyebrowBn },
            title: { en: titleEn, bn: titleBn },
          },
        }
      : section,
  );
  await savePage(page);
  refresh();
  revalidatePath("/admin/pages");
  redirect("/admin/pages?saved=section-starter");
}

export async function saveStatsSectionAction(formData: FormData) {
  await requireAdmin();
  const page = await getPage(str(formData, "pageSlug"));
  if (!page) redirect("/admin/pages?error=stats-section");

  const sectionId = str(formData, "sectionId");
  const target = page.sections.find(
    (section): section is Extract<Section, { type: "stats" }> =>
      section.id === sectionId && section.type === "stats",
  );
  if (!target) redirect("/admin/pages?error=stats-section");

  const allowedIcons: StatIcon[] = [
    "bookOpen",
    "readers",
    "learners",
    "centers",
    "families",
    "competition",
    "trees",
    "institutions",
  ];
  const layout = str(formData, "layout");
  if (!["strip", "achievement-grid", "icon-grid"].includes(layout)) {
    redirect("/admin/pages?error=stats-section");
  }

  const localized = (key: string) => ({
    en: str(formData, `${key}_en`),
    bn: str(formData, `${key}_bn`),
  });
  const items = target.data.items.map((item) => {
    const valueText = str(formData, `value_${item.id}`);
    const value = Number(valueText);
    const iconText = str(formData, `icon_${item.id}`);
    const image = str(formData, `image_${item.id}`);
    const label = localized(`label_${item.id}`);
    const description = localized(`description_${item.id}`);
    const imageAlt = localized(`imageAlt_${item.id}`);
    const hasDescription = Boolean(description.en || description.bn);

    if (
      !valueText ||
      !Number.isInteger(value) ||
      value < 0 ||
      !allowedIcons.includes(iconText as StatIcon) ||
      !label.en ||
      !label.bn ||
      (image && (!imageAlt.en || !imageAlt.bn))
    ) {
      redirect("/admin/pages?error=stats-section");
    }

    return {
      ...item,
      value,
      prefix: str(formData, `prefix_${item.id}`) || undefined,
      suffix: str(formData, `suffix_${item.id}`) || undefined,
      label,
      description: hasDescription ? description : undefined,
      icon: iconText as StatIcon,
      image: image || undefined,
      imageAlt: image ? imageAlt : undefined,
    };
  });
  const data: StatsData = {
    ...target.data,
    layout: layout as StatsData["layout"],
    items,
  };

  page.sections = page.sections.map((section) =>
    section.id === sectionId && section.type === "stats"
      ? { ...section, data }
      : section,
  );
  await savePage(page);
  refresh();
  revalidatePath("/admin/pages");
  redirect("/admin/pages?saved=stats-section");
}

export async function saveEventsSectionAction(formData: FormData) {
  await requireAdmin();
  const page = await getPage(str(formData, "pageSlug"));
  if (!page) redirect("/admin/pages?error=events-section");

  const sectionId = str(formData, "sectionId");
  const target = page.sections.find(
    (section): section is Extract<Section, { type: "events" }> =>
      section.id === sectionId && section.type === "events",
  );
  if (!target) redirect("/admin/pages?error=events-section");

  const localized = (key: string) => ({
    en: str(formData, `${key}_en`),
    bn: str(formData, `${key}_bn`),
  });
  const eyebrow = localized("eyebrow");
  const title = localized("title");
  const intro = localized("intro");
  const viewAllLabel = localized("viewAllLabel");
  const limit = Number(str(formData, "limit"));
  const href = str(formData, "viewAllHref");
  const background = str(formData, "background");

  if (
    !eyebrow.en ||
    !eyebrow.bn ||
    !title.en ||
    !title.bn ||
    !intro.en ||
    !intro.bn ||
    !viewAllLabel.en ||
    !viewAllLabel.bn ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 8 ||
    !href ||
    !["light", "ivory"].includes(background)
  ) {
    redirect("/admin/pages?error=events-section");
  }

  const data: EventsSectionData = {
    ...target.data,
    eyebrow,
    title,
    intro,
    limit,
    viewAll: { label: viewAllLabel, href },
    background: background as EventsSectionData["background"],
  };
  page.sections = page.sections.map((section) =>
    section.id === sectionId && section.type === "events"
      ? { ...section, data }
      : section,
  );
  await savePage(page);
  refresh();
  revalidatePath("/admin/pages");
  redirect("/admin/pages?saved=events-section");
}

export async function saveAboutSectionAction(formData: FormData) {
  await requireAdmin();
  const page = await getPage(str(formData, "pageSlug"));
  if (!page) redirect("/admin/pages?error=about");

  const sectionId = str(formData, "sectionId");
  const target = page.sections.find(
    (section): section is Extract<Section, { type: "about" }> =>
      section.id === sectionId && section.type === "about",
  );
  if (!target) redirect("/admin/pages?error=about");

  const localized = (key: string) => ({
    en: str(formData, `${key}_en`),
    bn: str(formData, `${key}_bn`),
  });
  const eyebrow = localized("eyebrow");
  const title = localized("title");
  const description = localized("description");
  const imageAlt = localized("imageAlt");
  const image = str(formData, "image");
  const videoUrl = str(formData, "videoUrl");
  const ctaHref = str(formData, "ctaHref");
  const ctaLabel = localized("ctaLabel");
  const points = target.data.points.map((point) => ({
    ...point,
    title: localized(`point_${point.id}_title`),
    text: localized(`point_${point.id}_text`),
  }));
  const requiredText = [
    eyebrow,
    title,
    description,
    imageAlt,
    ...points.flatMap((point) => [point.title, point.text]),
  ];

  if (
    !image ||
    requiredText.some((value) => !value.en || !value.bn) ||
    (ctaHref && (!ctaLabel.en || !ctaLabel.bn))
  ) {
    redirect("/admin/pages?error=about");
  }

  page.sections = page.sections.map((section) =>
    section.id === sectionId && section.type === "about"
      ? {
          ...section,
          data: {
            ...section.data,
            eyebrow,
            title,
            description,
            image,
            imageAlt,
            videoUrl: videoUrl || undefined,
            points,
            cta: ctaHref ? { label: ctaLabel, href: ctaHref } : undefined,
          },
        }
      : section,
  );
  await savePage(page);
  refresh();
  revalidatePath("/admin/pages");
  redirect("/admin/pages?saved=about");
}

export async function saveOrganizationProfileSectionAction(formData: FormData) {
  await requireAdmin();
  const page = await getPage(str(formData, "pageSlug"));
  if (!page) redirect("/admin/pages?error=organization-profile");

  const sectionId = str(formData, "sectionId");
  const target = page.sections.find(
    (section): section is Extract<Section, { type: "organizationProfile" }> =>
      section.id === sectionId && section.type === "organizationProfile",
  );
  if (!target) redirect("/admin/pages?error=organization-profile");

  const localized = (key: string) => ({
    en: str(formData, `${key}_en`),
    bn: str(formData, `${key}_bn`),
  });

  const data = target.data;
  const updated = {
    ...data,
    extendedIntroduction: {
      title: localized("extended_title"),
      body: localized("extended_body"),
    },
    longTermCommitments: {
      title: localized("commitments_title"),
      items: data.longTermCommitments.items.map((item) => ({
        ...item,
        text: localized(`commitment_${item.id}`),
      })),
    },
    corePrinciples: {
      title: localized("principles_title"),
      intro: localized("principles_intro"),
      items: data.corePrinciples.items.map((item) => ({
        ...item,
        title: localized(`principle_${item.id}_title`),
        text: localized(`principle_${item.id}_text`),
      })),
    },
    programs: {
      title: localized("programs_title"),
      intro: localized("programs_intro"),
      items: data.programs.items.map((item) => ({
        ...item,
        title: localized(`program_${item.id}_title`),
        text: localized(`program_${item.id}_text`),
      })),
    },
    achievements: {
      title: localized("achievements_title"),
      intro: localized("achievements_intro"),
      items: data.achievements.items.map((item) => ({
        ...item,
        value:
          Number(str(formData, `achievement_${item.id}_value`)) || item.value,
        label: localized(`achievement_${item.id}`),
      })),
    },
    socialActivities: {
      title: localized("social_title"),
      intro: localized("social_intro"),
      items: data.socialActivities.items.map((item) => ({
        ...item,
        title: localized(`social_${item.id}_title`),
        text: localized(`social_${item.id}_text`),
      })),
    },
  };

  const hasMissingText =
    JSON.stringify(updated).includes('"en":""') ||
    JSON.stringify(updated).includes('"bn":""');
  if (hasMissingText) redirect("/admin/pages?error=organization-profile");

  page.sections = page.sections.map((section) =>
    section.id === sectionId && section.type === "organizationProfile"
      ? { ...section, data: updated }
      : section,
  );
  await savePage(page);
  refresh();
  revalidatePath("/admin/pages");
  redirect("/admin/pages?saved=organization-profile");
}

export async function saveProgramsSectionAction(formData: FormData) {
  await requireAdmin();
  const page = await getPage(str(formData, "pageSlug"));
  if (!page) redirect("/admin/pages?error=programs-section");

  const sectionId = str(formData, "sectionId");
  const target = page.sections.find(
    (section): section is Extract<Section, { type: "programs" }> =>
      section.id === sectionId && section.type === "programs",
  );
  if (!target) redirect("/admin/pages?error=programs-section");

  const localized = (key: string) => ({
    en: str(formData, `${key}_en`),
    bn: str(formData, `${key}_bn`),
  });
  const intro = localized("intro");
  const programs = await listPrograms();
  const updatedPrograms = programs.map((program) => {
    const rawStatus = str(formData, `program_${program.id}_status`);
    return {
      ...program,
      title: localized(`program_${program.id}_title`),
      excerpt: localized(`program_${program.id}_summary`),
      description: localized(`program_${program.id}_description`),
      imageAlt: localized(`program_${program.id}_imageAlt`),
      image: str(formData, `program_${program.id}_image`),
      status:
        rawStatus === "planned" ? ("planned" as const) : ("ongoing" as const),
    };
  });

  const requiredText = [intro.en, intro.bn];
  const invalidProgram = updatedPrograms.some(
    (program) =>
      !program.image ||
      [
        program.title.en,
        program.title.bn,
        program.excerpt.en,
        program.excerpt.bn,
        program.description.en,
        program.description.bn,
        program.imageAlt.en,
        program.imageAlt.bn,
      ].some((value) => !value),
  );
  if (requiredText.some((value) => !value) || invalidProgram) {
    redirect("/admin/pages?error=programs-section");
  }

  page.sections = page.sections.map((section) =>
    section.id === sectionId && section.type === "programs"
      ? {
          ...section,
          data: { ...section.data, intro },
        }
      : section,
  );
  await savePage(page);
  await Promise.all(updatedPrograms.map(saveProgram));
  refresh();
  revalidatePath("/admin/pages");
  redirect("/admin/pages?saved=programs-section");
}

export async function saveSettingsAction(formData: FormData) {
  await requireAdmin();
  const s = await getSettings();
  s.tagline = {
    en: str(formData, "tagline_en"),
    bn: str(formData, "tagline_bn"),
  };
  s.contact.phone = str(formData, "phone");
  s.contact.email = str(formData, "email");
  s.contact.address = {
    en: str(formData, "address_en"),
    bn: str(formData, "address_bn"),
  };
  s.contact.shortAddress = {
    en: str(formData, "shortAddress_en"),
    bn: str(formData, "shortAddress_bn"),
  };
  s.prayerTimes.visible = formData.get("prayerVisible") === "on";
  s.footerCta.visible = formData.get("ctaVisible") === "on";
  await saveSettings(s);
  refresh();
  revalidatePath("/admin/settings");
}
