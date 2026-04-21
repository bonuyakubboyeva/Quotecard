function Header(){
    const nom='Our first project'
    return(
        <div style={{width:'100%',backgroundColor:"#80ee5b7e",boxShadow:'2px 5px 20px red'}}>
            {nom}
            <ul style={{display:"flex",justifyContent:"space-around"}}>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Menu</li>
            </ul> 
        </div>
    );
}
export default Header;