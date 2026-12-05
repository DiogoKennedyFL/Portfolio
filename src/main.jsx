import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import App from './App.jsx'

const initializeParticles = async (engine) => {
  await loadSlim(engine)
}

createRoot(document.getElementById('root')).render(
  <ParticlesProvider init={initializeParticles}>
    <StrictMode>
      <App />
    </StrictMode>
  </ParticlesProvider>,
)
