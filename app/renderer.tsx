import './styles/app.css'

import React from 'react'
import ReactDOM from 'react-dom/client'

import { menuItems, WindowContextProvider } from '@/lib/window'
import appIcon from '@/resources/build/icon.png'

import App from './app'

ReactDOM.createRoot(document.getElementById('app') as HTMLElement).render(
  <React.StrictMode>
    <WindowContextProvider
      titlebar={{ title: 'Electron React App', icon: appIcon, menuItems }}
    >
      <App />
    </WindowContextProvider>
  </React.StrictMode>
)
