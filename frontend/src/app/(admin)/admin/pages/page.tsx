import { ArrowDown, ArrowUp, Eye, EyeOff } from "lucide-react";
import { moveSectionAction, toggleSectionAction } from "@/app/(admin)/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { listPages } from "@/services/contentService";

export default async function PagesAdmin() {
  const pages = (await listPages()).filter((p) => p.sections.length > 0);
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl text-primary">Pages & sections</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Reorder and hide sections. Per-section content editors are added with the <code>/build-admin-editor</code> prompt, one section type at a time.
        </p>
      </div>
      {pages.map((page) => (
        <Card key={page.id}>
          <CardHeader>
            <CardTitle>{page.title.en}</CardTitle>
            <CardDescription>/{page.slug === "home" ? "" : page.slug}</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="divide-y rounded-lg border">
              {page.sections.map((s, i) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-3">
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary">{s.type}</Badge>
                    <span className="text-sm text-muted-foreground">{s.id}</span>
                    {!s.visible ? <Badge variant="outline">Hidden</Badge> : null}
                  </div>
                  <div className="flex items-center gap-1">
                    <form action={toggleSectionAction}>
                      <input type="hidden" name="pageSlug" value={page.slug} />
                      <input type="hidden" name="sectionId" value={s.id} />
                      <Button type="submit" variant="ghost" size="sm">
                        {s.visible ? <EyeOff aria-hidden /> : <Eye aria-hidden />}
                        {s.visible ? "Hide" : "Show"}
                      </Button>
                    </form>
                    {(["up", "down"] as const).map((dir) => (
                      <form key={dir} action={moveSectionAction}>
                        <input type="hidden" name="pageSlug" value={page.slug} />
                        <input type="hidden" name="sectionId" value={s.id} />
                        <input type="hidden" name="dir" value={dir} />
                        <Button type="submit" variant="ghost" size="icon" disabled={(dir === "up" && i === 0) || (dir === "down" && i === page.sections.length - 1)}>
                          {dir === "up" ? <ArrowUp aria-hidden /> : <ArrowDown aria-hidden />}
                          <span className="sr-only">Move {dir}</span>
                        </Button>
                      </form>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
