import React, { useState, useRef } from 'react'
import { Mic, Square, Video, Pause, Play } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Button from './Button'
import Card from './Card'

const RecordButton = ({ variant = 'large' }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [recordingType, setRecordingType] = useState('audio') // 'audio' or 'video'
  const { addRecording, getUserLocation } = useUser()
  
  const mediaRecorderRef = useRef(null)
  const streamRef = useRef(null)
  const timerRef = useRef(null)
  const chunksRef = useRef([])

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1)
    }, 1000)
  }

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const startRecording = async () => {
    try {
      // Get user location
      let location = null
      try {
        location = await getUserLocation()
      } catch (error) {
        console.warn('Could not get location:', error.message)
      }

      // Get media stream
      const constraints = recordingType === 'video' 
        ? { video: true, audio: true }
        : { audio: true }
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      streamRef.current = stream

      // Setup media recorder
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { 
          type: recordingType === 'video' ? 'video/webm' : 'audio/webm' 
        })
        const url = URL.createObjectURL(blob)
        
        // Save recording
        const recording = {
          recordingUrl: url,
          geoLocation: location,
          recordingType,
          duration: recordingTime,
          userNotes: `${recordingType} recording - ${formatTime(recordingTime)}`
        }
        
        addRecording(recording)
        
        // Cleanup
        stream.getTracks().forEach(track => track.stop())
        setRecordingTime(0)
      }

      mediaRecorder.start()
      setIsRecording(true)
      startTimer()

    } catch (error) {
      console.error('Error starting recording:', error)
      alert('Could not start recording. Please check your permissions.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      setIsPaused(false)
      stopTimer()
    }
  }

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume()
        startTimer()
      } else {
        mediaRecorderRef.current.pause()
        stopTimer()
      }
      setIsPaused(!isPaused)
    }
  }

  if (variant === 'floating') {
    return (
      <div className="fixed bottom-24 right-4 z-40">
        <Button
          variant="destructive"
          size="icon"
          className="w-16 h-16 rounded-full shadow-lg"
          onClick={isRecording ? stopRecording : startRecording}
        >
          {isRecording ? <Square className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </Button>
      </div>
    )
  }

  return (
    <Card className="p-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Emergency Recording
        </h3>
        
        {!isRecording && (
          <div className="mb-4">
            <div className="flex justify-center space-x-4 mb-4">
              <Button
                variant={recordingType === 'audio' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setRecordingType('audio')}
              >
                <Mic className="w-4 h-4 mr-2" />
                Audio
              </Button>
              <Button
                variant={recordingType === 'video' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setRecordingType('video')}
              >
                <Video className="w-4 h-4 mr-2" />
                Video
              </Button>
            </div>
          </div>
        )}

        {isRecording && (
          <div className="mb-4">
            <div className="text-2xl font-mono font-bold text-red-600 mb-2">
              {formatTime(recordingTime)}
            </div>
            <div className="flex justify-center items-center space-x-2">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
              <span className="text-red-600 font-medium">
                Recording {recordingType}...
              </span>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {!isRecording ? (
            <Button
              variant="destructive"
              size="lg"
              className="w-full"
              onClick={startRecording}
            >
              <Mic className="w-5 h-5 mr-2" />
              Start Recording
            </Button>
          ) : (
            <div className="flex space-x-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={pauseRecording}
              >
                {isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                {isPaused ? 'Resume' : 'Pause'}
              </Button>
              <Button
                variant="destructive"
                className="flex-1"
                onClick={stopRecording}
              >
                <Square className="w-4 h-4 mr-2" />
                Stop
              </Button>
            </div>
          )}
        </div>

        <p className="text-sm text-gray-600 mt-4">
          Recordings are saved locally on your device and can be shared with emergency contacts.
        </p>
      </div>
    </Card>
  )
}

export default RecordButton