import { useState } from "react";
export default function Likebtn(){

  let [isliked, setisliked] = useState(false);
  let [count, setcount] = useState(0);

  let liked = () => {
    setisliked(!isliked);
    if(!isliked == true) {
      setcount(count+1);
    }else{
      setcount(count-1);
    }
  }

  return(
    <div>
      <p onClick={liked}>
        {isliked ? (
          <i className="fa-sharp fa-solid fa-heart" style={{ color: "#ff0088"}}></i>
        ) : (
          <i className="fa-solid fa-heart"></i>
        )}
      </p>
      <h5>Likes : {count}</h5>
    </div>
  );
}