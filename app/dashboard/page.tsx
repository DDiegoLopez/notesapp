import PageWrapper from "@/components/page-wrapper";
import { Notebooks } from "@/components/notebooks";
import { getNotebooks } from "@/server/notebooks";
import { CreateNotebookBtn } from "@/components/create-notebook-btn";
import NotebookCard from "@/components/notebook-card";

export default async function Dashboard() {
  const notebooks = await getNotebooks();
  return (
    <PageWrapper breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }]}>
      <h1>Dashboard</h1>
      <CreateNotebookBtn />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {notebooks.success &&
          notebooks?.notebooksByUser?.map((notebook) => (
            <NotebookCard key={notebook.id} notebook={notebook} />
          ))}
      </div>

      {notebooks.success && notebooks?.notebooksByUser?.length === 0 && (
        <div>No notebooks found</div>
      )}
    </PageWrapper>
  );
}
