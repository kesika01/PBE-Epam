export type UserRole = 'ADMIN' | 'USER'

export interface AuthUser {
  id: string
  firstName: string
  lastName: string
  email: string
  role: UserRole
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  firstName: string
  lastName: string
  email: string
  password: string
}

export interface AuthResponse {
  user: AuthUser
  message: string
}

export interface AuthApi {
  login(request: LoginRequest): Promise<AuthResponse>
  register(request: RegisterRequest): Promise<AuthResponse>
}

export interface ApiErrorInit {
  status: number
  code: string
  message: string
  fieldErrors?: Record<string, string>
}

/** Normalised error thrown by every API service; map backend error bodies onto it. */
export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly fieldErrors: Record<string, string>

  constructor({ status, code, message, fieldErrors = {} }: ApiErrorInit) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fieldErrors = fieldErrors
  }
}

export const getErrorMessage = (error: unknown, fallback = 'Something went wrong. Please try again.') =>
  error instanceof ApiError ? error.message : fallback
