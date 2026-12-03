import React, { useState } from 'react'
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'
import { SiCodio } from 'react-icons/si'

const Connect = () => {
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  const handleEmail = (e) => setEmail(e.target.value)
  const handleSubject = (e) => setSubject(e.target.value)
  const handleMessage = (e) => setMessage(e.target.value)

  const handleSend = () => {
    if (email !== '' && subject !== '' && message !== '') {
      setStatus('success')
      setEmail('')
      setSubject('')
      setMessage('')
    } 
    else {
      setStatus('error')
    }
  }

  const handleClose = () => {
    setStatus('')
  }

  return (
    <div className="bg-[#0F172A] px-20 pt-12">
      <div
        id="cn"
        className="flex flex-row gap-8 overflow-hidden rounded-3xl bg-[#4FCBD0] px-10 py-16 text-[#0F172A]"
      >
        <div className="w-[50%]">
          <h2 className="mb-4 font-['Merriweather'] text-3xl font-bold">
            Let's Connect!
          </h2>

          <p className="font-['Inter'] text-lg leading-9 text-[#1E293B]">
            I'm currently looking for new opportunities, my inbox is always open.
            Whether you have a question or just want to say hi, I'll try my best to
            get back to you!
          </p>
        </div>

        <div id="cn-form" className="flex w-[50%] flex-col gap-5">
          <input
            type="email"
            value={email}
            onChange={handleEmail}
            placeholder="Your email"
            className="w-full rounded-lg border border-white/30 bg-white/25 px-5 py-4 font-['Inter'] text-lg text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none"
          />
          <input
            type="text"
            value={subject}
            onChange={handleSubject}
            placeholder="Subject"
            className="w-full rounded-lg border border-white/30 bg-white/25 px-5 py-4 font-['Inter'] text-lg text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none"
          />
          <textarea
            rows={4}
            value={message}
            onChange={handleMessage}
            placeholder="Your message"
            className="w-full rounded-lg border border-white/30 bg-white/25 px-5 py-4 font-['Inter'] text-lg text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="cursor-pointer rounded-xl border border-[#0F172A] bg-slate-600 px-10 py-4 font-['Inter'] text-lg font-bold text-white hover:bg-slate-700"
          >
            Send Message
          </button>
        </div>
      </div>

      <div
        id="profiles"
        className="mt-12 flex flex-col items-center justify-between gap-6 bg-[#111827] px-6 py-10 text-gray-400"
      >
        <p className="font-['Merriweather'] text-base font-semibold text-white">
          Find me on
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <a
            href="https://www.linkedin.com/in/anish-nagarkar-80b050393/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white"
          >
            <FaLinkedin />LinkedIn
          </a>
          <a
            href="https://github.com/anishn0407-stack"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white"
          >
            <FaGithub />Github
          </a>
          <a
            href="https://codolio.com/profile/an_123"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white"
          >
            <SiCodio />Codolio
          </a>
          <a
            href="mailto:anishn0407@gmail.com"
            className="flex items-center gap-2 hover:text-white"
          >
            <FaEnvelope />Email
          </a>
        </div>
      </div>

      {status === 'success' && (
  <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4">
    <div className="w-full max-w-sm rounded-2xl border border-emerald-400/40 bg-[#1E293B] p-8 text-center">
      <h3 className="text-2xl font-bold text-emerald-400">Message Sent!</h3>
      <p className="mt-3 text-sm text-gray-400">
        Thanks for reaching out. I'll get back to you soon.
      </p>
      <button
        onClick={handleClose}
        className="mt-6 w-full cursor-pointer rounded-lg bg-[#34D399] px-6 py-3 font-semibold text-black hover:bg-emerald-300"
      >
        Done
      </button>
    </div>
  </div>
)}

{status === 'error' && (
  <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4">
    <div className="w-full max-w-sm rounded-2xl border border-red-400/40 bg-[#1E293B] p-8 text-center">
      <h3 className="text-2xl font-bold text-red-400">Missing Details</h3>
      <p className="mt-3 text-sm text-gray-400">
        Please fill in all the fields.
      </p>
      <button
        onClick={handleClose}
        className="mt-6 w-full cursor-pointer rounded-lg bg-red-400 px-6 py-3 font-semibold text-black hover:bg-red-300"
      >
        Got it
      </button>
    </div>
  </div>
)}
    </div>
  )
}

export default Connect