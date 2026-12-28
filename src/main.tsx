import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const el = document.getElementById('root')!
const app = <StrictMode><App /></StrictMode>
// O HTML já vem pré-renderizado (bom para o Google e para as IAs); aqui ele ganha vida
if (el.hasChildNodes()) hydrateRoot(el, app)
else createRoot(el).render(app)
