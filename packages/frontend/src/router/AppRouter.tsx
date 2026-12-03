import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { RoleGate } from '@/components/RoleGate'
import { Spinner } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { LandingPage } from '@/pages/Landing/LandingPage'
import { LoginPage } from '@/pages/Login'
import { NotFoundPage } from '@/pages/placeholders'
import { SetPasswordPage } from '@/pages/SetPassword'
import { homePathFor } from './redirect'
import { portals } from './routes'

// The shared-components examples page exists only under `vite` dev. In a
// production build `import.meta.env.DEV` is false, so the import is dropped
// and the page is not in the bundle.
const UiExamples = import.meta.env.DEV ? lazy(() => import('@/pages/dev/UiExamples')) : null

/** `/`: the public landing page for visitors; a signed-in user goes straight to their own portal. */
function Home() {
  const { status, session } = useAuth()
  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center gap-3 text-ink-muted">
        <Spinner className="h-5 w-5" />
        <p role="status" className="text-sm">
          Checking your session…
        </p>
      </div>
    )
  }
  if (status === 'authenticated' && session) return <Navigate to={homePathFor(session)} replace />
  return <LandingPage />
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      {/* Public: the one-time link in the fragment is the credential (FMS-78). */}
      <Route path="/set-password" element={<SetPasswordPage />} />
      {UiExamples && (
        <Route
          path="/dev/ui"
          element={
            <Suspense fallback={null}>
              <UiExamples />
            </Suspense>
          }
        />
      )}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          {portals
            .flatMap((portal) => portal.routes)
            .map(({ path, element, permission }) => (
              <Route
                key={path}
                path={path}
                element={permission ? <RoleGate permission={permission}>{element}</RoleGate> : element}
              />
            ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
