import { Stack } from '../stack/Stack.jsx'
import { useTranslation } from 'react-i18next'

export const Battle = ({ vm }) => {
  const {t} = useTranslation();
  const player1Cards = vm.selectors.player1Cards();
  const player2Cards = vm.selectors.player2Cards();
  return <div className="vstack justify-content-between p-4" style={{ backgroundColor: '#115511' }}>
    <div className="d-flex justify-content-end"><Stack cards={player2Cards} up={false}/></div>
    <h1 className="text-center">★★ {t('ready')} ★★</h1>
    <div className="d-flex justify-content-start"><Stack cards={player1Cards} up={false}/></div>
  </div>
}