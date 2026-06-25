import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import NavbarV4 from './pages/v4/NavbarV4'
import FooterV3 from './pages/v3/FooterV3'
import HomePageV4 from './pages/v4/HomePageV4'
import UseCasesPageV4 from './pages/v4/UseCasesPageV4'
import StudiosPageV4 from './pages/v4/StudiosPageV4'
// 复用 v3 页面
import AgentsPageV2 from './pages/v3/AgentsPageV2'
import AgentXiaoyiPage from './pages/v3/AgentXiaoyiPage'
import AgentXiaoyiTryPage from './pages/v3/AgentXiaoyiTryPage'
import PricingPageV3 from './pages/v3/PricingPageV3'
import ContactPageV3 from './pages/v3/ContactPageV3'
import SignUpPage from './pages/v3/SignUpPage'
import WorkflowsPage from './pages/v3/WorkflowsPage'
import WorkflowsOverviewPage from './pages/v3/WorkflowsOverviewPageV2'
import ChatPage from './pages/v3/ChatPage'
import StudioDetailPage from './pages/v3/StudioDetailPage'
import CheckoutPage from './pages/v3/CheckoutPage'
import EcosystemPage from './pages/v3/EcosystemPage'
import PlatformPage from './pages/v4/PlatformPage'
// 用户仪表盘
import DashboardLayout from './pages/v3/dashboard/DashboardLayout'
import DashboardPage from './pages/v3/dashboard/DashboardPage'
import DashboardAccountPage from './pages/v3/dashboard/DashboardAccountPage'
import DashboardBillingPage from './pages/v3/dashboard/DashboardBillingPage'
import DashboardUsagePage from './pages/v3/dashboard/DashboardUsagePage'

const FULLSCREEN_ROUTES = ['/chat', '/dashboard', '/checkout']

function AppV4() {
  const location = useLocation()
  const isFullscreen = FULLSCREEN_ROUTES.some(
    (p) => location.pathname === p || location.pathname.startsWith(p + '/')
  )

  return (
    <div className="min-h-screen bg-warm text-ink font-sans">
      {!isFullscreen && <NavbarV4 />}
      <main>
        <Routes>
          <Route path="/" element={<HomePageV4 />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/agents" element={<AgentsPageV2 />} />
          <Route path="/agents/xiaoyi" element={<AgentXiaoyiPage />} />
          <Route path="/agents/xiaoyi/try" element={<AgentXiaoyiTryPage />} />
          <Route path="/practice" element={<UseCasesPageV4 />} />
                    <Route path="/use-cases" element={<Navigate to="/practice" replace />} />
          <Route path="/workflows" element={<WorkflowsPage />} />
          <Route path="/workflows/overview" element={<WorkflowsOverviewPage />} />
          <Route path="/studios" element={<StudiosPageV4 />} />
          <Route path="/studios/:studioId" element={<StudioDetailPage />} />
          <Route path="/pricing" element={<PricingPageV3 />} />
          <Route path="/contact" element={<ContactPageV3 />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/ecosystem" element={<EcosystemPage />} />
          <Route path="/platform" element={<PlatformPage />} />
          {/* 用户仪表盘（嵌套路由） */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="usage" element={<DashboardUsagePage />} />
            <Route path="billing" element={<DashboardBillingPage />} />
            <Route path="account" element={<DashboardAccountPage />} />
          </Route>
        </Routes>
      </main>
      {!isFullscreen && <FooterV3 />}
    </div>
  )
}

export default AppV4
