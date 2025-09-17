'use client'
import React, { useState } from 'react'

const Home = () => {
  const [show, setShow] = useState(false)

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6 text-center">🏠 Home Page</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-lg mb-4 text-center">Welcome to our clean, multi-column Next.js website.</p>
        <div className="text-center">
          <button
            onClick={() => setShow(!show)}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            {show ? 'Hide Details' : 'Show Details'}
          </button>
        </div>

        {show && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-100 p-4 rounded shadow">
              <h2 className="font-semibold text-lg mb-2">Feature 1</h2>
              <p>Fast, scalable frontend with Next.js 15.</p>
            </div>
            <div className="bg-blue-100 p-4 rounded shadow">
              <h2 className="font-semibold text-lg mb-2">Feature 2</h2>
              <p>Styled using only Tailwind CSS — no extra packages.</p>
            </div>
            <div className="bg-blue-100 p-4 rounded shadow">
              <h2 className="font-semibold text-lg mb-2">Feature 3</h2>
              <p>Fully responsive and mobile-ready layout.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
