
import { createEffect } from "@softersoftware/state-manager/create-effect.js";

export const createTestEffects = (
  stateManager,
) => [
  //EFFECTS
  //FORCE STATE DEBUG EFFECT
  createEffect({
    afterEvent: { eventType: "FORCE_STATE" },
    then: (payload) => (stateManager.state = payload.newState),
  }),
];
