import "server-only";
import { getDragonflyFirestore } from "./dragonfly-firebase";
import type { DragonflyUser, DragonflyWorkspace } from "@/types/dragonfly";

export async function getUsers(limit = 50): Promise<DragonflyUser[]> {
  const db = getDragonflyFirestore();
  const snapshot = await db
    .collection("users")
    .orderBy("created_at", "desc")
    .limit(limit)
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      first_name: data.first_name ?? null,
      last_name: data.last_name ?? null,
      job_title: data.job_title ?? null,
      user_role_category: data.user_role_category ?? null,
      user_role_level: data.user_role_level ?? null,
      company_name: data.employment?.company_name ?? null,
      onboarding_complete: data.onboarding_complete === true,
      created_at: data.created_at?.toDate?.() ?? null,
    };
  });
}

export async function getWorkspaces(
  limit = 50
): Promise<DragonflyWorkspace[]> {
  const db = getDragonflyFirestore();
  const snapshot = await db
    .collection("workspaces")
    .orderBy("created_at", "desc")
    .limit(limit)
    .get();

  const workspaces: DragonflyWorkspace[] = [];

  for (const doc of snapshot.docs) {
    const data = doc.data();
    const profilesSnap = await db
      .collection(`workspaces/${doc.id}/profiles`)
      .count()
      .get();

    workspaces.push({
      id: doc.id,
      display_name: data.display_name ?? doc.id,
      company_url: data.company_url ?? null,
      is_discoverable: data.is_discoverable !== false,
      member_count: profilesSnap.data().count,
      created_at: data.created_at?.toDate?.() ?? null,
    });
  }

  return workspaces;
}
