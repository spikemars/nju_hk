/**
 * @file App.tsx
 * @description Root application component with client-side routing and global language provider.
 */

import React from 'react'
import { HashRouter, Routes, Route } from 'react-router'
import HomePage from './pages/Home'
import { LanguageProvider } from './i18n/LanguageContext'

/**
 * @description Main application shell with router and language context.
 */
const App: React.FC = () => {
  return (
    <HashRouter>
      <LanguageProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </LanguageProvider>
    </HashRouter>
  )
}

export default App
