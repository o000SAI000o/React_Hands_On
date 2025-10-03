import "./Prod.css"

export default function Prod({title, idx}){
  let oldprice =  ["10,000","20,000","30,000","12,212"];
  let newprice =  ["12,000","22,000","31,000","12,222"];
  return (
    <div className="Product" >
      <h3>{title}</h3>
      <span className="price-bar">
        <span className="old-price">₹{oldprice[idx]}</span>
        <span className="new-price">₹{newprice[idx]}</span>
      </span>
    </div>
  );
}