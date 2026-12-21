
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import './App.css'

import Home from './pages/Home'
import About from './pages/About'
import Branches from './pages/Branches'
import BranchDetails from './pages/BranchDetails'
import Leadership from './pages/Leadership'
import Ministries from './pages/Ministries'
import Sermons from './pages/Sermons'
import Media from './pages/Media'
import Events from './pages/Events'
import Announcements from './pages/Announcements'
import Contact from './pages/Contact'

import AdminLogin from './pages/admin/AdminLogin'
import AdminGuard from './components/AdminGuard'
import Dashboard from './pages/admin/Dashboard'
import ManageHomepage from './pages/admin/ManageHomepage'
import ManageEvents from './pages/admin/ManageEvents'
import ManageAnnouncements from './pages/admin/ManageAnnouncements'
import ManageSermons from './pages/admin/ManageSermons'
import ManageBranches from './pages/admin/ManageBranches'
import ManageMinistries from './pages/admin/ManageMinistries'
import ManagePastors from './pages/admin/ManagePastors'
import ManageMedia from './pages/admin/ManageMedia'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/branches" element={<Branches />} />
          <Route path="/branches/:branchSlug" element={<BranchDetails />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/ministries" element={<Ministries />} />
          <Route path="/sermons" element={<Sermons />} />
          <Route path="/media" element={<Media />} />
          <Route path="/events" element={<Events />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <AdminGuard>
              <AdminLayout />
            </AdminGuard>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="homepage" element={<ManageHomepage />} />
          <Route path="events" element={<ManageEvents />} />
          <Route path="announcements" element={<ManageAnnouncements />} />
          <Route path="sermons" element={<ManageSermons />} />
          <Route path="branches" element={<ManageBranches />} />
          <Route path="ministries" element={<ManageMinistries />} />
          <Route path="leadership" element={<ManagePastors />} />
          <Route path="media" element={<ManageMedia />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
