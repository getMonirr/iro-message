import { saveEventsSectionAction } from "@/app/(admin)/admin/actions";
import { BilingualTabs } from "@/components/admin/BilingualTabs";
import { Field } from "@/components/admin/Field";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { Section } from "@/types/content";
import enMessages from "../../../messages/en.json";

export function EventsSectionForm({
  pageSlug,
  section,
}: {
  pageSlug: string;
  section: Extract<Section, { type: "events" }>;
}) {
  const labels = enMessages.PageSections;
  const fields = (locale: "en" | "bn") => (
    <>
      <Field
        name={`eyebrow_${locale}`}
        label={labels.eyebrow}
        defaultValue={section.data.eyebrow[locale]}
        required
      />
      <Field
        name={`title_${locale}`}
        label={labels.title}
        defaultValue={section.data.title[locale]}
        required
      />
      <Field
        name={`intro_${locale}`}
        label={labels.eventsIntro}
        defaultValue={section.data.intro[locale]}
        rows={3}
        required
      />
      <Field
        name={`viewAllLabel_${locale}`}
        label={labels.viewAllLabel}
        defaultValue={section.data.viewAll.label[locale]}
        required
      />
    </>
  );

  return (
    <details className="w-full border-t pt-3">
      <summary className="cursor-pointer text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {labels.edit}: {labels.eventsSection}
      </summary>
      <form
        action={saveEventsSectionAction}
        className="mt-4 flex flex-col gap-4"
      >
        <input type="hidden" name="pageSlug" value={pageSlug} />
        <input type="hidden" name="sectionId" value={section.id} />
        <BilingualTabs en={fields("en")} bn={fields("bn")} />
        <div className="grid gap-4 sm:grid-cols-3">
          <Field
            name="limit"
            label={labels.eventsLimit}
            type="number"
            defaultValue={String(section.data.limit)}
            required
          />
          <Field
            name="viewAllHref"
            label={labels.viewAllHref}
            defaultValue={section.data.viewAll.href}
            required
          />
          <div className="flex flex-col gap-2">
            <Label htmlFor={`events-background-${section.id}`}>
              {labels.sectionBackground}
            </Label>
            <select
              id={`events-background-${section.id}`}
              name="background"
              defaultValue={section.data.background}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <option value="light">{labels.backgroundLight}</option>
              <option value="ivory">{labels.backgroundIvory}</option>
            </select>
          </div>
        </div>
        <div>
          <Button type="submit" size="sm">
            {labels.save}
          </Button>
        </div>
      </form>
    </details>
  );
}
