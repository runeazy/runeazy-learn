// The engine's look: its tokens (scales and neutral colours), then its sheets. Then the playground's own layout.
import '@runeazy/learn-engine/styles/tokens.css'
import '@runeazy/learn-engine/styles/base.css'
import '@runeazy/learn-engine/styles/stage.css'
import '@runeazy/learn-engine/styles/margin.css'
import '@runeazy/learn-engine/styles/parts.css'
import '@runeazy/learn-engine/styles/phone.css'
import './playground.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Each entry registers its own stage host. Import only the active one, before mounting React.
const models = new URLSearchParams(location.search).get('studio') === 'models'
const View = models ? (await import('./studio/Models')).Models : (await import('./Playground')).Playground
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <View />
  </StrictMode>,
)
