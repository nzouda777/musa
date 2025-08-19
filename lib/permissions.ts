export type UserRole = "user" | "imam" | "admin" | "super_admin"

export interface Permission {
  create: boolean
  read: boolean
  update: boolean
  delete: boolean
  validate?: boolean
}

export const rolePermissions: Record<UserRole, Record<string, Permission>> = {
  user: {
    donations: { create: true, read: true, update: false, delete: false },
    courses: { create: false, read: true, update: false, delete: false },
    sermons: { create: false, read: true, update: false, delete: false },
    mosques: { create: false, read: true, update: false, delete: false },
    profile: { create: false, read: true, update: true, delete: false },
  },
  imam: {
    donations: { create: true, read: true, update: false, delete: false },
    courses: { create: true, read: true, update: true, delete: false },
    sermons: { create: true, read: true, update: true, delete: false },
    mosques: { create: false, read: true, update: false, delete: false },
    profile: { create: false, read: true, update: true, delete: false },
  },
  admin: {
    donations: { create: true, read: true, update: true, delete: true },
    courses: { create: true, read: true, update: true, delete: true },
    sermons: { create: true, read: true, update: true, delete: true },
    mosques: { create: true, read: true, update: true, delete: true },
    profile: { create: false, read: true, update: true, delete: false },
    users: { create: false, read: true, update: true, delete: false },
  },
  super_admin: {
    donations: { create: true, read: true, update: true, delete: true, validate: true },
    courses: { create: true, read: true, update: true, delete: true, validate: true },
    sermons: { create: true, read: true, update: true, delete: true, validate: true },
    mosques: { create: true, read: true, update: true, delete: true, validate: true },
    profile: { create: false, read: true, update: true, delete: false },
    users: { create: true, read: true, update: true, delete: true },
    system: { create: true, read: true, update: true, delete: true },
  },
}

export function hasPermission(userRole: UserRole, resource: string, action: keyof Permission): boolean {
  const permissions = rolePermissions[userRole]?.[resource]
  return permissions?.[action] ?? false
}

export function canValidateContent(userRole: UserRole): boolean {
  return userRole === "super_admin"
}

export function canManageUsers(userRole: UserRole): boolean {
  return userRole === "admin" || userRole === "super_admin"
}

export function canAccessAdminPanel(userRole: UserRole): boolean {
  return userRole === "admin" || userRole === "super_admin"
}

export function canAccessSuperAdminPanel(userRole: UserRole): boolean {
  return userRole === "super_admin"
}
