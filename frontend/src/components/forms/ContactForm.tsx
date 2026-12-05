"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Demo only: nothing is sent yet. Phase 2: POST to /api/v1/contact through services/.
export function ContactForm() {
  const t = useTranslations("Contact");
  const [sent, setSent] = useState(false);

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        e.currentTarget.reset();
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-name">{t("name")}</Label>
          <Input id="c-name" name="name" required autoComplete="name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-email">{t("email")}</Label>
          <Input id="c-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-phone">{t("phone")}</Label>
          <Input id="c-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-subject">{t("subject")}</Label>
          <Input id="c-subject" name="subject" required />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="c-message">{t("message")}</Label>
        <Textarea id="c-message" name="message" rows={6} required />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg">
          {t("send")}
        </Button>
        {sent ? (
          <p role="status" className="font-semibold text-primary">
            {t("success")}
          </p>
        ) : null}
      </div>
    </form>
  );
}
