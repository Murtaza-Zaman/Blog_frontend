/**
 * Simulated auth service — replace with real API calls when backend is ready.
 * All functions return plain JS objects: { success, user, token, message }
 */

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Login a user with email + password.
 */
export async function login(data) {
  await delay(1500)
  // Simulate a successful login
  return {
    success: true,
    user: { id: '1', email: data.email, name: 'Demo User' },
    token: 'mock-jwt-token-abc123',
    message: 'Logged in successfully',
  }
}

/**
 * Register a new user.
 */
export async function register(data) {
  await delay(1500)
  return {
    success: true,
    user: {
      id: '2',
      email: data.email,
      name: data.fullName,
      username: data.username,
    },
    token: 'mock-jwt-token-xyz789',
    message: 'Account created successfully',
  }
}

/**
 * Check if a username is available.
 */
export async function checkUsername(username) {
  await delay(800)
  // Simulate: usernames starting with 'admin' or 'quill' are taken
  const taken = ['admin', 'quill', 'test', 'user', 'demo'].includes(
    username.toLowerCase()
  )
  return {
    success: true,
    available: !taken,
    message: taken ? 'Username is already taken' : 'Username is available',
  }
}
