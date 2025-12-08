'use client'

import {cn} from '@components/lib/utils'
import VolumeUpIcon from '@mui/icons-material/VolumeUp'
import VolumeOffIcon from '@mui/icons-material/VolumeOff'
import {motion} from 'motion/react'
import {useEffect, useRef, useState} from 'react'

interface MusicPlayerProps {
  className?: string
}

/**
 * Background music player with mute/unmute toggle.
 * Auto-plays on page load (when browser allows) and loops continuously.
 */
export default function MusicPlayer({className}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    // Create audio element
    const audio = new Audio('/music/carry-you-home.mp3')
    audio.loop = true
    audio.volume = 0.5
    audioRef.current = audio

    // Attempt to auto-play
    const playPromise = audio.play()

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
        })
        .catch(() => {
          // Auto-play was blocked, wait for user interaction
          const handleFirstInteraction = () => {
            audio.play().then(() => {
              setIsPlaying(true)
            })
            document.removeEventListener('click', handleFirstInteraction)
          }
          document.addEventListener('click', handleFirstInteraction)
        })
    }

    // Cleanup on unmount
    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [])

  const toggleMute = () => {
    if (audioRef.current) {
      const newMuted = !isMuted
      audioRef.current.muted = newMuted
      setIsMuted(newMuted)

      // If not playing yet, try to play on first interaction
      if (!isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true)
        })
      }
    }
  }

  return (
    <motion.button
      onClick={toggleMute}
      className={cn('transition-opacity hover:opacity-70', className)}
      aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      whileTap={{scale: 0.9}}
    >
      {isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
    </motion.button>
  )
}
