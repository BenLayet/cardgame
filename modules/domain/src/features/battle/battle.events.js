import ow from 'ow'

export const battleEvents = {
  startGameRequested: {
    eventType: 'startGameRequested',
  },
  dealRequested: {
    eventType: 'dealRequested',
  },
  dealCompleted: {
    eventType: 'dealCompleted',
    payloadShape: {
      player1Cards: ow.array.ofType(ow.string),
      player2Cards: ow.array.ofType(ow.string),
    },
    handler: (state, { player1Cards, player2Cards }) => {
      return {
        ...state,
        player1: {
          remainingCards: player1Cards,
          wonCards: [],
          beingPlayedCard: null,
        },
        player2: {
          remainingCards: player2Cards,
          wonCards: [],
          beingPlayedCard: null,
        },
      }
    }
  },
}
