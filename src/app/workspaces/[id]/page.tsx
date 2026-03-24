import Link from "next/link";
import { getDragonflyFirestore } from "@/lib/dragonfly-firebase";

interface Props {
  params: Promise<{ id: string }>;
}

async function getWorkspaceDetail(id: string) {
  const db = getDragonflyFirestore();
  const doc = await db.collection("workspaces").doc(id).get();
  if (!doc.exists) return null;

  const data = doc.data()!;
  const profilesSnap = await db
    .collection(`workspaces/${id}/profiles`)
    .get();

  const members = profilesSnap.docs.map((p) => ({
    id: p.id,
    user_id: p.data().user_id ?? p.id,
    created_at: p.data().created_at?.toDate?.() ?? null,
  }));

  return {
    id: doc.id,
    display_name: data.display_name ?? doc.id,
    company_url: data.company_url ?? null,
    is_discoverable: data.is_discoverable !== false,
    created_at: data.created_at?.toDate?.() ?? null,
    updated_at: data.updated_at?.toDate?.() ?? null,
    members,
  };
}

export default async function WorkspaceDetailPage({ params }: Props) {
  const { id } = await params;
  const workspace = await getWorkspaceDetail(id);

  if (!workspace) {
    return (
      <main className="min-h-screen bg-gray-950 text-gray-100 p-10">
        <Link href="/" className="text-blue-400 hover:underline text-sm">
          &larr; Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold mt-6">Workspace not found</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 p-6 md:p-10">
      <Link href="/" className="text-blue-400 hover:underline text-sm">
        &larr; Back to Dashboard
      </Link>

      <div className="mt-6 mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold">{workspace.display_name}</h1>
          <span
            className={`text-xs px-2 py-0.5 rounded ${
              workspace.is_discoverable
                ? "bg-blue-900/50 text-blue-400"
                : "bg-gray-800 text-gray-500"
            }`}
          >
            {workspace.is_discoverable ? "Discoverable" : "Private"}
          </span>
        </div>
        {workspace.company_url && (
          <p className="text-gray-400">{workspace.company_url}</p>
        )}
        <div className="flex gap-6 text-sm text-gray-500 mt-2">
          <span>
            Created:{" "}
            {workspace.created_at
              ? workspace.created_at.toLocaleDateString()
              : "—"}
          </span>
          <span>
            Updated:{" "}
            {workspace.updated_at
              ? workspace.updated_at.toLocaleDateString()
              : "—"}
          </span>
        </div>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-4">
          Members{" "}
          <span className="text-gray-500 text-base font-normal">
            ({workspace.members.length})
          </span>
        </h2>
        <div className="overflow-x-auto rounded-lg border border-gray-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900 text-gray-400 text-left">
                <th className="px-4 py-3 font-medium">User ID</th>
                <th className="px-4 py-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {workspace.members.map((member) => (
                <tr key={member.id} className="hover:bg-gray-900/50">
                  <td className="px-4 py-3 font-mono text-xs">
                    {member.user_id}
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {member.created_at
                      ? member.created_at.toLocaleDateString()
                      : "—"}
                  </td>
                </tr>
              ))}
              {workspace.members.length === 0 && (
                <tr>
                  <td
                    colSpan={2}
                    className="px-4 py-6 text-center text-gray-600"
                  >
                    No members
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
