import { notFound } from "next/navigation";
import PageWrapper from "@/components/page-wrapper";
import { getNotebookById } from "@/server/notebooks";

export default async function NotebookPage({
  params,
}: {
  params: { notebookId: string };
}) {
  const { notebookId } = params;

  const { notebook } = await getNotebookById(notebookId);

  if (!notebook) return notFound();

  return (
    <PageWrapper
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        {
          label: notebook?.name ?? "Notebook",
          href: `/dashboard/notebook/${notebookId}`,
        },
      ]}
    >
      <h1>{notebook.name}</h1>
    </PageWrapper>
  );
}
