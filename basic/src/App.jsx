import "./App.css"
import Title from "./Title.jsx";
import { Description } from "./Description.jsx";
import Product from "./Product.jsx";
import Hello from "./Hello.jsx"
import Producttab from "./Producttab.jsx"
import Eventhand1 from "./Eventhand1.jsx"
import NonclickedEventhand1 from "./NonclickedEventhand1.jsx"
import Eventobj from "./Eventobj.jsx";
import Eventobj2 from "./Eventobj2.jsx";

function App() {
  //let characteristics = ["fast","durable","recyclable"];
  let characteristics = ["fast","durable","recyclable"];
  //let objects = {a:"low_budget",b:"16gb ram",c:"snapdragon_GEN8+"};
  return (
    <>
      <Title />
      <Description />
      <Title />
      <Description />
      <p>pure js demo inside curly braces = 2 * 2 = {2*2}</p>
      <Product title="laptop" price="60000" features={characteristics}/>
      <Product title="Keyboard" price="1000"  />
      {/*<Product title="Phone" price={20000 /2} features2={objects.c}/> */}
      <Hello username="SAI" backcolor="cyan"/>
      <Hello username="SAI" backcolor="#b9ff6f"/>
      <Hello username="SAI" backcolor="#ff6fb5ff"/>
      <Hello username="SAI" backcolor="#ffd96fff"/>
      <Hello username="SAI" backcolor="#a16fffff"/>
      <Producttab />
      <Eventhand1 />
      <NonclickedEventhand1 />
      <Eventobj />
      <Eventobj2 />
    </>
  );
}

export default App;
