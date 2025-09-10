import { createEffect } from '@softersoftware/state-manager/create-effect.js'
import { battleEvents } from '@app/domain/src/features/battle/battle.events.js'
import { DECK } from '@app/domain/src/models/deck.model.js'

export const dealEffects = (rootVm) => {
  const dispatchers = rootVm.children.battle.dispatchers;
  const dealRequested = () => {
    const deck = [...DECK].sort(() => Math.random() - 0.5);

    const player1Cards = deck.slice(0, DECK.length /2);
    const player2Cards = deck.slice(DECK.length /2, DECK.length );
    dispatchers.dealCompleted({player1Cards, player2Cards});
  }
  return [
    createEffect({
      afterEvent: battleEvents.dealRequested,
      then: dealRequested
    })
  ]
};
