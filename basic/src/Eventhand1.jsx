function dosomething(){
  console.log("button was clicked !");
}

export default function Eventhand1(){
  return(
    <div>
      <button onClick={dosomething} >Click me!</button>
    </div>
  );
}