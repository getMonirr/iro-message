import { saveAboutSectionAction } from "@/app/(admin)/admin/actions";
import { BilingualTabs } from "@/components/admin/BilingualTabs";
import { Field } from "@/components/admin/Field";
import { Button } from "@/components/ui/button";
import type { Section } from "@/types/content";
import enMessages from "../../../messages/en.json";

export function AboutForm({
  pageSlug,
  section,
}: {
  pageSlug: string;
  section: Extract<Section, { type: "about" }>;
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
        name={`description_${locale}`}
        label={labels.description}
        defaultValue={section.data.description[locale]}
        rows={5}
        required
      />
      <Field
        name={`imageAlt_${locale}`}
        label={labels.imageAlt}
        defaultValue={section.data.imageAlt[locale]}
        required
      />
      {section.data.points.map((point) => (
        <fieldset key={point.id} className="flex flex-col gap-4 border-t pt-4">
          <legend className="px-1 text-sm font-medium text-primary">
            {labels[point.icon]}
          </legend>
          <Field
            name={`point_${point.id}_title_${locale}`}
            label={labels.pointTitle}
            defaultValue={point.title[locale]}
            required
          />
          <Field
            name={`point_${point.id}_text_${locale}`}
            label={labels.pointText}
            defaultValue={point.text[locale]}
            rows={4}
            required
          />
        </fieldset>
      ))}
      <Field
        name={`ctaLabel_${locale}`}
        label={labels.ctaLabel}
        defaultValue={section.data.cta?.label[locale]}
      />
    </>
  );

  return (
    <details className="w-full border-t pt-3">
      <summary className="cursor-pointer text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {labels.edit}: {labels.about}
      </summary>
      <form
        action={saveAboutSectionAction}
        className="mt-4 flex flex-col gap-4"
      >
        <input type="hidden" name="pageSlug" value={pageSlug} />
        <input type="hidden" name="sectionId" value={section.id} />
        <BilingualTabs en={fields("en")} bn={fields("bn")} />
        <Field
          name="image"
          label={labels.image}
          defaultValue={section.data.image}
          required
        />
        <Field
          name="videoUrl"
          label={labels.videoUrl}
          defaultValue={section.data.videoUrl}
          type="url"
          hint={labels.videoHint}
        />
        <Field
          name="ctaHref"
          label={labels.ctaHref}
          defaultValue={section.data.cta?.href}
        />
        <div>
          <Button type="submit" size="sm">
            {labels.save}
          </Button>
        </div>
      </form>
    </details>
  );
}
