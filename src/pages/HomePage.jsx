import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, FileText, Mic, AlertTriangle, Star } from 'lucide-react'
import StateSelector from '../components/StateSelector'
import Card from '../components/Card'
import Button from '../components/Button'
import RecordButton from '../components/RecordButton'

const HomePage = () => {
  const features = [
    {
      icon: Shield,
      title: 'Know Your Rights',
      description: 'State-specific guides for police interactions',
      link: '/state/CA',
      color: 'text-blue-600 bg-blue-100'
    },
    {
      icon: FileText,
      title: 'De-escalation Scripts',
      description: 'Pre-written phrases to stay safe and calm',
      link: '/scripts',
      color: 'text-green-600 bg-green-100'
    },
    {
      icon: Mic,
      title: 'Quick Recording',
      description: 'One-tap audio/video evidence capture',
      link: '/record',
      color: 'text-red-600 bg-red-100'
    }
  ]

  return (
    <div className="space-y-6 pt-6">
      {/* Hero Section */}
      <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-none">
        <div className="text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">
            Know Your Rights Cards
          </h1>
          <p className="text-blue-100 mb-6">
            Empower yourself with instant legal knowledge and preparedness during police encounters.
          </p>
          <div className="flex items-center justify-center space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-blue-100 ml-2">4.8/5 from 10,000+ users</span>
          </div>
        </div>
      </Card>

      {/* State Selector */}
      <StateSelector />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <Link key={index} to={feature.link}>
              <Card className="p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${feature.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Emergency Actions */}
      <Card className="p-6 bg-red-50 border-red-200">
        <div className="flex items-center mb-4">
          <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
          <h3 className="text-lg font-semibold text-red-900">Emergency Mode</h3>
        </div>
        <p className="text-red-700 mb-4 text-sm">
          Quick access to recording and emergency alerts when you need help immediately.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/record">
            <Button variant="destructive" className="w-full">
              <Mic className="w-4 h-4 mr-2" />
              Record Now
            </Button>
          </Link>
          <Button variant="outline" className="w-full border-red-300 text-red-700 hover:bg-red-50">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Send Alert
          </Button>
        </div>
      </Card>

      {/* Subscription CTA */}
      <Card className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white border-none">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">
            Upgrade to Premium
          </h3>
          <p className="text-purple-100 mb-4 text-sm">
            Unlimited script customization, cloud backup, and enhanced recording features.
          </p>
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
            Start Free Trial - $3/month
          </Button>
        </div>
      </Card>

      {/* Floating Record Button */}
      <RecordButton variant="floating" />
    </div>
  )
}

export default HomePage