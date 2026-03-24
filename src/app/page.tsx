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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {users.map((user) => {
            const name =
              user.first_name || user.last_name
                ? `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim()
                : "Unknown";
            const initials = name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <div
                key={user.id}
                className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex items-start gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-blue-900/50 text-blue-300 flex items-center justify-center text-sm font-bold shrink-0">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="font-medium truncate">{name}</p>
                  {user.job_title && (
                    <p className="text-sm text-gray-400 truncate">
                      {user.job_title}
                    </p>
                  )}
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                    {user.user_role_category && (
                      <span>{user.user_role_category}</span>
                    )}
                    {user.company_name && <span>{user.company_name}</span>}
                  </div>
                </div>
              </div>
            );
          })}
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
                <h3 className="font-semibold text-lg">{ws.display_name}</h3>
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
