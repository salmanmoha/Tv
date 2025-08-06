import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Product from './product.jsx'
import Desc from './Desc.jsx'
import Rp from './Rp.jsx'
import Last from './footer.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Product />
    <Desc />
    <Rp />
  <Last />
  </StrictMode>,
)
