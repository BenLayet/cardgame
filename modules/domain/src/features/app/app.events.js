import ow from 'ow'
import { VALID_PAGES } from './app.state.js'

export const appEvents = {
  appOpened: {
    eventType: 'appOpened',
    isNewCycle: true,
  },
  navigationRequested: {
    eventType: 'navigationRequested',
    payloadShape: { page: ow.string.oneOf(VALID_PAGES) },
    handler: (state, { page }) => ({ ...state, currentPage: page }),
    isNewCycle: true,
  },
}
