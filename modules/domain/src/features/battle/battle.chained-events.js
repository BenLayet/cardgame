import { battleEvents } from './battle.events.js'

export const battleChainedEvents = [
  {
    onEvent: battleEvents.startGameRequested,
    thenDispatch: battleEvents.dealRequested,
  }
]
