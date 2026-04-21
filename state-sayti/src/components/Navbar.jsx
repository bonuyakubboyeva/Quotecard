function Navbar({setPage}){
    return(
        <nav style={{display:'flex',gap:'20px',padding:'1rem',
            background:'#282c34',color:'white'}}>
                <button onClick={() => setPage('home')}>Bosh sahifa</button>
                <button onClick={() => setPage('about')}>Biz haqimizda</button>
                <button onClick={() => setPage('courses')}>Kurslar</button>
                <button onClick={() => setPage('contact')}>Aloqa</button>
            </nav>
    );
}
export default Navbar;