import React, { useState } from 'react'

export default function Navbar({ onSearch, onHome }) {
  const [query, setQuery] = useState('')

  function submitSearch() {
    if (typeof onSearch === 'function') onSearch(query.trim())
  }

  function onKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      submitSearch()
    }
  }

  return (
    <header className="w-full bg-white/90 dark:bg-gray-900/75 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              aria-label="Home"
              onClick={() => {
                if (typeof onHome === 'function') onHome()
              }}
              className="p-2 bg-indigo-600 rounded-md text-white flex items-center justify-center hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
            </button>
            <span className="font-semibold text-lg text-gray-900 dark:text-white">Web3ShoppingCart</span>
          </div>

          <div className="flex-1 flex justify-end">
            <div className="w-full max-w-md">
              <label htmlFor="search" className="sr-only">Search</label>
              <div className="relative">
                <input
                  id="search"
                  type="search"
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onKeyDown}
                  className="w-full pl-4 pr-24 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button onClick={submitSearch} className="absolute right-1 top-1/2 -translate-y-1/2 px-4 py-1 text-sm text-white bg-indigo-600 rounded-md">Search</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
