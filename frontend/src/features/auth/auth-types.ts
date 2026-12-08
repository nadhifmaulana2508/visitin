export const AUTH_SESSION_MARKER_KEY = "visitin.authenticated-session"
export const MOCK_AUTH_USER_KEY = "visitin.mock.auth-user-id"

export type AuthRoleCode = "ao_kredit" | "ao_remedial" | "administrator"

export type AuthUser = {
  id: string
  name: string
  role: {
    code: AuthRoleCode
    label: string
  }
}

export class AuthApiError extends Error {
  readonly status: number
  readonly fieldErrors: Record<string, string[]>

  constructor(
    status: number,
    message: string,
    fieldErrors: Record<string, string[]> = {}
  ) {
    super(message)
    this.name = "AuthApiError"
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

export interface AuthApi {
  listDummyUsers(): Promise<AuthUser[]>
  login(userId: string): Promise<AuthUser>
  me(): Promise<AuthUser>
  logout(): Promise<void>
}

const roleLabels: Record<AuthRoleCode, string> = {
  ao_kredit: "AO Kredit",
  ao_remedial: "AO Remedial",
  administrator: "Administrator",
}
const userIds = new Set([
  "synthetic-ao-kredit",
  "synthetic-ao-remedial",
  "synthetic-administrator",
])

export const syntheticUsers: AuthUser[] = [
  {
    id: "synthetic-ao-kredit",
    name: "Demo AO Kredit",
    role: { code: "ao_kredit", label: roleLabels.ao_kredit },
  },
  {
    id: "synthetic-ao-remedial",
    name: "Demo AO Remedial",
    role: { code: "ao_remedial", label: roleLabels.ao_remedial },
  },
  {
    id: "synthetic-administrator",
    name: "Demo Administrator",
    role: { code: "administrator", label: roleLabels.administrator },
  },
]

export function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") return false

  const user = value as Partial<AuthUser>
  const role = user.role
  if (!role || typeof role !== "object") return false
  if (typeof user.id !== "string" || typeof user.name !== "string") return false
  if (typeof role.code !== "string" || typeof role.label !== "string")
    return false

  return (
    userIds.has(user.id) &&
    role.code in roleLabels &&
    role.label === roleLabels[role.code as AuthRoleCode]
  )
}

export function parseAuthUser(value: unknown): AuthUser {
  if (!isAuthUser(value)) {
    throw new AuthApiError(0, "Respons autentikasi tidak sesuai kontrak.")
  }

  return value
}

export function parseUserList(value: unknown): AuthUser[] {
  if (
    !value ||
    typeof value !== "object" ||
    !("data" in value) ||
    !Array.isArray(value.data)
  ) {
    throw new AuthApiError(0, "Daftar pengguna tidak sesuai kontrak.")
  }

  return value.data.map(parseAuthUser)
}

export function parseUserResponse(value: unknown): AuthUser {
  if (!value || typeof value !== "object" || !("data" in value)) {
    throw new AuthApiError(0, "Respons autentikasi tidak sesuai kontrak.")
  }

  return parseAuthUser(value.data)
}
