export const PERMISSIONS = {
  createEvents: "create_event",
  editEvents: "edit_event",
  deleteEvents: "delete_event",
  admin: "admin",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

/** Admins can do everything. */
export function can(
  user: { permissions: string[] } | null,
  permission: Permission,
): boolean {
  if (!user) {
    return false;
  }

  return (
    user.permissions.includes(permission) ||
    user.permissions.includes(PERMISSIONS.admin)
  );
}
