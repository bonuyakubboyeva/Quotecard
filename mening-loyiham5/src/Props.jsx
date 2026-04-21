function Props(props){

    return(
        <div style={{border:'1px solid grey',padding:'10px',borderRadius:'8px',margin:'10px',width: '500px', height:"200px"}}>
            <img src={props.rasm} alt="foydalanuvchi" style={{width:'100px'}} />
            <h3>name: {props.name}</h3> 
            <p>type: {props.type}</p> 
        </div>
    )
}

export default Props