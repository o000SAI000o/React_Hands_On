import { useState } from "react";

export default function Form(){
//  let [fullname, setFullname] = useState("");
//  let [username, setusername] = useState("");

  // let handlefullname = (event) =>{
  //   setFullname (event.target.value);
  // }

  // let handleusername = (event) =>{
  //   setusername (event.target.value);
  // }

  let [formdata, setformdata] = useState({fullname:"",username:"",password:""});

  let handleInputChange = (event) =>{
    let fieldName = event.target.name;
    let newValue = event.target.value;
    
    setformdata((currData) => {
        currData[fieldName] = newValue;
        return {...currData};
    });
  };

  let handleSubmit = (event) =>{
    event.preventDefault();
    setformdata({
      fullname:"",
      username:"",
      password:""
    });
  };

  return(
    <form onSubmit={handleSubmit} action="/">
      <label htmlFor="fullname">fullname :</label>
      &nbsp;&nbsp;&nbsp;
      <input 
        type="text" 
        placeholder="enter your fullname over here" 
        id="fullname" 
        value={formdata.fullname} 
        onChange={handleInputChange}
        name="fullname"/>
      &nbsp;&nbsp;&nbsp;
      
      <br/><br/>

      <label htmlFor="username">Username :</label>
      &nbsp;&nbsp;&nbsp;
      <input 
        type="text" 
        placeholder="enter your username over here" 
        id="username" 
        value={formdata.username} 
        onChange={handleInputChange}
        name="username"/>
      &nbsp;&nbsp;&nbsp;

      <br/>
      <br/>

      <label htmlFor="password">password :</label>
      &nbsp;&nbsp;&nbsp;
      <input 
        type="password" 
        placeholder="enter your password over here" 
        id="password" 
        value={formdata.password} 
        onChange={handleInputChange}
        name="password"/>
      &nbsp;&nbsp;&nbsp;
      
      <br/>
      <br/>
      <hr/>
      <button>Submit</button>
    </form>
  )
}