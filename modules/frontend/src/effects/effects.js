import { dealEffects } from './deal.effect.js'

export const createEffects = (
  rootVM,
  {
  },
) => [
  ...dealEffects(rootVM),
];
