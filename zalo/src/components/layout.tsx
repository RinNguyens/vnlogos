// Two screens, as two tabs at the bottom: the shop QR stand and the lì xì card.
import { getSystemInfo } from "zmp-sdk"
import { AnimationRoutes, App, BottomNavigation, Icon, Route, SnackbarProvider, ZMPRouter, useLocation, useNavigate } from "zmp-ui"
import type { AppProps } from "zmp-ui/app"

import QrPage from "../pages/qr"
import LixiPage from "../pages/lucky-money"

function theme(): AppProps["theme"] {
  try { return getSystemInfo().zaloTheme === "dark" ? "dark" : "light" } catch { return "light" }
}

function Tabs() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return (
    <BottomNavigation fixed activeKey={pathname === "/lucky-money" ? "/lucky-money" : "/"} onChange={(key) => navigate(key, { animate: false })}>
      <BottomNavigation.Item key="/" itemKey="/" label="Bảng QR" icon={<Icon icon="zi-qrline" />} activeIcon={<Icon icon="zi-qrline" />} />
      <BottomNavigation.Item key="/lucky-money" itemKey="/lucky-money" label="Lì xì" icon={<Icon icon="zi-heart" />} activeIcon={<Icon icon="zi-heart-solid" />} />
    </BottomNavigation>
  )
}

const Layout = () => (
  <App theme={theme()}>
    <SnackbarProvider>
      <ZMPRouter>
        <AnimationRoutes>
          <Route path="/" element={<QrPage />} />
          <Route path="/lucky-money" element={<LixiPage />} />
        </AnimationRoutes>
        <Tabs />
      </ZMPRouter>
    </SnackbarProvider>
  </App>
)
export default Layout
