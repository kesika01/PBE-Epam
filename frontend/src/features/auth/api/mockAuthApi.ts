import { ApiError, type AuthApi, type AuthUser, type UserRole } from './types'

interface StoredUser extends AuthUser {
  password: string
}

const LATENCY_MS = 1100

const users = new Map<string, StoredUser>()

function seed(id: string, firstName: string, lastName: string, email: string, password: string, role: UserRole) {
  users.set(email, { id, firstName, lastName, email, password, role })
}

// Demo accounts: admin@attendx.com / Admin@1234 and user@attendx.com / User@1234
seed('u-1', 'Alex', 'Morgan', 'admin@attendx.com', 'Admin@1234', 'ADMIN')
seed('u-2', 'Sam', 'Rivera', 'user@attendx.com', 'User@1234', 'USER')

const delay = () => new Promise<void>((resolve) => setTimeout(resolve, LATENCY_MS))

const toPublicUser = ({ password: _password, ...user }: StoredUser): AuthUser => user

export const mockAuthApi: AuthApi = {
  async login({ email, password }) {
    await delay()
    const user = users.get(email.trim().toLowerCase())
    if (!user || user.password !== password) {
      throw new ApiError({
        status: 401,
        code: 'INVALID_CREDENTIALS',
        message: 'Incorrect email or password. Please try again.',
      })
    }
    return { user: toPublicUser(user), message: `Welcome back, ${user.firstName}.` }
  },

  async register({ firstName, lastName, email, password }) {
    await delay()
    const normalisedEmail = email.trim().toLowerCase()
    if (users.has(normalisedEmail)) {
      throw new ApiError({
        status: 409,
        code: 'EMAIL_ALREADY_EXISTS',
        message: 'An account with this email address already exists.',
        fieldErrors: { email: 'This email address is already registered' },
      })
    }
    const user: StoredUser = {
      id: `u-${users.size + 1}`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalisedEmail,
      password,
      role: 'USER',
    }
    users.set(normalisedEmail, user)
    return { user: toPublicUser(user), message: 'Your account has been created. You can now sign in.' }
  },
}
