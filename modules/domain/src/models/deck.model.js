export const SUITS = 'SHDC'.split('');
export const RANKS = '23456789TJQKA'.split('');
export const DECK = SUITS.reduce((acc, suit) => acc.concat(RANKS.map(rank => rank + suit)), []);
export const cardRegex = /([23456789TJQKA])([SHDC])/;