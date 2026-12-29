import type { AuthApi } from './types'
import { mockAuthApi } from './mockAuthApi'

/**
 * Single entry point used by the UI. To connect the Spring Boot backend, implement
 * `AuthApi` over HTTP (POST /api/auth/login, /api/auth/register, mapping error bodies
 * to `ApiError`) and export it here instead of the mock.
 */
export const authService: AuthApi = mockAuthApi
