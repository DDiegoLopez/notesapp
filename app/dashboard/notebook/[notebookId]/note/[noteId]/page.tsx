import { notFound } from "next/navigation";
import { getNoteById } from "@/server/notes";
import PageWrapper from "@/components/page-wrapper";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { JSONContent } from "@tiptap/react";

export default async function NotePage({
  params,
}: {
  params: { noteId: string };
}) {
  const { noteId } = await params;

  const { note } = await getNoteById(noteId);

  if (!note) return notFound();

  return (
    <PageWrapper
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        {
          label: note?.notebook?.name ?? "Notebook",
          href: `/dashboard/notebook/${note?.notebook?.id}`,
        },
        { label: note?.title ?? "Note", href: `/dashboard/note/${noteId}` },
      ]}
    >
      <h1>{note.title}</h1>
      <SimpleEditor content={note.content as JSONContent[]} noteId={noteId} />
    </PageWrapper>
  );
}
