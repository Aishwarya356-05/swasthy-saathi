import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/global.css'
import './styles/theme.css'
import './styles/animations.css'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import { MedicineProvider } from './context/MedicineContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <MedicineProvider>
          <App />
        </MedicineProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
