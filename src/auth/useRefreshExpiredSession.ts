import { useEffect, useRef } from "react"
import { useAuth } from "react-oidc-context"

export function useRefreshExpiredSession() {
  const auth = useAuth()
  const attempted = useRef(false)

  useEffect(() => {
    if (attempted.current || auth.isLoading || auth.activeNavigator) return
    if (!auth.user?.expired || !auth.user.refresh_token) return

    attempted.current = true
    void auth.signinSilent().then((user) => {
      if (!user) void auth.removeUser()
    })
  }, [auth])
}
