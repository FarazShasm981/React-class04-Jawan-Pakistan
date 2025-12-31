import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// Conditional Rendering With React Hook
// const [name, setName] = useState("Faraz");
// let condition = true;
// let update_name = () => {
//   setName("Muhammad Faraz Shams");
// };

// const [count, setCount] = useState(0);
// let inc = () => {
//   setCount(count + 1);
// };
// let dec = () => {
//   setCount(count - 1);
// };
{
  /* {condition === true ? (
        <>
          <h1>{name}</h1>
        </>
      ) : condition === false ? (
        <>
          <p>No Name Found</p>
        </>
      ) : (
        <>
          <p>Please Check The Condition</p>
        </>
      )}
      <button onClick={update_name}>Update Name</button>

      <h1>Counter Application</h1>
      <h2>{count}</h2>
      <button onClick={inc}>Increment Value</button>
      // <button onClick={dec}>Decrement Value</button> */
}
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  let update = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const [bulbon,setBulbOn] = useState(true);
  let toggle = ()=>{
    setBulbOn(!bulbon)
  }
  return (
    <div>
      {isLoggedIn ? (
        <>
          <h1>Dashboard !!!!</h1>
          <h2>Welcome User</h2>
        </>
      ) : (
        <h1>App</h1>
      )}
      <button onClick={update}>{isLoggedIn ? "Logout" : "Login"}</button>

      <br />
      {
        bulbon ? (<>
           <img src="https://e7.pngegg.com/pngimages/33/977/png-clipart-incandescent-light-bulb-lighting-transparency-and-translucency-bulb-light-fixture-lamp-thumbnail.png" alt="" />
        </>
        ):(
          <><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQErY9FnS-xsZeWe0m_h1nLp0J5jKkThe6KUA&s" alt="" /></>
        )
      }
      <br/>

      <button style={{width:145,height:50,textAlign:"center",} } onClick={toggle}>{bulbon ? "Off" : "On"}</button>
    </div>
  );
}

export default App;
