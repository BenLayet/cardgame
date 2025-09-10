import { appChainedEvents } from "./app.chained-events.js";
import { APP_INITIAL_STATE } from "./app.state.js";
import { appSelectors } from "./app.selectors.js";
import { appEvents } from "./app.events.js";
import { battleComponent } from '../battle/battle.component.js'

export const appComponent = {
  initialState: APP_INITIAL_STATE,
  children: {
    battle: battleComponent
  },
  chainedEvents: appChainedEvents,
  selectors: appSelectors,
  events: appEvents,
};
