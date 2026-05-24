import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StepProgress from './components/StepProgress'
import Home from './pages/Home'
import Faq from './pages/Faq'
import Dashboard from './pages/Dashboard'
import Questionnaire from './pages/Questionnaire'
import Result from './pages/Result'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-gray-900 antialiased dark:bg-surface-900 dark:text-gray-100">
      <div className="pointer-events-none fixed inset-0 bg-hero-gradient opacity-60 dark:opacity-100" aria-hidden />
      <Navbar />
      <StepProgress />
      <main className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/questionnaire" element={<Questionnaire />} />
          <Route path="/result" element={<Result />} />
          <Route path="/faq" element={<Faq />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
