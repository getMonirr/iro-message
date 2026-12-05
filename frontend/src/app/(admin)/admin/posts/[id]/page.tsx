import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/PostForm";
import { getPostById } from "@/services/contentService";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl text-primary">Edit post</h1>
      <PostForm post={post} />
    </div>
  );
}
