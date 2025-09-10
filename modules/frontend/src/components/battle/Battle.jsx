import { Card } from '../card/Card.jsx'

export const Battle = () => <div className="vstack justify-content-between p-4" style={{backgroundColor: "green"}}>
  <div className="d-flex justify-content-end" ><Card suit="C" value="Q" up={false} /></div>
  <div className="d-flex justify-content-start"><Card suit="C" value="Q" up={false} /></div>
</div>