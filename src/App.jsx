import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './layout/AppShell'
import { QualityJobs } from './pages/QualityJobs'
import { Employers } from './pages/Employers'
import { JobDetail } from './pages/JobDetail'

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/dashboard/quality-jobs" element={<QualityJobs />} />
        <Route path="/dashboard/employers" element={<Employers />} />
        <Route path="/jobs/:roleId" element={<JobDetail />} />
        <Route path="*" element={<Navigate to="/dashboard/quality-jobs" replace />} />
      </Routes>
    </AppShell>
  )
}
