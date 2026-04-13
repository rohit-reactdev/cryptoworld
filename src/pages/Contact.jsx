import React, { useState } from "react"

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#080b14] text-white font-mono flex items-center justify-center px-6 relative overflow-hidden">

      {/* Background glow blobs */}
      <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative w-full max-w-lg">

        {/* Top accent line */}
        <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-10">

          {!submitted ? (
            <>
              {/* Header */}
              <div className="mb-10 text-center">
                <p className="text-xs tracking-[0.4em] text-indigo-400 uppercase mb-3">Get in Touch</p>
                <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
                <p className="mt-2 text-xs text-white/30">We'll get back to you within 24 hours</p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs tracking-widest text-white/40 uppercase">Full Name</label>
                  <input
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Rohit Sharma"
                    required
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-white/8 transition-all duration-200"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs tracking-widest text-white/40 uppercase">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="rohit@example.com"
                    required
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-white/8 transition-all duration-200"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs tracking-widest text-white/40 uppercase">Phone</label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-white/8 transition-all duration-200"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs tracking-widest text-white/40 uppercase">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    required
                    rows={4}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-white/8 transition-all duration-200 resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="mt-2 w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-xs tracking-widest uppercase font-semibold transition-all duration-200"
                >
                  Send Message
                </button>

              </form>
            </>
          ) : (
            /* Success State */
            <div className="text-center py-10 flex flex-col items-center gap-5">
              <div className="w-16 h-16 rounded-full border border-indigo-500/40 bg-indigo-500/10 flex items-center justify-center text-2xl">
                ✓
              </div>
              <div>
                <p className="text-xs tracking-[0.4em] text-indigo-400 uppercase mb-2">Message Sent</p>
                <h2 className="text-2xl font-bold">Thanks, {form.name.split(' ')[0]}!</h2>
                <p className="mt-2 text-xs text-white/30">We'll reach you at {form.email}</p>
              </div>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }) }}
                className="mt-4 px-6 py-2 rounded-xl border border-white/10 text-xs tracking-widest uppercase text-white/50 hover:text-white hover:border-white/30 transition-all duration-200"
              >
                Send Another
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default Contact;