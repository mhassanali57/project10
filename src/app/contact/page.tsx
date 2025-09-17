'use client'
import React, { useState } from 'react'

const Contact = () => {
  const [show, setShow] = useState(false)

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6 text-center">📞 Contact Us</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-lg mb-4 text-center">We’d love to hear from you!</p>
        <div className="text-center">
          <button
            onClick={() => setShow(!show)}
            className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition"
          >
            {show ? 'Hide Contact Info' : 'Show Contact Info'}
          </button>
        </div>

        {show && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-purple-100 p-4 rounded shadow">
              <h2 className="font-semibold text-lg mb-2">Email</h2>
              <p>info@multiboxsite.com</p>
            </div>
            <div className="bg-purple-100 p-4 rounded shadow">
              <h2 className="font-semibold text-lg mb-2">Phone</h2>
              <p>+92 300 1234567</p>
            </div>
            <div className="bg-purple-100 p-4 rounded shadow sm:col-span-2">
              <h2 className="font-semibold text-lg mb-2">Address</h2>
              <p>Office #123, Main Boulevard, Karachi, Pakistan</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Contact
