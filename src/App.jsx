import { useCallback, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import SiteLayout from './components/SiteChrome'
import HomePage from './pages/Home'
import ProgramsPage from './pages/Programs'
import ClubPage from './pages/Club'
import CoachesPage from './pages/Coaches'
import MembershipPage from './pages/Membership'
import ContactPage from './pages/Contact'
import NotFoundPage from './pages/NotFound'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('All Access')
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  const openBooking = useCallback((plan = 'All Access') => {
    setSelectedPlan(plan)
    setBookingOpen(true)
  }, [])

  const closeBooking = useCallback(() => {
    setBookingOpen(false)
  }, [])

  return (
    <SiteLayout
      onBook={openBooking}
      bookingOpen={bookingOpen}
      selectedPlan={selectedPlan}
      onCloseBooking={closeBooking}
    >
      <motion.div
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage onBook={openBooking} />} />
          <Route path="/programs" element={<ProgramsPage onBook={openBooking} />} />
          <Route path="/club" element={<ClubPage onBook={openBooking} />} />
          <Route path="/coaches" element={<CoachesPage onBook={openBooking} />} />
          <Route path="/membership" element={<MembershipPage onBook={openBooking} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </SiteLayout>
  )
}
