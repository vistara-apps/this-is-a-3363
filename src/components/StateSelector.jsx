import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, MapPin } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Card from './Card'
import Button from './Button'

const StateSelector = () => {
  const navigate = useNavigate()
  const { user, updateUser } = useUser()
  const [isOpen, setIsOpen] = useState(false)

  const states = [
    { code: 'CA', name: 'California' },
    { code: 'NY', name: 'New York' },
    { code: 'TX', name: 'Texas' },
    { code: 'FL', name: 'Florida' },
    { code: 'IL', name: 'Illinois' },
    { code: 'PA', name: 'Pennsylvania' },
    { code: 'OH', name: 'Ohio' },
    { code: 'GA', name: 'Georgia' },
    { code: 'NC', name: 'North Carolina' },
    { code: 'MI', name: 'Michigan' }
  ]

  const handleStateSelect = (state) => {
    updateUser({ selectedState: state.code })
    setIsOpen(false)
    navigate(`/state/${state.code}`)
  }

  const selectedState = states.find(s => s.code === user.selectedState)

  return (
    <Card className="p-6">
      <div className="flex items-center mb-4">
        <MapPin className="w-5 h-5 text-primary mr-2" />
        <h3 className="text-lg font-semibold text-gray-900">Select Your State</h3>
      </div>
      
      <div className="relative">
        <Button
          variant="outline"
          className="w-full justify-between"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{selectedState ? selectedState.name : 'Choose your state'}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </Button>
        
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
            {states.map((state) => (
              <button
                key={state.code}
                className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-base border-b border-gray-100 last:border-b-0"
                onClick={() => handleStateSelect(state)}
              >
                <div className="font-medium text-gray-900">{state.name}</div>
                <div className="text-sm text-gray-500">{state.code}</div>
              </button>
            ))}
          </div>
        )}
      </div>
      
      {selectedState && (
        <div className="mt-4">
          <Button 
            variant="primary" 
            className="w-full"
            onClick={() => navigate(`/state/${selectedState.code}`)}
          >
            View {selectedState.name} Rights Guide
          </Button>
        </div>
      )}
    </Card>
  )
}

export default StateSelector