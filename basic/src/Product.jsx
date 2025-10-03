import "./Product.css"

export default function Product({title , price = "Unknown", features, features2}){
      
  //const list = features.map((feature) => <li>{feature}</li>);
  const dynamicStyle = {
    backgroundColor : price > 10000 ? "red":"cyan",
    fontSize: price < 10000 ? "larger":"medium"  
  };
  return (
    <div className="product" >
      <h3>{title}</h3>
      <br/>
      <p style={dynamicStyle}>Price : {price}</p>
      <hr/>
      {price > 10000 && <p>"elgible for 5% discount"</p> }
      <hr/>
      <p>features : {features}</p>
      <hr/>
      <p>Extra_features : {features2}</p>
      <hr/>
    </div>
  );
}