import { useState } from "react"


export default function Ludo() {
  let [moves, setMoves] = useState({indigo: 0,cyan: 0,hotpink: 0,lightgreen: 0 });

  let setcounter = (color) => {
    setMoves({...moves, [color]: moves[color]+1});
  }


  let [arr, setArr] = useState(["no moves till now !"]);

  let updatearr = () => {
    setArr((prevarr) => {return [...prevarr,"blue moves" ]});
    console.log(arr);
  };

  return (
    <div>
      <p>Game Begins !</p>
      <div className="board">
        <p>{arr}</p>
        <p>Blue Moves = {moves.cyan}</p>
        <button style = {{ backgroundColor : "cyan" }} onClick ={updatearr}>+1</button>
        <p>Pink Moves = {moves.hotpink}</p>
        <button style = {{ backgroundColor : "hotpink" }}onClick={()=> setcounter("hotpink")}>+1</button>
        <p>Indigo Moves = {moves.indigo}</p>
        <button style = {{ backgroundColor : "indigo" }}onClick={()=> setcounter("indigo")}>+1</button>
        <p>Green Moves= {moves.lightgreen}</p>
        <button style = {{ backgroundColor : "lightgreen" }}onClick={()=> setcounter("lightgreen")}>+1</button>
      </div>
    </div>
  )
}

