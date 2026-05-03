'use client'
import { useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" />
      </div>
      <div className="form-group">
        <label htmlFor="phone">Phone (optional)</label>
        <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="0400 000 000" />
      </div>
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required value={form.message} onChange={handleChange} placeholder="What are you looking to achieve?" />
      </div>
      <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
      {status === 'success' && <p className="form-status success">✓ Message sent — we'll be in touch soon.</p>}
      {status === 'error' && <p className="form-status error">Something went wrong. Try calling us directly.</p>}
    </form>
  )
}
