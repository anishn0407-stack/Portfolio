import React, { useState, useEffect } from 'react'
import profile from '../assets/anish1.jpg'

const FULL_NAME = 'Anish Nagarkar'
const TYPING_SPEED = 120
const DELETING_SPEED = 60
const PAUSE_AFTER_TYPING = 3000
const PAUSE_BEFORE_RETYPE = 500
const RESUME_URL = '/AnishN.pdf'

function HandleClick(url){
  window.open(url)
}

const easeOutCubic = (progress) => {
  return 1 - Math.pow(1 - progress, 3)
}

const CountUp = ({ end, duration = 1500, pause = 3000 }) => {
  const [count, setCount] = useState(0)

  const runLoop = () => {
    let frameId
    let timeoutId
    let startTime

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      setCount(Math.round(end * easeOutCubic(progress)))

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        timeoutId = setTimeout(restart, pause)
      }
    }

    const restart = () => {
      startTime = performance.now()
      setCount(0)
      frameId = requestAnimationFrame(tick)
    }

    restart()

    const stopLoop = () => {
      cancelAnimationFrame(frameId)
      clearTimeout(timeoutId)
    }
    return stopLoop
  }

  useEffect(runLoop, [end, duration, pause])

  return <>{count}</>
}

const Hero = () => {
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const isFullyTyped = () => {
    return !isDeleting && text === FULL_NAME
  }

  const isFullyDeleted = () => {
    return isDeleting && text === ''
  }

  const getNextText = () => {
    if (isDeleting) {
      return FULL_NAME.slice(0, text.length - 1)
    }
    return FULL_NAME.slice(0, text.length + 1)
  }

  const stepText = () => {
    setText(getNextText())
  }

  const startDeleting = () => {
    setIsDeleting(true)
  }

  const startTyping = () => {
    setIsDeleting(false)
  }

  const getDelay = () => {
    if (isFullyTyped()) return PAUSE_AFTER_TYPING
    if (isFullyDeleted()) return PAUSE_BEFORE_RETYPE
    return isDeleting ? DELETING_SPEED : TYPING_SPEED
  }

  const getAction = () => {
    if (isFullyTyped()) return startDeleting
    if (isFullyDeleted()) return startTyping
    return stepText
  }

  const scheduleNextStep = () => {
    const timeout = setTimeout(getAction(), getDelay())
    const cancelTimeout = () => clearTimeout(timeout)
    return cancelTimeout
  }

  useEffect(scheduleNextStep, [text, isDeleting])

  const openResume = () => {
    HandleClick(RESUME_URL)
  }

  return (
    <div id='hero' className="min-h-screen flex flex-col bg-[#0F172A] px-16 lg:px-24 py-16">
      <div className="flex items-center justify-between flex-1 mb-20">
        <div id='hero-desc' className="w-[60%] space-y-6">
          <div id='hero-desc-head'>
            <h1 className="text-3xl font-semibold font-['Merriweather'] text-emerald-400">
              Hello, I'm
            </h1>
            <h2 className="mt-2 text-6xl font-bold font-['Merriweather'] text-white min-h-[1.2em]">
              {text}
              <span className="text-emerald-400 cursor-blink">|</span>
            </h2>
          </div>

          <div id='hero-desc-para' className="max-w-xl">
            <p className="text-lg leading-8 text-gray-400 mb-10">
              I'm a Computer Engineering undergraduate passionate about
              software development and problem-solving. I enjoy exploring
              new technologies, building practical projects, and sharpening my
              programming skills through competitive coding. Always curious,
              always learning, and driven to turn ideas into meaningful solutions.
            </p>
            <button className="bg-[#ffffff] text-[#0F172A] px-6 py-2 rounded-lg font-semibold cursor-pointer" onClick={openResume}>Resume</button>
          </div>
        </div>

        <div id='hero-image' className="w-[40%] flex justify-center">
          <img
            src={profile}
            alt='Profile'
            className="w-80 h-100 rounded-full object-cover border-2 border-emerald-400/30"
          />
        </div>
      </div>

      <div id="info" className="flex justify-between gap-10 mt-12">
        <div id='info1'>
          <h2 className="text-4xl font-bold text-white">CE</h2>
          <p className="text-gray-400 mt-2">
            Dwarkadas J Sanghvi College of Engineering
          </p>
        </div>

        <div id='info2'>
          <h2 className="text-4xl font-bold text-white">
            <CountUp end={4} duration={1200} pause={3000} />
            <span className="text-gray-400">+</span>
          </h2>
          <p className="text-gray-400 mt-2">Projects</p>
        </div>

        <div id='info3'>
          <h2 className="text-4xl font-bold text-white">9.64</h2>
          <p className="text-gray-400 mt-2">CGPA</p>
        </div>

        <div id='info4'>
          <h2 className="text-4xl font-bold text-white">
            <CountUp end={100} duration={2000} pause={3000} />
            <span className="text-gray-400">+</span>
          </h2>
          <p className="text-gray-400 mt-2">Leetcode questions</p>
        </div>
      </div>
    </div>
  )
}

export default Hero