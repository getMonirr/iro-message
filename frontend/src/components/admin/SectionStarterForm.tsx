import { saveSectionStarterAction } from "@/app/(admin)/admin/actions";
import { BilingualTabs } from "@/components/admin/BilingualTabs";
import { Field } from "@/components/admin/Field";
import { Button } from "@/components/ui/button";
import type { Section } from "@/types/content";
import enMessages from "../../../messages/en.json";

export function SectionStarterForm({
  pageSlug,
  section,
}: {
  pageSlug: string;
  section: Extract<Section, { type: "sectionStarter" }>;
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
    </>
  );

  return (
    <details className="w-full border-t pt-3">
      <summary className="cursor-pointer text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {labels.edit}: {labels.sectionStarter}
      </summary>
      <form
        action={saveSectionStarterAction}
        className="mt-4 flex flex-col gap-4"
      >
        <input type="hidden" name="pageSlug" value={pageSlug} />
        <input type="hidden" name="sectionId" value={section.id} />
        <BilingualTabs en={fields("en")} bn={fields("bn")} />
        <div>
          <Button type="submit" size="sm">
            {labels.save}
          </Button>
        </div>
      </form>
    </details>
  );
}
