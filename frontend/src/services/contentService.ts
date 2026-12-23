// Service layer: the ONLY place UI code reads or writes content.
// Today it works on in-memory mock data (resets when the server restarts).
// Phase 2: replace each function body with a call through `@/lib/apiClient`.
import { events as seedEvents } from "@/data/events";
import { pages as seedPages } from "@/data/pages";
import { people as seedPeople } from "@/data/people";
import { posts as seedPosts } from "@/data/posts";
import { programs as seedPrograms } from "@/data/programs";
import { settings as seedSettings } from "@/data/settings";
import type {
  EventItem,
  Page,
  Person,
  Post,
  PostType,
  Program,
  SiteSettings,
} from "@/types/content";

interface Store {
  settings: SiteSettings;
  pages: Page[];
  posts: Post[];
  events: EventItem[];
  people: Person[];
  programs: Program[];
}

const g = globalThis as unknown as { __iroStore?: Store };
const store: Store = (g.__iroStore ??= {
  settings: structuredClone(seedSettings),
  pages: structuredClone(seedPages),
  posts: structuredClone(seedPosts),
  events: structuredClone(seedEvents),
  people: structuredClone(seedPeople),
  programs: structuredClone(seedPrograms),
});

const clone = <T>(value: T): T => structuredClone(value);

// ---------- Settings ----------
export async function getSettings(): Promise<SiteSettings> {
  return clone(store.settings);
}
export async function saveSettings(next: SiteSettings): Promise<void> {
  store.settings = clone(next);
}

// ---------- Pages ----------
export async function listPages(): Promise<Page[]> {
  return clone(store.pages);
}
export async function getPage(slug: string): Promise<Page | undefined> {
  const page = store.pages.find((p) => p.slug === slug);
  return page ? clone(page) : undefined;
}
export async function savePage(next: Page): Promise<void> {
  store.pages = store.pages.map((p) => (p.id === next.id ? clone(next) : p));
}

// ---------- Posts ----------
export interface ListPostsOptions {
  type?: PostType;
  includeDrafts?: boolean;
  limit?: number;
}
export async function listPosts(
  options: ListPostsOptions = {},
): Promise<Post[]> {
  const { type, includeDrafts = false, limit } = options;
  const result = store.posts
    .filter((p) => (type ? p.type === type : true))
    .filter((p) => (includeDrafts ? true : p.isPublished))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return clone(limit ? result.slice(0, limit) : result);
}
export async function getPostBySlug(
  type: PostType,
  slug: string,
): Promise<Post | undefined> {
  const post = store.posts.find(
    (p) => p.type === type && p.slug === slug && p.isPublished,
  );
  return post ? clone(post) : undefined;
}
export async function getPostById(id: string): Promise<Post | undefined> {
  const post = store.posts.find((p) => p.id === id);
  return post ? clone(post) : undefined;
}
export async function savePost(post: Post): Promise<void> {
  const exists = store.posts.some((p) => p.id === post.id);
  store.posts = exists
    ? store.posts.map((p) => (p.id === post.id ? clone(post) : p))
    : [clone(post), ...store.posts];
}
export async function deletePost(id: string): Promise<void> {
  store.posts = store.posts.filter((p) => p.id !== id);
}

// ---------- Events ----------
export async function listEvents(
  limit?: number,
  includeDrafts = false,
): Promise<EventItem[]> {
  const result = store.events
    .filter((event) => includeDrafts || event.isPublished)
    .sort((a, b) => {
      if (!a.startsAt) return b.startsAt ? 1 : 0;
      if (!b.startsAt) return -1;
      return a.startsAt.localeCompare(b.startsAt);
    });
  return clone(limit ? result.slice(0, limit) : result);
}
export async function getEventBySlug(
  slug: string,
): Promise<EventItem | undefined> {
  const event = store.events.find(
    (item) => item.slug === slug && item.isPublished,
  );
  return event ? clone(event) : undefined;
}
export async function getEventById(id: string): Promise<EventItem | undefined> {
  const event = store.events.find((item) => item.id === id);
  return event ? clone(event) : undefined;
}
export async function saveEvent(event: EventItem): Promise<void> {
  const exists = store.events.some((item) => item.id === event.id);
  store.events = exists
    ? store.events.map((item) => (item.id === event.id ? clone(event) : item))
    : [clone(event), ...store.events];
}
export async function deleteEvent(id: string): Promise<void> {
  store.events = store.events.filter((event) => event.id !== id);
}

// ---------- People and programs ----------
export async function listPeople(limit?: number): Promise<Person[]> {
  return clone(limit ? store.people.slice(0, limit) : store.people);
}
export async function listPrograms(limit?: number): Promise<Program[]> {
  return clone(limit ? store.programs.slice(0, limit) : store.programs);
}
export async function getProgramBySlug(
  slug: string,
): Promise<Program | undefined> {
  const program = store.programs.find((item) => item.slug === slug);
  return program ? clone(program) : undefined;
}
export async function saveProgram(program: Program): Promise<void> {
  store.programs = store.programs.map((item) =>
    item.id === program.id ? clone(program) : item,
  );
}
