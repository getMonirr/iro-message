import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { deletePostAction } from "@/app/(admin)/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { listPosts } from "@/services/contentService";

export default async function PostsPage() {
  const posts = await listPosts({ includeDrafts: true });
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl text-primary">Blog & News</h1>
        <Button asChild>
          <Link href="/admin/posts/new">
            <Plus aria-hidden /> New post
          </Link>
        </Button>
      </div>
      <Card className="p-2">
        {posts.length ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="max-w-xs font-semibold">{p.title.en || "(untitled)"}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{p.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={p.isPublished ? "default" : "outline"}>{p.isPublished ? "Published" : "Draft"}</Badge>
                  </TableCell>
                  <TableCell>{p.publishedAt}</TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/admin/posts/${p.id}`}>
                          <Pencil aria-hidden /> Edit
                        </Link>
                      </Button>
                      <DeleteButton id={p.id} itemName={p.title.en} action={deletePostAction} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="p-6 text-muted-foreground">No posts yet. Create the first one.</p>
        )}
      </Card>
    </div>
  );
}
