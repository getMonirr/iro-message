import Link from "next/link";
import { FileText, Layers, Settings } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { listPages, listPosts } from "@/services/contentService";

export default async function AdminDashboard() {
  const [posts, pages] = await Promise.all([listPosts({ includeDrafts: true }), listPages()]);
  const published = posts.filter((p) => p.isPublished).length;
  const cards = [
    { href: "/admin/posts", icon: FileText, title: `${posts.length} posts`, text: `${published} published, ${posts.length - published} drafts. Manage blog and news.` },
    { href: "/admin/pages", icon: Layers, title: `${pages.length} pages`, text: "Reorder, hide and review the sections on each page." },
    { href: "/admin/settings", icon: Settings, title: "Site settings", text: "Contact details, tagline, prayer times and footer call to action." },
  ];
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl text-primary">Dashboard</h1>
      <ul className="grid gap-5 md:grid-cols-3">
        {cards.map(({ href, icon: Icon, title, text }) => (
          <li key={href}>
            <Link href={href} className="block rounded-2xl focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none">
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader>
                  <Icon aria-hidden className="mb-2 size-6 text-primary" />
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{text}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
