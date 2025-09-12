import { Card } from '../card/Card.jsx'

export const Stack = ({cards, up=true}) => <div style={{position: "relative", minWidth: "200px", minHeight: "230px"}}>{
  cards.map((card, i) => <div key={i}  style={{position:"absolute", bottom: `${1*i}px`, right: `${1*i}px`}}>
      <Card  suit={card.suit} value={card.value} up={up} />
  </div>
    )
}</div>