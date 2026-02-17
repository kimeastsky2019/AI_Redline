import { useState } from 'react'
import { LandingPage } from './pages/home/components/LandingPage'
import { FinanceDemo } from './pages/home/components/FinanceDemo'
import { EnergyDemo } from './pages/home/components/EnergyDemo'
import DashboardPage from '@/pages/dashboard'

type AppView = 'landing' | 'finance' | 'energy' | 'governance'

function App() {
  const [currentView, setCurrentView] = useState<AppView>('governance')

  return (
    <>
      {currentView === 'landing' && (
        <LandingPage onSelectDomain={(domain) => setCurrentView(domain)} />
      )}
      {currentView === 'finance' && (
        <FinanceDemo onBack={() => setCurrentView('landing')} />
      )}
      {currentView === 'energy' && (
        <EnergyDemo onBack={() => setCurrentView('landing')} />
      )}
      {currentView === 'governance' && (
        <div className="relative">
          <button
            onClick={() => setCurrentView('landing')}
            className="fixed top-4 right-4 z-50 rounded-full bg-black/50 px-4 py-2 text-white hover:bg-black/70"
          >
            Back to Home
          </button>
          <DashboardPage />
        </div>
      )}
    </>
  )
}

export default App
