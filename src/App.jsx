
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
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
import Contact from './pages/Contact'
import AdminLogin from './pages/admin/AdminLogin'

function PagePlaceholder({ title }) {
  return (
    <section className="container" style={{ paddingBlock: '80px' }}>
      <h1>{title}</h1>
      <p>This page is under construction.</p>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public website */}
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
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Administrator area — separate from public layout */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
          />
        <Route
          path="/admin/dashboard"
          element={<PagePlaceholder title="Admin Dashboard" />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
