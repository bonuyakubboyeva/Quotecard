function UserCard(props){

    return(
        <div style={{border:'1px solid grey',padding:'10px',borderRadius:'8px',margin:'10px'}}>
            <img src={props.rasm} alt="foydalanuvchi" style={{width:'100px'}} />
            <h3>Ismi: {props.ism}</h3> 
            <p>Kasbi: {props.kasb}</p> 
        </div>
    )
}
export default UserCard