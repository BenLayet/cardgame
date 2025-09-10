import { map } from '@softersoftware/functions/object.functions.js'
import { flow } from 'lodash-es'

const currentPage = (state) => state.currentPage

const ownStateSelectors = {
  currentPage,
}

const ownState = (compositeState) => compositeState.ownState

export const appSelectors = {
  ...map(ownStateSelectors, (selector) => flow(ownState, selector)),
}
