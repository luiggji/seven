import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import type { Route } from '@/lib/router'

const el = document.getElementById('root')!
const r = ((window as unknown as { __R?: Route }).__R) || ''
const app = <StrictMode><App initialRoute={r} /></StrictMode>
// Cada página já vem pré-renderizada (bom para o Google e para as IAs); aqui ela ganha vida
if (el.hasChildNodes()) hydrateRoot(el, app)
else createRoot(el).render(app)
