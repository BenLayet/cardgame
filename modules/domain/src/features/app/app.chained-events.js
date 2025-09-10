import { appEvents } from './app.events.js'
import { battleEvents } from '../battle/battle.events.js'

export const appChainedEvents = [
  {onEvent: appEvents.appOpened,
  thenDispatch: {
    ...battleEvents.startGameRequested,
    childComponentPath: ["battle"],
  },}
]
