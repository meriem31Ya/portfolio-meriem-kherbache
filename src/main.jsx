import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/gabarito/600.css'
import '@fontsource/gabarito/700.css'
import '@fontsource/public-sans/400.css'
import '@fontsource/public-sans/600.css'
import './styles.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
