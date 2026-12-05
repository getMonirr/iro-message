// Single place to protect the admin. No authentication exists yet (mock mode).
// Phase 2: verify a session/JWT here and redirect to /admin/login when missing.
export async function requireAdmin(): Promise<void> {
  // TODO(auth): implement with the backend `auth` module.
}
