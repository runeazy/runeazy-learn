import { create } from 'zustand'
import { provideStageHost, type StageState } from '@runeazy/learn-engine/host'
import { WALK_START } from '@runeazy/learn-engine/lib/walkthrough'

// The model renderer reads the stage theme. Keep this host independent of the lesson catalogue.
const idle = () => {}
const noWorker = (): never => { throw new Error('Model previews do not run workers') }

export const useStudio = create<StageState>(() => ({
  theme: 'light',
  lessonId: null,
  mode: 'playground',
  params: {},
  cut: [],
  autoFocus: false,
  selectedNodeId: null,
  failedNodes: [],
  loads: {},
  spot: [],
  stats: [],
  history: {},
  historyAt: 0,
  simEpoch: 0,
  deployedCode: null,
  playing: false,
  speed: 1,
  selectNode: (selectedNodeId) => useStudio.setState({ selectedNodeId }),
  setAutoFocus: (autoFocus) => useStudio.setState({ autoFocus }),
  walkArrived: idle,
  applyUi: idle,
  policyResult: idle,
  setSimError: idle,
}))

provideStageHost({
  store: useStudio,
  query: () => ({
    calm: () => true,
    walk: () => WALK_START,
    screen: () => 'models',
    crowd: () => 0,
    lastMove: () => undefined,
    watchKeys: () => ({}),
    liveNumbers: () => false,
    showDive: () => false,
  }),
  lesson: () => undefined,
  engineInput: () => ({ params: {}, failed: [], mission: null }),
  diveInside: idle,
  simWorker: noWorker,
  labWorker: noWorker,
})
