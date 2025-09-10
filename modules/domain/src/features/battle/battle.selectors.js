import { map } from '@softersoftware/functions/object.functions.js'
import { flow } from 'lodash-es'

const player1 = (state) => state.player1;
const player2 = (state) => state.player2;
const remainingCards = (player) => player.remainingCards;

const player1Cards = flow(player1, remainingCards);
const player2Cards =  flow(player2, remainingCards);

const ownStateSelectors = {
  player1Cards,
  player2Cards,
}

const ownState = (compositeState) => compositeState.ownState

export const battleSelectors = {
  ...map(ownStateSelectors, (selector) => flow(ownState, selector)),
}
