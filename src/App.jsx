import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppBar from './components/AppBar'
import HomePage from './pages/HomePage'
import StateGuide from './pages/StateGuide'
import Scripts from './pages/Scripts'
import Record from './pages/Record'
import { UserProvider } from './context/UserContext'

function App() {
  return (
    <UserProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-purple-800">
        <AppBar />
        <main className="max-w-xl mx-auto px-4 pb-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/state/:stateCode" element={<StateGuide />} />
            <Route path="/scripts" element={<Scripts />} />
            <Route path="/record" element={<Record />} />
          </Routes>
        </main>
      </div>
    </UserProvider>
  )
}

export default App