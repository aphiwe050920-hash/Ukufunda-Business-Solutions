import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Founder from './components/Founder';
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-ukufundaLight font-body selection:bg-ukufundaOrange/30">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Founder />
        <Contact />
      </main>
      
      {/* Simple Footer */}
      <footer className="bg-ukufundaGrey py-8 border-t border-white/5 text-center text-gray-500 text-sm">
        © 2026 Ukufunda Business Solutions. All rights reserved.
      </footer>
    </div>
  )
}

export default App