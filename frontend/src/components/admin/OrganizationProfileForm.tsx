import { saveOrganizationProfileSectionAction } from "@/app/(admin)/admin/actions";
import { BilingualTabs } from "@/components/admin/BilingualTabs";
import { Field } from "@/components/admin/Field";
import { Button } from "@/components/ui/button";
import type { Section } from "@/types/content";
import enMessages from "../../../messages/en.json";

export function OrganizationProfileForm({
  pageSlug,
  section,
}: {
  pageSlug: string;
  section: Extract<Section, { type: "organizationProfile" }>;
}) {
  const labels = enMessages.PageSections;
  const { data } = section;
  const fields = (locale: "en" | "bn") => (
    <>
      <Field
        name={`extended_title_${locale}`}
        label={labels.extendedTitle}
        defaultValue={data.extendedIntroduction.title[locale]}
        required
      />
      <Field
        name={`extended_body_${locale}`}
        label={labels.extendedBody}
        defaultValue={data.extendedIntroduction.body[locale]}
        rows={8}
        required
      />

      <fieldset className="flex flex-col gap-4 border-t pt-4">
        <legend className="text-sm font-medium text-primary">
          {labels.commitments}
        </legend>
        <Field
          name={`commitments_title_${locale}`}
          label={labels.title}
          defaultValue={data.longTermCommitments.title[locale]}
          required
        />
        {data.longTermCommitments.items.map((item) => (
          <Field
            key={item.id}
            name={`commitment_${item.id}_${locale}`}
            label={item.id}
            defaultValue={item.text[locale]}
            rows={2}
            required
          />
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-4 border-t pt-4">
        <legend className="text-sm font-medium text-primary">
          {labels.corePrinciples}
        </legend>
        <Field
          name={`principles_title_${locale}`}
          label={labels.title}
          defaultValue={data.corePrinciples.title[locale]}
          required
        />
        <Field
          name={`principles_intro_${locale}`}
          label={labels.introduction}
          defaultValue={data.corePrinciples.intro[locale]}
          rows={3}
          required
        />
        {data.corePrinciples.items.map((item) => (
          <div key={item.id} className="grid gap-3">
            <Field
              name={`principle_${item.id}_title_${locale}`}
              label={labels.itemTitle}
              defaultValue={item.title[locale]}
              required
            />
            <Field
              name={`principle_${item.id}_text_${locale}`}
              label={labels.itemText}
              defaultValue={item.text[locale]}
              rows={3}
              required
            />
          </div>
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-4 border-t pt-4">
        <legend className="text-sm font-medium text-primary">
          {labels.programs}
        </legend>
        <Field
          name={`programs_title_${locale}`}
          label={labels.title}
          defaultValue={data.programs.title[locale]}
          required
        />
        <Field
          name={`programs_intro_${locale}`}
          label={labels.introduction}
          defaultValue={data.programs.intro[locale]}
          rows={3}
          required
        />
        {data.programs.items.map((item) => (
          <div key={item.id} className="grid gap-3">
            <Field
              name={`program_${item.id}_title_${locale}`}
              label={labels.itemTitle}
              defaultValue={item.title[locale]}
              required
            />
            <Field
              name={`program_${item.id}_text_${locale}`}
              label={labels.itemText}
              defaultValue={item.text[locale]}
              rows={3}
              required
            />
          </div>
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-4 border-t pt-4">
        <legend className="text-sm font-medium text-primary">
          {labels.achievements}
        </legend>
        <Field
          name={`achievements_title_${locale}`}
          label={labels.title}
          defaultValue={data.achievements.title[locale]}
          required
        />
        <Field
          name={`achievements_intro_${locale}`}
          label={labels.introduction}
          defaultValue={data.achievements.intro[locale]}
          rows={3}
          required
        />
        {data.achievements.items.map((item) => (
          <Field
            key={item.id}
            name={`achievement_${item.id}_${locale}`}
            label={labels.statLabel}
            defaultValue={item.label[locale]}
            required
          />
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-4 border-t pt-4">
        <legend className="text-sm font-medium text-primary">
          {labels.socialActivities}
        </legend>
        <Field
          name={`social_title_${locale}`}
          label={labels.title}
          defaultValue={data.socialActivities.title[locale]}
          required
        />
        <Field
          name={`social_intro_${locale}`}
          label={labels.introduction}
          defaultValue={data.socialActivities.intro[locale]}
          rows={3}
          required
        />
        {data.socialActivities.items.map((item) => (
          <div key={item.id} className="grid gap-3">
            <Field
              name={`social_${item.id}_title_${locale}`}
              label={labels.itemTitle}
              defaultValue={item.title[locale]}
              required
            />
            <Field
              name={`social_${item.id}_text_${locale}`}
              label={labels.itemText}
              defaultValue={item.text[locale]}
              rows={3}
              required
            />
          </div>
        ))}
      </fieldset>
    </>
  );

  return (
    <details className="w-full border-t pt-3">
      <summary className="cursor-pointer text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {labels.edit}: {labels.organizationProfile}
      </summary>
      <form
        action={saveOrganizationProfileSectionAction}
        className="mt-4 flex flex-col gap-4"
      >
        <input type="hidden" name="pageSlug" value={pageSlug} />
        <input type="hidden" name="sectionId" value={section.id} />
        <BilingualTabs en={fields("en")} bn={fields("bn")} />
        <fieldset className="flex flex-col gap-4 border-t pt-4">
          <legend className="text-sm font-medium text-primary">
            {labels.achievementNumbers}
          </legend>
          {data.achievements.items.map((item) => (
            <Field
              key={item.id}
              name={`achievement_${item.id}_value`}
              label={item.id}
              defaultValue={String(item.value)}
              type="number"
              required
            />
          ))}
        </fieldset>
        <div>
          <Button type="submit" size="sm">
            {labels.save}
          </Button>
        </div>
      </form>
    </details>
  );
}
