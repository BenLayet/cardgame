import { appChainedEvents } from "./app.chained-events.js";
import { APP_INITIAL_STATE } from "./app.state.js";
import { appSelectors } from "./app.selectors.js";
import { appEvents } from "./app.events.js";

export const appComponent = {
  initialState: APP_INITIAL_STATE,
  children: {
  },
  chainedEvents: appChainedEvents,
  selectors: appSelectors,
  events: appEvents,
};
