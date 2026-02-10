import React from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppStateProvider, useAppState } from './state/AppState.jsx'
import AppShell from './components/AppShell.jsx'

import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import CasesPage from './pages/CasesPage.jsx'
import CaseDetailsPage from './pages/CaseDetailsPage.jsx'
import TeamPage from './pages/TeamPage.jsx'
import AnalyticsPage from './pages/AnalyticsPage.jsx'

function GuardedApp() {
  const { session } = useAppState()
  const location = useLocation()

  if (!session?.isAuthed) {
    return <LoginPage redirectTo={location.pathname} />
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/cases" element={<CasesPage />} />
        <Route path="/cases/:caseId" element={<CaseDetailsPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}

export default function App() {
  return (
    <AppStateProvider>
      <GuardedApp />
    </AppStateProvider>
  )
}
