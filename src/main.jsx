import { IconContext } from 'react-icons'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IconContext.Provider value={{ attr: { 'aria-hidden': 'true', focusable: 'false' } }}>
      <App />
    </IconContext.Provider>
  </StrictMode>,
)
