export const Card = ({value, suit, up = true}) => {
    return (
        <div onClick={() => {console.log("click"); up }}>
            <img src={up?`/cards/${value}${suit}.svg`:"/cards/2B.svg"} alt={`${value} ${suit}`} height={200}
            />
        </div>
    )
};