import { saveEventAction } from "@/app/(admin)/admin/actions";
import { BilingualTabs } from "@/components/admin/BilingualTabs";
import { Field } from "@/components/admin/Field";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { EventItem } from "@/types/content";
import Link from "next/link";
import enMessages from "../../../messages/en.json";

export function EventForm({
  event,
  error = false,
}: {
  event?: EventItem;
  error?: boolean;
}) {
  const labels = enMessages.EventAdmin;
  const bilingual = (locale: "en" | "bn") => (
    <>
      <Field
        name={`title_${locale}`}
        label={labels.title}
        defaultValue={event?.title[locale]}
        required
      />
      <Field
        name={`excerpt_${locale}`}
        label={labels.excerpt}
        defaultValue={event?.excerpt[locale]}
        rows={3}
        required
      />
      <Field
        name={`content_${locale}`}
        label={labels.content}
        defaultValue={event?.content[locale]}
        rows={8}
        required
      />
      <Field
        name={`imageAlt_${locale}`}
        label={labels.heroImageAlt}
        defaultValue={event?.imageAlt[locale]}
        required
      />
      <Field
        name={`schedule_${locale}`}
        label={labels.schedule}
        defaultValue={event?.schedule?.[locale]}
        required
      />
      <Field
        name={`time_${locale}`}
        label={labels.time}
        defaultValue={event?.time?.[locale]}
      />
      <Field
        name={`location_${locale}`}
        label={labels.location}
        defaultValue={event?.location?.[locale]}
      />
      <Field
        name={`galleryAlt_${locale}`}
        label={labels.galleryAlt}
        defaultValue={event?.gallery[0]?.alt[locale]}
      />
    </>
  );

  return (
    <form action={saveEventAction} className="flex max-w-4xl flex-col gap-6">
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {labels.required}
        </p>
      ) : null}
      <input type="hidden" name="id" defaultValue={event?.id ?? ""} />
      <Card>
        <CardContent>
          <BilingualTabs en={bilingual("en")} bn={bilingual("bn")} />
        </CardContent>
      </Card>
      <Card>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <Field
            name="slug"
            label={labels.slug}
            defaultValue={event?.slug}
            hint={labels.slugHint}
          />
          <Field
            name="startsAt"
            label={labels.date}
            type="date"
            defaultValue={event?.startsAt?.slice(0, 10)}
          />
          <Field
            name="image"
            label={labels.heroImage}
            defaultValue={event?.image ?? "/images/placeholder-landscape.svg"}
            required
          />
          <div className="flex flex-col gap-2">
            <Label htmlFor="event-status">{labels.status}</Label>
            <select
              id="event-status"
              name="status"
              defaultValue={event?.status ?? "upcoming"}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <option value="ongoing">{labels.ongoing}</option>
              <option value="upcoming">{labels.upcoming}</option>
              <option value="closed">{labels.closed}</option>
            </select>
          </div>
          <Field
            name="gallery"
            label={labels.gallery}
            defaultValue={event?.gallery.map((photo) => photo.image).join("\n")}
            rows={5}
            hint={labels.galleryHint}
          />
          <div className="flex items-center gap-3 pt-6">
            <Switch
              id="isPublished"
              name="isPublished"
              defaultChecked={event?.isPublished ?? false}
            />
            <Label htmlFor="isPublished">{labels.published}</Label>
          </div>
        </CardContent>
      </Card>
      <p className="text-sm text-muted-foreground">{labels.required}</p>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" size="lg">
          {labels.save}
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/admin/events">{labels.cancel}</Link>
        </Button>
      </div>
    </form>
  );
}
