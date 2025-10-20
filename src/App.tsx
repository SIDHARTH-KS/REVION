import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import MapPage from './pages/MapPage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ChargerProvider } from './context/ChargerContext'

export default function App(): JSX.Element {
  return (
    <ChargerProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/map" element={<MapPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ChargerProvider>
  )
}
