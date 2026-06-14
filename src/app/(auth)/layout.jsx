/**
 * Shared layout for all (auth) routes.
 * Full-width centered, no left panel.
 */
export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#141414] items-center justify-center px-6 py-12">
      {children}
    </div>
  )
}
