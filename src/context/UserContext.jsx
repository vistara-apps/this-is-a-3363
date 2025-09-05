import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: null,
    email: null,
    subscriptionStatus: 'free',
    preferredLanguage: 'en',
    emergencyContacts: [],
    selectedState: null
  })

  const [recordings, setRecordings] = useState([])

  const updateUser = (updates) => {
    setUser(prev => ({ ...prev, ...updates }))
  }

  const addRecording = (recording) => {
    const newRecording = {
      incidentId: Date.now().toString(),
      userId: user.userId,
      timestamp: new Date().toISOString(),
      geoLocation: null,
      recordingUrl: recording.url || null,
      userNotes: recording.notes || '',
      sharedWithContacts: false,
      ...recording
    }
    setRecordings(prev => [newRecording, ...prev])
    return newRecording
  }

  // Get user's location
  const getUserLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation not supported'))
        return
      }
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => reject(error),
        { enableHighAccuracy: true, timeout: 10000 }
      )
    })
  }

  const value = {
    user,
    updateUser,
    recordings,
    addRecording,
    getUserLocation
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}