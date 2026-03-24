export interface DragonflyUser {
  id: string;
  first_name: string | null;
  last_name: string | null;
  job_title: string | null;
  user_role_category: string | null;
  user_role_level: string | null;
  company_name: string | null;
  onboarding_complete: boolean;
  created_at: Date | null;
}

export interface DragonflyWorkspace {
  id: string;
  display_name: string;
  company_url: string | null;
  is_discoverable: boolean;
  member_count: number;
  created_at: Date | null;
}
