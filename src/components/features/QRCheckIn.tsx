import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { QrCode, CheckCircle, Star, Gift, Zap } from 'lucide-react'
import QRCode from 'qrcode'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../ui/toast'

interface QRCheckInProps {
  sessionId?: string
  sessionTitle?: string
  points?: number
  onCheckIn?: (sessionId: string) => void
}

const QRCheckIn: React.FC<QRCheckInProps> = ({ 
  sessionId, 
  sessionTitle = 'Current Session',
  points = 50,
  onCheckIn 
}) => {
  const { user } = useAuth()
  const { addToast } = useToast()
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const [checkInAnimation, setCheckInAnimation] = useState(false)

  useEffect(() => {
    generateQRCode()
  }, [user, sessionId])

  const generateQRCode = async () => {
    try {
      const checkInData = {
        userId: user?.id,
        sessionId: sessionId || 'general',
        timestamp: Date.now(),
        eventId: 'current-event'
      }
      
      const qrData = `syncsphere://checkin/${btoa(JSON.stringify(checkInData))}`
      const qrCodeDataUrl = await QRCode.toDataURL(qrData, {
        width: 200,
        margin: 2,
        color: {
          dark: '#1f2937',
          light: '#ffffff'
        }
      })
      
      setQrCodeUrl(qrCodeDataUrl)
    } catch (error) {
      console.error('Error generating QR code:', error)
    }
  }

  const handleCheckIn = async () => {
    if (isCheckedIn) return

    setCheckInAnimation(true)
    
    try {
      // Simulate API call for check-in
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setIsCheckedIn(true)
      
      addToast({
        type: 'success',
        title: 'Check-in Successful! 🎉',
        message: `You earned ${points} points for attending ${sessionTitle}`
      })

      if (onCheckIn && sessionId) {
        onCheckIn(sessionId)
      }

      // Reset animation after completion
      setTimeout(() => setCheckInAnimation(false), 2000)
      
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Check-in Failed',
        message: 'Please try again or contact event staff'
      })
      setCheckInAnimation(false)
    }
  }

  const refreshQRCode = () => {
    generateQRCode()
    addToast({
      type: 'info',
      title: 'QR Code Refreshed',
      message: 'Your check-in code has been updated'
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <QrCode className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Quick Check-in</h3>
        </div>
        
        <p className="text-sm text-gray-600 mb-6">
          Show this QR code to event staff or scan at check-in stations
        </p>

        {/* QR Code Display */}
        <div className="relative mb-6">
          <motion.div
            animate={checkInAnimation ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5 }}
            className={`mx-auto w-48 h-48 bg-white rounded-xl border-4 flex items-center justify-center ${
              isCheckedIn ? 'border-green-500' : 'border-gray-200'
            }`}
          >
            {isCheckedIn ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-center"
              >
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-2" />
                <p className="text-green-600 font-semibold">Checked In!</p>
              </motion.div>
            ) : qrCodeUrl ? (
              <img 
                src={qrCodeUrl} 
                alt="Check-in QR Code" 
                className="w-full h-full object-contain rounded-lg"
              />
            ) : (
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            )}
          </motion.div>

          {/* Points Badge */}
          {!isCheckedIn && (
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-2 -right-2 bg-yellow-500 text-white rounded-full px-3 py-1 text-sm font-bold flex items-center space-x-1"
            >
              <Star size={14} />
              <span>{points} pts</span>
            </motion.div>
          )}
        </div>

        {/* Session Info */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h4 className="font-medium text-gray-900 mb-2">{sessionTitle}</h4>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Star size={14} className="text-yellow-500" />
              <span>{points} points</span>
            </div>
            <div className="flex items-center space-x-1">
              <Zap size={14} className="text-blue-500" />
              <span>Instant check-in</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {!isCheckedIn ? (
            <>
              <button
                onClick={handleCheckIn}
                disabled={checkInAnimation}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {checkInAnimation ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Checking In...</span>
                  </div>
                ) : (
                  'Manual Check-in'
                )}
              </button>
              
              <button
                onClick={refreshQRCode}
                className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200 text-sm"
              >
                Refresh QR Code
              </button>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-50 border border-green-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-center space-x-2 text-green-700">
                <Gift size={16} />
                <span className="font-medium">+{points} points earned!</span>
              </div>
              <p className="text-sm text-green-600 mt-1">
                Thank you for attending {sessionTitle}
              </p>
            </motion.div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            {isCheckedIn 
              ? 'You have successfully checked in to this session'
              : 'Present this QR code to event staff or scan at designated check-in points'
            }
          </p>
        </div>
      </div>
    </div>
  )
}

export default QRCheckIn
