import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Greetingcomponents from './components/Greetingcomponents.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Greetingcomponents />
  </StrictMode>,
)
