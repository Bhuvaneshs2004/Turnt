import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'
import App from './App.jsx'
import EventBookingPage from './component/EventBookingPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/eventbooking" element={<EventBookingPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)