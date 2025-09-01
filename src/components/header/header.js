import React, { useContext, useEffect, useRef } from "react";
import { useState } from "react";
import  styles from './style.module.css';
import { Useproduct } from './../../App';

const Header = () => {
    const n=useContext(Useproduct)
//   const [state, setstate] = useState(0);
// useEffect(()=>{

// // r.current.focus()
// // },[state])
// let r=useRef(null)
  return (
    // <div className={styles.card}>
    //   {/* <button onClick={() => setstate(state + 1)}>+</button>
    //   <button onClick={() => setstate(state - 1)}>-</button>
    //   <div className="state">{state}</div>
    //   <input type="text" ref={r} /> */}
    // </div>
    <>
{/* <Useproduct.Consumer>
  {(e) => <h1>{e}</h1>}
</Useproduct.Consumer> */}
<h1>{n}</h1>
    </>
  );
};

export default Header;
