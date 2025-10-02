'use client'

import { useState } from 'react'

export default function AboutPage() {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">About Us</h2>
      <p className="mb-4">We’ve been serving delicious meals since 1990.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <img src="/food.jfif" alt="Chef 1" className="rounded shadow" />
        <img src="/rrr.jfif" alt="Chef 2" className="rounded shadow" />
      </div>

      <button
        onClick={() => setShowMenu(!showMenu)}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        {showMenu ? 'Hide Menu' : 'Show Menu'}
      </button>

      {showMenu && (
        <div className="mt-4 bg-gray-100 p-4 rounded shadow">
          <h3 className="text-lg font-semibold mb-2">Our Menu</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>Pizza</li>
            <li>Pasta</li>
            <li>Burgers</li>
            <li>Salads</li>
          </ul>
        </div>
      )}
    </div>
  )
}
