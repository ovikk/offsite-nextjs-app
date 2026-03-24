import Link from "next/link";
import { getUsers, getWorkspaces } from "@/lib/dragonfly-data";

const BUILD_TIME = new Date().toISOString();

export default async function Home() {
  const [users, workspaces] = await Promise.all([
    getUsers(50),
    getWorkspaces(50),
  ]);

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 p-6 md:p-10">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">
          Dragonfly Data Viewer
        </h1>
        <p className="text-gray-400 mt-1">
          Firebase App Hosting POC &mdash; reading from{" "}
          <code className="text-sm bg-gray-800 px-1.5 py-0.5 rounded">
            dragonfly-development-0001
          </code>
        </p>
      </header>

      {/* Users Section */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">
          Users{" "}
          <span className="text-gray-500 text-base font-normal">
            ({users.length})
          </span>
        </h2>
        <div className="overflow-x-auto rounded-lg border border-gray-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900 text-gray-400 text-left">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Job Title</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Level</th>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Onboarded</th>
                <th className="px-4 py-3 font-medium">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-900/50">
                  <td className="px-4 py-3 font-medium">
                    {user.first_name || user.last_name
                      ? `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim()
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {user.job_title ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {user.user_role_category ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {user.user_role_level ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {user.company_name ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                        user.onboarding_complete
                          ? "bg-green-900/50 text-green-400"
                          : "bg-yellow-900/50 text-yellow-400"
                      }`}
                    >
                      {user.onboarding_complete ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {user.created_at
                      ? user.created_at.toLocaleDateString()
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Workspaces Section */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">
          Workspaces{" "}
          <span className="text-gray-500 text-base font-normal">
            ({workspaces.length})
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workspaces.map((ws) => (
            <div
              key={ws.id}
              className="bg-gray-900 border border-gray-800 rounded-lg p-5"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-lg">
                  <Link
                    href={`/workspaces/${ws.id}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {ws.display_name}
                  </Link>
                </h3>
                <span
                  className={`text-xs px-2 py-0.5 rounded ${
                    ws.is_discoverable
                      ? "bg-blue-900/50 text-blue-400"
                      : "bg-gray-800 text-gray-500"
                  }`}
                >
                  {ws.is_discoverable ? "Discoverable" : "Private"}
                </span>
              </div>
              {ws.company_url && (
                <p className="text-sm text-gray-400 mb-2 truncate">
                  {ws.company_url}
                </p>
              )}
              <div className="flex items-center gap-4 text-sm text-gray-500 mt-3">
                <span>{ws.member_count} members</span>
                <span>
                  {ws.created_at
                    ? ws.created_at.toLocaleDateString()
                    : "—"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deployment Footer */}
      <footer className="border-t border-gray-800 pt-4 text-xs text-gray-600 flex flex-wrap gap-6">
        <span>
          Build: <code>{BUILD_TIME}</code>
        </span>
        <span>
          Env: <code>{process.env.NODE_ENV}</code>
        </span>
        <span>
          Region: <code>europe-west4</code>
        </span>
      </footer>
    </main>
  );
}
