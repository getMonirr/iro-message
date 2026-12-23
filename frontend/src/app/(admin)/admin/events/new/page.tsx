import { EventForm } from "@/components/admin/EventForm";
import enMessages from "../../../../../../messages/en.json";

export default async function NewEventPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const query = await searchParams;
  const labels = enMessages.EventAdmin;
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl text-primary">{labels.newEvent}</h1>
      <EventForm error={query.error === "required"} />
    </div>
  );
}
