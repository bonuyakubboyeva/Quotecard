import './Card.css'
function Card(props){
    return(
        <div className="card">
            <h1 className="bankname">{props.bankname}</h1>
            <div className="image"></div>
            <p className="cardname">{props.cardname}</p>
            <p className="data">{props.data}</p>
            <p className="cardholder">{props.cardholder}</p>
        </div> 
    )
}

export default Card;