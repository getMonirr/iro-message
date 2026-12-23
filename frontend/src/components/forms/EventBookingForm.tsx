"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";

export function EventBookingForm() {
  const t = useTranslations("Events");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-lg border border-border bg-secondary p-5 sm:p-7"
      aria-describedby="event-booking-note"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl text-primary">{t("bookingTitle")}</h2>
          <p
            id="event-booking-note"
            className="mt-2 text-sm text-muted-foreground"
          >
            {t("bookingIntro")}
          </p>
        </div>
        <span className="rounded-md bg-accent px-3 py-1.5 text-sm font-bold text-accent-foreground">
          {t("freeBooking")}
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="event-booking-name">{t("bookingName")}</Label>
          <Input
            id="event-booking-name"
            name="name"
            autoComplete="name"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="event-booking-email">{t("bookingEmail")}</Label>
          <Input
            id="event-booking-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="event-booking-phone">{t("bookingPhone")}</Label>
          <Input
            id="event-booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="event-booking-guests">{t("bookingGuests")}</Label>
          <Input
            id="event-booking-guests"
            name="attendees"
            type="number"
            min={1}
            max={20}
            defaultValue={1}
            required
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="event-booking-message">{t("bookingMessage")}</Label>
        <Textarea id="event-booking-message" name="message" rows={3} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit">{t("bookingSubmit")}</Button>
        <p role="status" aria-live="polite" className="text-sm text-primary">
          {submitted ? t("bookingSuccess") : ""}
        </p>
      </div>
    </form>
  );
}
