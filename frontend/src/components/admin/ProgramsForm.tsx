import { saveProgramsSectionAction } from "@/app/(admin)/admin/actions";
import { BilingualTabs } from "@/components/admin/BilingualTabs";
import { Field } from "@/components/admin/Field";
import { Button } from "@/components/ui/button";
import type { Program, Section } from "@/types/content";
import enMessages from "../../../messages/en.json";

export function ProgramsForm({
  pageSlug,
  section,
  programs,
}: {
  pageSlug: string;
  section: Extract<Section, { type: "programs" }>;
  programs: Program[];
}) {
  const labels = enMessages.PageSections;
  const fields = (locale: "en" | "bn") => (
    <>
      <Field
        name={`intro_${locale}`}
        label={labels.programsIntro}
        defaultValue={section.data.intro[locale]}
        rows={3}
        required
      />
      {programs.map((program, index) => (
        <fieldset
          key={program.id}
          className="flex flex-col gap-4 border-t pt-4"
        >
          <legend className="px-1 text-sm font-medium text-primary">
            {labels.programNumber} {index + 1}
          </legend>
          <Field
            name={`program_${program.id}_title_${locale}`}
            label={labels.title}
            defaultValue={program.title[locale]}
            required
          />
          <Field
            name={`program_${program.id}_summary_${locale}`}
            label={labels.programSummary}
            defaultValue={program.excerpt[locale]}
            rows={2}
            required
          />
          <Field
            name={`program_${program.id}_description_${locale}`}
            label={labels.programDescription}
            defaultValue={program.description[locale]}
            rows={5}
            required
          />
          <Field
            name={`program_${program.id}_imageAlt_${locale}`}
            label={labels.imageAlt}
            defaultValue={program.imageAlt[locale]}
            required
          />
        </fieldset>
      ))}
    </>
  );

  return (
    <details className="w-full border-t pt-3">
      <summary className="cursor-pointer text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {labels.edit}: {labels.programsSection}
      </summary>
      <form
        action={saveProgramsSectionAction}
        className="mt-4 flex flex-col gap-4"
      >
        <input type="hidden" name="pageSlug" value={pageSlug} />
        <input type="hidden" name="sectionId" value={section.id} />
        <BilingualTabs en={fields("en")} bn={fields("bn")} />
        {programs.map((program, index) => (
          <fieldset
            key={program.id}
            className="grid gap-4 border-t pt-4 sm:grid-cols-2"
          >
            <legend className="px-1 text-sm font-medium text-primary">
              {labels.programNumber} {index + 1}
            </legend>
            <Field
              name={`program_${program.id}_image`}
              label={labels.programImage}
              defaultValue={program.image}
              required
            />
            <div className="flex flex-col gap-2">
              <label
                htmlFor={`program-${program.id}-status`}
                className="text-sm font-medium"
              >
                {labels.programStatus}
              </label>
              <select
                id={`program-${program.id}-status`}
                name={`program_${program.id}_status`}
                defaultValue={program.status}
                className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <option value="ongoing">{labels.ongoing}</option>
                <option value="planned">{labels.planned}</option>
              </select>
            </div>
          </fieldset>
        ))}
        <div>
          <Button type="submit" size="sm">
            {labels.save}
          </Button>
        </div>
      </form>
    </details>
  );
}
