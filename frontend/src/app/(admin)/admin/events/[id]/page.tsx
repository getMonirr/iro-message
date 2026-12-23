import { EventForm } from "@/components/admin/EventForm";
import { getEventById } from "@/services/contentService";
import { notFound } from "next/navigation";
import enMessages from "../../../../../../messages/en.json";

export default async function EditEventPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const event = await getEventById(id);
  if (!event) notFound();
  const labels = enMessages.EventAdmin;
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl text-primary">{labels.editEvent}</h1>
      <EventForm event={event} error={query.error === "required"} />
    </div>
  );
}
