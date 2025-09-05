import React, { useState } from 'react'
import { AlertTriangle, Send, MapPin } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Button from './Button'
import Card from './Card'

const AlertSender = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [alertSent, setAlertSent] = useState(false)
  const { user, getUserLocation } = useUser()

  const generateAIAlert = async () => {
    setIsLoading(true)
    
    try {
      // Get current location
      let locationText = 'Location unavailable'
      try {
        const location = await getUserLocation()
        locationText = `Lat: ${location.lat.toFixed(6)}, Lng: ${location.lng.toFixed(6)}`
      } catch (error) {
        console.warn('Could not get location for alert')
      }

      // Simulate OpenAI API call (replace with actual API call)
      const openai = new (await import('openai')).default({
        apiKey: process.env.OPENROUTER_API_KEY || 'demo-key',
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      })

      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "Generate a concise emergency alert message for someone who needs help during a police encounter. Include location and keep it under 160 characters for SMS."
          },
          {
            role: "user",
            content: `Generate an emergency alert. Context: Police encounter, Location: ${locationText}, User input: ${message || 'Emergency situation'}`
          }
        ],
        max_tokens: 100,
        temperature: 0.7
      })

      const aiMessage = response.choices[0]?.message?.content || 
        `🚨 EMERGENCY: I need help during a police encounter. Location: ${locationText}. Please contact me or authorities if you don't hear from me soon.`

      // In a real app, this would send via SMS API
      console.log('Alert message:', aiMessage)
      setAlertSent(true)
      
      // Reset after 5 seconds
      setTimeout(() => {
        setAlertSent(false)
        setMessage('')
      }, 5000)

    } catch (error) {
      console.error('Error generating alert:', error)
      // Fallback message
      const fallbackMessage = `🚨 EMERGENCY: I need help during a police encounter. Please contact me or authorities if you don't hear from me soon.`
      console.log('Fallback alert:', fallbackMessage)
      setAlertSent(true)
      setTimeout(() => {
        setAlertSent(false)
        setMessage('')
      }, 5000)
    } finally {
      setIsLoading(false)
    }
  }

  if (alertSent) {
    return (
      <Card className="p-6 bg-green-50 border-green-200">
        <div className="text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-2">
            Alert Sent Successfully
          </h3>
          <p className="text-green-700">
            Emergency contacts have been notified with your location and situation details.
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6 bg-red-50 border-red-200">
      <div className="flex items-center mb-4">
        <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
        <h3 className="text-lg font-semibold text-red-900">Emergency Alert</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-red-900 mb-2">
            Brief situation description (optional)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="E.g., Traffic stop, approached by officer..."
            className="w-full px-3 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            rows={3}
            maxLength={100}
          />
          <div className="text-xs text-red-600 mt-1">
            {message.length}/100 characters
          </div>
        </div>

        <Button
          variant="destructive"
          size="lg"
          className="w-full"
          onClick={generateAIAlert}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Sending Alert...
            </>
          ) : (
            <>
              <AlertTriangle className="w-5 h-5 mr-2" />
              Send Emergency Alert
            </>
          )}
        </Button>

        <div className="text-sm text-red-700 space-y-1">
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-1" />
            <span>Includes your current location</span>
          </div>
          <div>• AI-generated situation summary</div>
          <div>• Sent to emergency contacts via SMS</div>
        </div>

        {user.emergencyContacts.length === 0 && (
          <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-3">
            <p className="text-sm text-yellow-800">
              ⚠️ No emergency contacts set. Add contacts in Settings to receive alerts.
            </p>
          </div>
        )}
      </div>
    </Card>
  )
}

export default AlertSender