import { useLayoutEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { CodeXml, MessageSquareWarning } from 'lucide-react'
import { MODEL_HEIGHT, NodeModel } from '@runeazy/learn-engine/models'
import { StageFloor } from '@runeazy/learn-engine/StageFloor'
import { STAGE } from '@runeazy/learn-engine/theme'
import type { SceneNode } from '@runeazy/learn-engine/types'
import { useStudio } from './host'
import { Studio } from './Studio'

const database: SceneNode = { id: 'database', type: 'database', pos: [0, 0, 0] }
const repo = 'https://github.com/runeazy/runeazy-learn'

function Preview() {
  const theme = useStudio((s) => s.theme)
  const size = useThree((s) => s.size)
  // Keep the diagonal camera used by the model's outlines. Centre the stack about the origin.
  const camera = useThree((s) => s.camera)
  useLayoutEffect(() => {
    camera.zoom = Math.min(size.width, size.height) / 3.5
    camera.updateProjectionMatrix()
  }, [camera, size.width, size.height])
  return (
    <group position-y={-MODEL_HEIGHT.database / 2}>
      <StageFloor colors={STAGE[theme]} />
      <NodeModel node={database} />
    </group>
  )
}

export function Models() {
  const theme = useStudio((s) => s.theme)
  const report = new URLSearchParams({ template: 'bug_report.yml', title: `Database model (${theme} theme) — ` })
  const controls = (
    <nav aria-label="Model contributions">
      <a href={repo + '/blob/main/packages/learn-engine/src/models/index.tsx'}><CodeXml size={16} aria-hidden />View model source</a>
      <a href={repo + '/issues/new?' + report}><MessageSquareWarning size={16} aria-hidden />Report a model issue</a>
    </nav>
  )
  return (
    <Studio title="Database" controls={controls}>
      <Canvas orthographic camera={{ position: [10, 10, 10], near: 0.1, far: 200 }} frameloop="demand" dpr={[1, 2]}>
        <Preview />
      </Canvas>
    </Studio>
  )
}
