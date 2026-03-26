import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './shadcn.css'
import App from './App'

const root = createRoot(document.getElementById('app')!)
root.render(<App />)
