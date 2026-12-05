import { saveSettingsAction } from "@/app/(admin)/admin/actions";
import { BilingualTabs } from "@/components/admin/BilingualTabs";
import { Field } from "@/components/admin/Field";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { getSettings } from "@/services/contentService";

export default async function SettingsPage() {
  const s = await getSettings();
  const bilingual = (lang: "en" | "bn") => (
    <>
      <Field name={`tagline_${lang}`} label="Tagline" defaultValue={s.tagline[lang]} />
      <Field name={`address_${lang}`} label="Full address (footer, contact page)" defaultValue={s.contact.address[lang]} />
      <Field name={`shortAddress_${lang}`} label="Short address (header)" defaultValue={s.contact.shortAddress[lang]} />
    </>
  );
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl text-primary">Site settings</h1>
      <form action={saveSettingsAction} className="flex max-w-3xl flex-col gap-6">
        <Card>
          <CardContent>
            <BilingualTabs en={bilingual("en")} bn={bilingual("bn")} />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <Field name="phone" label="Phone" defaultValue={s.contact.phone} />
            <Field name="email" label="Email" type="email" defaultValue={s.contact.email} />
            <div className="flex items-center gap-3">
              <Switch id="prayerVisible" name="prayerVisible" defaultChecked={s.prayerTimes.visible} />
              <Label htmlFor="prayerVisible">Show prayer times</Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch id="ctaVisible" name="ctaVisible" defaultChecked={s.footerCta.visible} />
              <Label htmlFor="ctaVisible">Show footer call to action</Label>
            </div>
          </CardContent>
        </Card>
        <Button type="submit" size="lg" className="self-start">
          Save settings
        </Button>
      </form>
    </div>
  );
}
