import React, { useState } from "react";
import Counter from "./Counter.jsx";

//create your first component
const Home = ({ time }) => {
  // let name="Sean"
  const [name, setName] = useState("Sean") // does kind of same thing as code inside above comment

  const changeName = () => {
    // name = "Alex"
    setName("Alex")
  } 

  return (
    <div>
      {/* {name}
      <button 
      onClick = {
        changeName
      }
      >Click here to change name!</button> */}
      <input onChange = {() = >{
        console.log("change")
      } 
      } />
    </div>
  );
};

export default Home;
