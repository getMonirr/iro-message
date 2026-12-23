import { saveStatsSectionAction } from "@/app/(admin)/admin/actions";
import { BilingualTabs } from "@/components/admin/BilingualTabs";
import { Field } from "@/components/admin/Field";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { Section, StatIcon } from "@/types/content";
import enMessages from "../../../messages/en.json";

const iconOptions: {
  value: StatIcon;
  label: keyof typeof enMessages.PageSections;
}[] = [
  { value: "bookOpen", label: "statIconBookOpen" },
  { value: "readers", label: "statIconReaders" },
  { value: "learners", label: "statIconLearners" },
  { value: "centers", label: "statIconCenters" },
  { value: "families", label: "statIconFamilies" },
  { value: "competition", label: "statIconCompetition" },
  { value: "trees", label: "statIconTrees" },
  { value: "institutions", label: "statIconInstitutions" },
];

export function StatsForm({
  pageSlug,
  section,
}: {
  pageSlug: string;
  section: Extract<Section, { type: "stats" }>;
}) {
  const labels = enMessages.PageSections;
  const layout = section.data.layout ?? "strip";

  return (
    <details className="w-full border-t pt-3">
      <summary className="cursor-pointer text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {labels.edit}: {labels.statsSection}
      </summary>
      <form
        action={saveStatsSectionAction}
        className="mt-4 flex flex-col gap-6"
      >
        <input type="hidden" name="pageSlug" value={pageSlug} />
        <input type="hidden" name="sectionId" value={section.id} />
        <div className="flex flex-col gap-2">
          <Label htmlFor={`layout-${section.id}`}>{labels.statsLayout}</Label>
          <select
            id={`layout-${section.id}`}
            name="layout"
            defaultValue={layout}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="strip">{labels.statsLayoutStrip}</option>
            <option value="achievement-grid">
              {labels.statsLayoutAchievements}
            </option>
            <option value="icon-grid">{labels.statsLayoutIcons}</option>
          </select>
        </div>
        {section.data.items.map((item, index) => {
          const localizedFields = (locale: "en" | "bn") => (
            <>
              <Field
                name={`label_${item.id}_${locale}`}
                label={labels.statLabel}
                defaultValue={item.label[locale]}
                required
              />
              <Field
                name={`description_${item.id}_${locale}`}
                label={labels.statDescription}
                defaultValue={item.description?.[locale]}
                rows={2}
              />
              <Field
                name={`imageAlt_${item.id}_${locale}`}
                label={labels.statImageAlt}
                defaultValue={item.imageAlt?.[locale]}
              />
            </>
          );

          return (
            <fieldset
              key={item.id}
              className="flex flex-col gap-4 border-t pt-4"
            >
              <legend className="px-1 text-sm font-semibold text-primary">
                {labels.statNumber} {index + 1}
              </legend>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field
                  name={`value_${item.id}`}
                  label={labels.statValue}
                  defaultValue={String(item.value)}
                  type="number"
                  required
                />
                <Field
                  name={`prefix_${item.id}`}
                  label={labels.statPrefix}
                  defaultValue={item.prefix}
                />
                <Field
                  name={`suffix_${item.id}`}
                  label={labels.statSuffix}
                  defaultValue={item.suffix}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor={`icon-${section.id}-${item.id}`}>
                  {labels.statIcon}
                </Label>
                <select
                  id={`icon-${section.id}-${item.id}`}
                  name={`icon_${item.id}`}
                  defaultValue={item.icon ?? "bookOpen"}
                  className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                >
                  {iconOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {labels[option.label]}
                    </option>
                  ))}
                </select>
              </div>
              <Field
                name={`image_${item.id}`}
                label={labels.statImagePath}
                defaultValue={item.image}
              />
              <BilingualTabs
                en={localizedFields("en")}
                bn={localizedFields("bn")}
              />
            </fieldset>
          );
        })}
        <div>
          <Button type="submit" size="sm">
            {labels.save}
          </Button>
        </div>
      </form>
    </details>
  );
}
