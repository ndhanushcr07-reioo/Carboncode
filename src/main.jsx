import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { PlantProvider } from './context/PlantContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PlantProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PlantProvider>
  </React.StrictMode>,
)
