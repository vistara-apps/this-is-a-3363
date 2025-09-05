import React from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import RecordButton from '../components/RecordButton'
import AlertSender from '../components/AlertSender'
import Card from '../components/Card'
import { useUser } from '../context/UserContext'

const Record = () => {
  const { recordings } = useUser()

  return (
    <div className="space-y-6 pt-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Link to="/">
          <Button variant="ghost" size="icon" className="mr-3 text-white">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Emergency Recording</h1>
          <p className="text-blue-100">Document encounters and alert contacts</p>
        </div>
      </div>

      {/* Recording Component */}
      <RecordButton />

      {/* Alert Component */}
      <AlertSender />

      {/* Previous Recordings */}
      {recordings.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Recordings ({recordings.length})
          </h3>
          <div className="space-y-3">
            {recordings.slice(0, 3).map((recording) => (
              <div key={recording.incidentId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900 text-sm">
                    {recording.recordingType} recording
                  </div>
                  <div className="text-gray-600 text-xs">
                    {new Date(recording.timestamp).toLocaleString()}
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Play
                </Button>
              </div>
            ))}
          </div>
          {recordings.length > 3 && (
            <Button variant="ghost" className="w-full mt-3">
              View All Recordings
            </Button>
          )}
        </Card>
      )}

      {/* Safety Tips */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-3">Recording Safety Tips</h3>
        <div className="space-y-2 text-blue-800 text-sm">
          <div>• Keep your phone visible and steady</div>
          <div>• Announce that you are recording</div>
          <div>• Focus on capturing audio clearly</div>
          <div>• Don't interfere with police duties</div>
          <div>• Recordings are saved locally on your device</div>
        </div>
      </Card>

      {/* Legal Note */}
      <Card className="p-6 bg-gray-50 border-gray-200">
        <p className="text-gray-700 text-sm">
          <strong>Legal Note:</strong> Recording police in public is generally legal in most states, 
          but laws vary. Check your local laws and always prioritize your safety over recording.
        </p>
      </Card>
    </div>
  )
}

export default Record