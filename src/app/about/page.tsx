'use client'
import React, { useState } from 'react'

const About = () => {
  const [show, setShow] = useState(false)

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6 text-center">📘 About Us</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-lg mb-4 text-center">Learn more about our development team and goals.</p>
        <div className="text-center">
          <button
            onClick={() => setShow(!show)}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
          >
            {show ? 'Hide Info' : 'Show Info'}
          </button>
        </div>

        {show && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-100 p-4 rounded shadow">
              <h2 className="font-semibold text-lg mb-2">Our Mission</h2>
              <p>To build performant, accessible, and scalable web apps using modern tech.</p>
            </div>
            <div className="bg-green-100 p-4 rounded shadow">
              <h2 className="font-semibold text-lg mb-2">Our Stack</h2>
              <p>Next.js 15, TypeScript, Tailwind CSS — nothing more, nothing less.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default About
