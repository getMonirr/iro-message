import { deleteEventAction } from "@/app/(admin)/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listEvents } from "@/services/contentService";
import { Pencil, Plus } from "lucide-react";
import Link from "next/link";
import enMessages from "../../../../../messages/en.json";

export default async function EventsAdminPage() {
  const events = await listEvents(undefined, true);
  const labels = enMessages.EventAdmin;
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl text-primary">{labels.listTitle}</h1>
        <Button asChild>
          <Link href="/admin/events/new">
            <Plus aria-hidden />
            {labels.newEvent}
          </Link>
        </Button>
      </div>
      <Card className="p-2">
        {events.length ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{labels.title}</TableHead>
                <TableHead>{labels.status}</TableHead>
                <TableHead>{labels.date}</TableHead>
                <TableHead>{labels.published}</TableHead>
                <TableHead className="text-right">{labels.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="max-w-xs font-semibold">
                    {event.title.en || labels.untitled}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        event.status === "upcoming" ? "default" : "secondary"
                      }
                    >
                      {labels[event.status]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {event.startsAt?.slice(0, 10) || labels.dateTbd}
                  </TableCell>
                  <TableCell>
                    <Badge variant={event.isPublished ? "default" : "outline"}>
                      {event.isPublished
                        ? labels.publishedStatus
                        : labels.draftStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/admin/events/${event.id}`}>
                          <Pencil aria-hidden />
                          {labels.edit}
                        </Link>
                      </Button>
                      <DeleteButton
                        id={event.id}
                        itemName={event.title.en}
                        action={deleteEventAction}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="p-6 text-muted-foreground">{labels.noEvents}</p>
        )}
      </Card>
    </div>
  );
}
