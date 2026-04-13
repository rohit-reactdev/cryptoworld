import React from "react"
import profile from '../assets/Image/profile.jpg'

function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#080b14] font-mono">

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

      {/* Main row — identity + stack */}
      <div className="max-w-6xl mx-auto px-8 pt-10 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

        {/* Left — identity */}
        <div className="flex flex-col gap-1">
          <p className="text-xs tracking-[0.4em] text-indigo-400 uppercase">Built by</p>
          <img
              src={profile}
              alt="Rohit Yadav"
              className="shrink-0 w-14 h-14 rounded-full border border-indigo-500/40 object-cover"
          />
          <h2 className="text-lg font-bold text-white tracking-tight">Rohit Yadav</h2>
          <p className="text-xs text-white/30">
            React Developer · Mindspring @ Bootcamp Consultancy
          </p>
        </div>

        {/* Right — stack tags */}
        <div className="flex flex-wrap gap-2">
          {['React', 'JavaScript', 'TypeScript', 'Redux', 'Tailwind CSS', 'REST APIs'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-white/40 tracking-widest uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

      </div>

      {/* Intro bio */}
      <div className="max-w-6xl mx-auto px-8 pb-10">
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex flex-col sm:flex-row gap-6 items-start">

          {/* Avatar placeholder */}
          <div className="shrink-0 w-14 h-14 rounded-full border border-indigo-500/40 bg-indigo-500/10 flex items-center justify-center text-xl font-bold text-indigo-300">
            RY
          </div>

          {/* Bio text */}
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-xs tracking-[0.3em] text-indigo-400 uppercase mb-1">About the Developer</p>
              <p className="text-sm text-white/55 leading-relaxed font-sans">
                I'm a <span className="text-white/80 font-medium">React Frontend Developer</span> with 3+ years of experience
                building interactive, responsive, and scalable web apps. Currently contributing to
                 a child-focused EdTech platform at Bootcamp Consultancy —
                delivering engaging UI experiences for learners.
              </p>
            </div>
            <p className="text-sm text-white/55 leading-relaxed font-sans">
              Passionate about clean code, intuitive interfaces, and building products that make a real impact.
              This crypto dashboard is a personal project exploring real-time data, charting, and modern React patterns.
            </p>
          </div>

        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/5 px-8 py-4 max-w-6xl mx-auto flex justify-between items-center">
        <p className="text-xs text-white/20 tracking-widest">© {new Date().getFullYear()} CryptoWorld</p>
        <p className="text-xs text-white/20 tracking-widest">Powered by CoinGecko API</p>
      </div>

    </footer>
  )
}

export default Footer;