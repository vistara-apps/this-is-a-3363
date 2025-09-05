import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Shield, AlertCircle, CheckCircle, X } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'

const StateGuide = () => {
  const { stateCode } = useParams()

  // Mock state data - in a real app, this would come from an API
  const stateData = {
    CA: {
      name: 'California',
      rights: [
        'You have the right to remain silent',
        'You have the right to refuse consent to search',
        'You have the right to record police interactions',
        'You have the right to ask if you are free to leave',
        'You have the right to an attorney'
      ],
      whatToDo: [
        'Keep your hands visible at all times',
        'Remain calm and polite',
        'Clearly state your rights',
        'Ask "Am I free to go?" if detained',
        'Request a lawyer if arrested'
      ],
      whatNotToSay: [
        "I don't know what I did wrong",
        "I wasn't doing anything",
        "You can search my car",
        "I don't have anything to hide",
        "I'm sorry" (can be seen as admission of guilt)'
      ],
      specificLaws: [
        'California Penal Code § 148.6 - Right to record police',
        'Vehicle Code § 2800 - Duty to stop for police',
        'Penal Code § 834a - Right to know reason for arrest'
      ]
    }
  }

  const state = stateData[stateCode] || stateData.CA

  return (
    <div className="space-y-6 pt-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Link to="/">
          <Button variant="ghost" size="icon" className="mr-3">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">{state.name} Rights Guide</h1>
          <p className="text-blue-100">Your legal rights during police encounters</p>
        </div>
      </div>

      {/* Your Rights */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <Shield className="w-5 h-5 text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900">Your Rights</h2>
        </div>
        <div className="space-y-3">
          {state.rights.map((right, index) => (
            <div key={index} className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{right}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* What to Do */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900">What to Do</h2>
        </div>
        <div className="space-y-3">
          {state.whatToDo.map((action, index) => (
            <div key={index} className="flex items-start">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                <span className="text-green-600 text-sm font-semibold">{index + 1}</span>
              </div>
              <span className="text-gray-700">{action}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* What NOT to Say */}
      <Card className="p-6 bg-red-50 border-red-200">
        <div className="flex items-center mb-4">
          <X className="w-5 h-5 text-red-600 mr-2" />
          <h2 className="text-xl font-semibold text-red-900">What NOT to Say</h2>
        </div>
        <div className="space-y-3">
          {state.whatNotToSay.map((phrase, index) => (
            <div key={index} className="flex items-start">
              <X className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
              <span className="text-red-700">{phrase}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Specific Laws */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <AlertCircle className="w-5 h-5 text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900">Relevant Laws</h2>
        </div>
        <div className="space-y-3">
          {state.specificLaws.map((law, index) => (
            <div key={index} className="bg-blue-50 p-3 rounded-lg">
              <span className="text-blue-900 font-medium">{law}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <Link to="/scripts">
          <Button variant="primary" className="w-full">
            View Scripts
          </Button>
        </Link>
        <Link to="/record">
          <Button variant="outline" className="w-full">
            Quick Record
          </Button>
        </Link>
      </div>

      {/* Emergency Contact */}
      <Card className="p-6 bg-yellow-50 border-yellow-200">
        <div className="text-center">
          <AlertCircle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
          <h3 className="font-semibold text-yellow-900 mb-2">Emergency</h3>
          <p className="text-yellow-800 text-sm mb-4">
            If you are in immediate danger, call 911. For legal emergencies, contact:
          </p>
          <Button variant="outline" className="border-yellow-400 text-yellow-800 hover:bg-yellow-100">
            ACLU Hotline: 1-877-328-2337
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default StateGuide