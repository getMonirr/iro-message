import Link from "next/link";
import { savePostAction } from "@/app/(admin)/admin/actions";
import { BilingualTabs } from "@/components/admin/BilingualTabs";
import { Field } from "@/components/admin/Field";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { Post } from "@/types/content";

/** Reference pattern for every collection editor: bilingual tabs + plain fields + server action. */
export function PostForm({ post }: { post?: Post }) {
  const bilingual = (lang: "en" | "bn") => (
    <>
      <Field name={`title_${lang}`} label="Title" defaultValue={post?.title[lang]} required={lang === "en"} />
      <Field name={`excerpt_${lang}`} label="Short summary" defaultValue={post?.excerpt[lang]} rows={3} />
      <Field name={`category_${lang}`} label="Category" defaultValue={post?.category[lang]} />
      <Field name={`content_${lang}`} label="Content" defaultValue={post?.content[lang]} rows={12} hint="Separate paragraphs with a blank line." />
    </>
  );

  return (
    <form action={savePostAction} className="flex max-w-3xl flex-col gap-6">
      <input type="hidden" name="id" defaultValue={post?.id ?? ""} />
      <Card>
        <CardContent>
          <BilingualTabs en={bilingual("en")} bn={bilingual("bn")} />
        </CardContent>
      </Card>
      <Card>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="type">Type</Label>
            <select
              id="type"
              name="type"
              defaultValue={post?.type ?? "blog"}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm focus-visible:ring-[3px] focus-visible:ring-ring/30 focus-visible:outline-none"
            >
              <option value="blog">Blog</option>
              <option value="news">News</option>
            </select>
          </div>
          <Field name="slug" label="URL slug" defaultValue={post?.slug} hint="Leave empty to generate from the English title." />
          <Field name="coverImage" label="Cover image path" defaultValue={post?.coverImage ?? "/images/placeholder-landscape.svg"} />
          <Field name="author" label="Author" defaultValue={post?.author} />
          <Field name="publishedAt" label="Publish date" type="date" defaultValue={post?.publishedAt ?? new Date().toISOString().slice(0, 10)} />
          <div className="flex items-center gap-3 pt-6">
            <Switch id="isPublished" name="isPublished" defaultChecked={post?.isPublished ?? false} />
            <Label htmlFor="isPublished">Published (visible on the site)</Label>
          </div>
        </CardContent>
      </Card>
      <div className="flex gap-3">
        <Button type="submit" size="lg">
          Save
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/admin/posts">Cancel</Link>
        </Button>
      </div>
    </form>
  );
}
