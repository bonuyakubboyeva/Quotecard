// counter jsx 
import {useState} from 'react';

function Counter(){
    const[son, setSon] = useState(0);

    const kamaytirish = () =>{
        setSon(son-1)
    };

    const oshirish = () =>{
        setSon(son+1)
    };

    return(
        <div style={{textAlign:'center', marginTop:'30px', padding:'20px', border:'3px solid gray'}}>
            <h2>Hozirgi sanoq: {son}</h2>

            <button onClick={oshirish} style={{padding:'10px 20px', fontSize:'18px', marginRight:'10px'}}>
                Oshirish+
            </button>

            <button onClick={kamaytirish} style={{padding:'10px 20px', fontSize:'18px', marginRight:'10px'}}>
                Kamaytirish-
            </button>

            <button onClick={() => setSon(0)} style={{padding:'10px 20px' , fontSize:'18px'}}>
                Nollash 
            </button>
        </div> 
    );
}
export default Counter;