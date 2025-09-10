import { battleChainedEvents } from "./battle.chained-events.js";
import {  battleInitialState } from './battle.state.js'
import { battleSelectors } from "./battle.selectors.js";
import { battleEvents } from "./battle.events.js";

export const battleComponent = {
  initialState: battleInitialState,
  children: {
  },
  chainedEvents: battleChainedEvents,
  selectors: battleSelectors,
  events: battleEvents,
};
