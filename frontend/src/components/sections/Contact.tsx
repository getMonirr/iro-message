import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/brand/Container";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { tx } from "@/lib/localize";
import { getSettings } from "@/services/contentService";
import type { ContactData, Locale } from "@/types/content";

export async function Contact({ data, locale }: { data: ContactData; locale: Locale }) {
  const [settings, t] = await Promise.all([getSettings(), getTranslations({ locale, namespace: "Contact" })]);
  const rows = [
    { icon: MapPin, label: t("address"), value: tx(settings.contact.address, locale), href: undefined },
    { icon: Phone, label: t("phoneLabel"), value: settings.contact.phone, href: `tel:${settings.contact.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: t("emailLabel"), value: settings.contact.email, href: `mailto:${settings.contact.email}` },
  ];
  return (
    <section className="section-y bg-background">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-8">
          <SectionHeading align="left" eyebrow={tx(data.eyebrow, locale)} title={tx(data.title, locale)} intro={tx(data.intro, locale)} className="max-w-none" />
          <ul className="flex flex-col gap-5">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4 rounded-2xl bg-secondary p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-gold-deep">{label}</p>
                  {href ? (
                    <a href={href} className="text-lg font-semibold hover:underline">
                      {value}
                    </a>
                  ) : (
                    <p className="text-lg font-semibold">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
