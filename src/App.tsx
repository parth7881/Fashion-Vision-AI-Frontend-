import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'

// Pages
import WelcomePage from './pages/WelcomePage'
import MirrorPage from './pages/MirrorPage'
import VirtualTryOnPage from './pages/VirtualTryOnPage'
import BodyAnalysisPage from './pages/BodyAnalysisPage'
import RecommendationsPage from './pages/RecommendationsPage'
import CheckoutPage from './pages/CheckoutPage'
import HelpPage from './pages/HelpPage'
import ErrorPage from './pages/ErrorPage'

// Layout
import MirrorLayout from '@components/layouts/MirrorLayout'

// Store
import { useMirrorStore } from '@store/mirrorStore'

// Utils
import { initializeAnalytics } from '@services/analytics'
import { startSessionTimer } from '@utils/sessionManager'

function App() {
  const { initializeSession } = useMirrorStore()

  useEffect(() => {
    // Initialize application
    initializeSession()
    initializeAnalytics()
    startSessionTimer()

    // Setup camera permissions
    navigator.mediaDevices.getUserMedia({ video: true })
      .catch(error => {
        console.warn('Camera permission denied:', error)
        // Continue without camera - will show error message when camera is needed
      })

    // Handle visibility change (mirror going to sleep)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Mirror screen went dark
        useMirrorStore.getState().pauseCamera()
      } else {
        // Mirror screen woke up
        useMirrorStore.getState().resumeCamera()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [initializeSession])

  return (
    <Router>
      <Routes>
        {/* Entry Point */}
        <Route path="/" element={<WelcomePage />} />

        {/* Mirror View */}
        <Route path="/mirror" element={<MirrorLayout><MirrorPage /></MirrorLayout>} />

        {/* Virtual Try-On */}
        <Route path="/tryon" element={<MirrorLayout><VirtualTryOnPage /></MirrorLayout>} />
        <Route path="/tryon/:categoryId" element={<MirrorLayout><VirtualTryOnPage /></MirrorLayout>} />
        <Route path="/tryon/:categoryId/:itemId" element={<MirrorLayout><VirtualTryOnPage /></MirrorLayout>} />

        {/* Body Analysis */}
        <Route path="/analysis" element={<MirrorLayout><BodyAnalysisPage /></MirrorLayout>} />

        {/* Recommendations */}
        <Route path="/recommendations" element={<MirrorLayout><RecommendationsPage /></MirrorLayout>} />

        {/* Checkout */}
        <Route path="/checkout" element={<MirrorLayout><CheckoutPage /></MirrorLayout>} />

        {/* Help */}
        <Route path="/help" element={<MirrorLayout><HelpPage /></MirrorLayout>} />

        {/* Error */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Router>
  )
}

export default App
