import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'


/*
"emmet.includeLanguages": {
  "javascript": "javascriptreact",
  "javascriptreact": "html"
}  
*/

createRoot(document.getElementById('root')).render(
    <App />  //parent component
)


//why create root because from react18 version onwards createRoot is used to create root for rendering react components

// Vite.config,index.html,App.jsx no changes reuqired


