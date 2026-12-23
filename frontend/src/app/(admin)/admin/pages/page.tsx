import {
  moveSectionAction,
  toggleSectionAction,
} from "@/app/(admin)/admin/actions";
import { AboutForm } from "@/components/admin/AboutForm";
import { EventsSectionForm } from "@/components/admin/EventsSectionForm";
import { OrganizationProfileForm } from "@/components/admin/OrganizationProfileForm";
import { ProgramsForm } from "@/components/admin/ProgramsForm";
import { SectionStarterForm } from "@/components/admin/SectionStarterForm";
import { StatsForm } from "@/components/admin/StatsForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { listPages, listPrograms } from "@/services/contentService";
import { ArrowDown, ArrowUp, Eye, EyeOff } from "lucide-react";
import enMessages from "../../../../../messages/en.json";

export default async function PagesAdmin({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const [query, allPages, programs] = await Promise.all([
    searchParams,
    listPages(),
    listPrograms(),
  ]);
  const pages = allPages.filter((p) => p.sections.length > 0);
  const labels = enMessages.PageSections;
  return (
    <div className="flex flex-col gap-6">
      {query.saved === "section-starter" ? (
        <p role="status" className="text-sm text-primary">
          {labels.saved}
        </p>
      ) : null}
      {query.error === "section-starter" ? (
        <p role="alert" className="text-sm text-destructive">
          {labels.required}
        </p>
      ) : null}
      {query.saved === "about" ? (
        <p role="status" className="text-sm text-primary">
          {labels.savedAbout}
        </p>
      ) : null}
      {query.error === "about" ? (
        <p role="alert" className="text-sm text-destructive">
          {labels.aboutRequired}
        </p>
      ) : null}
      {query.saved === "programs-section" ? (
        <p role="status" className="text-sm text-primary">
          {labels.savedPrograms}
        </p>
      ) : null}
      {query.error === "programs-section" ? (
        <p role="alert" className="text-sm text-destructive">
          {labels.programsRequired}
        </p>
      ) : null}
      {query.saved === "stats-section" ? (
        <p role="status" className="text-sm text-primary">
          {labels.savedStats}
        </p>
      ) : null}
      {query.error === "stats-section" ? (
        <p role="alert" className="text-sm text-destructive">
          {labels.statsRequired}
        </p>
      ) : null}
      {query.saved === "events-section" ? (
        <p role="status" className="text-sm text-primary">
          {labels.savedEvents}
        </p>
      ) : null}
      {query.error === "events-section" ? (
        <p role="alert" className="text-sm text-destructive">
          {labels.eventsRequired}
        </p>
      ) : null}
      <div>
        <h1 className="text-3xl text-primary">Pages & sections</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Reorder sections, toggle visibility, and edit starter headings.
        </p>
      </div>
      {pages.map((page) => (
        <Card key={page.id}>
          <CardHeader>
            <CardTitle>{page.title.en}</CardTitle>
            <CardDescription>
              /{page.slug === "home" ? "" : page.slug}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="divide-y rounded-lg border">
              {page.sections.map((s, i) => (
                <li key={s.id} className="flex flex-col gap-3 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">{s.type}</Badge>
                      <span className="text-sm text-muted-foreground">
                        {s.id}
                      </span>
                      {!s.visible ? (
                        <Badge variant="outline">Hidden</Badge>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-1">
                      <form action={toggleSectionAction}>
                        <input
                          type="hidden"
                          name="pageSlug"
                          value={page.slug}
                        />
                        <input type="hidden" name="sectionId" value={s.id} />
                        <Button type="submit" variant="ghost" size="sm">
                          {s.visible ? (
                            <EyeOff aria-hidden />
                          ) : (
                            <Eye aria-hidden />
                          )}
                          {s.visible ? "Hide" : "Show"}
                        </Button>
                      </form>
                      {(["up", "down"] as const).map((dir) => (
                        <form key={dir} action={moveSectionAction}>
                          <input
                            type="hidden"
                            name="pageSlug"
                            value={page.slug}
                          />
                          <input type="hidden" name="sectionId" value={s.id} />
                          <input type="hidden" name="dir" value={dir} />
                          <Button
                            type="submit"
                            variant="ghost"
                            size="icon"
                            disabled={
                              (dir === "up" && i === 0) ||
                              (dir === "down" && i === page.sections.length - 1)
                            }
                          >
                            {dir === "up" ? (
                              <ArrowUp aria-hidden />
                            ) : (
                              <ArrowDown aria-hidden />
                            )}
                            <span className="sr-only">Move {dir}</span>
                          </Button>
                        </form>
                      ))}
                    </div>
                  </div>
                  {s.type === "sectionStarter" ? (
                    <SectionStarterForm pageSlug={page.slug} section={s} />
                  ) : null}
                  {s.type === "about" ? (
                    <AboutForm pageSlug={page.slug} section={s} />
                  ) : null}
                  {s.type === "organizationProfile" ? (
                    <OrganizationProfileForm pageSlug={page.slug} section={s} />
                  ) : null}
                  {s.type === "programs" ? (
                    <ProgramsForm
                      pageSlug={page.slug}
                      section={s}
                      programs={programs}
                    />
                  ) : null}
                  {s.type === "stats" ? (
                    <StatsForm pageSlug={page.slug} section={s} />
                  ) : null}
                  {s.type === "events" ? (
                    <EventsSectionForm pageSlug={page.slug} section={s} />
                  ) : null}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
