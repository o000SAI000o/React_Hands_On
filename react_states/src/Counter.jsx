import { useState } from "react"

export default function Counter(){
   
  let [count, setCount] = useState(0);

  let increasecount = () => {
    //declaring callbacks for asynchronous func
    //now instead of inc counter as 1..2..3.. 
    //it will inc like this 2..4..6
    setCount((count) => {
      return count+1;
    });
    setCount((count) => {
      return count+1;
    });
    console.log(count);
  };

  return(
    <div>
      <h3>count = {count}</h3>
      <button onClick={increasecount}>Increase Count</button>
    </div>
  );
}