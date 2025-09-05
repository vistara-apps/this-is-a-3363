import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Shield, Home, FileText, Mic, Settings } from 'lucide-react'

const AppBar = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/scripts', icon: FileText, label: 'Scripts' },
    { path: '/record', icon: Mic, label: 'Record' },
  ]

  return (
    <>
      {/* Top Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Shield className="w-8 h-8 text-white" />
              <span className="text-white font-semibold text-lg">KnowYourRights</span>
            </Link>
            <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-base">
              <Settings className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 z-50">
        <div className="max-w-xl mx-auto px-4">
          <div className="flex justify-around py-2">
            {navItems.map(({ path, icon: Icon, label }) => {
              const isActive = location.pathname === path
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex flex-col items-center py-2 px-3 rounded-lg transition-base ${
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-gray-600 hover:text-primary hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="text-xs font-medium">{label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </nav>
    </>
  )
}

export default AppBar