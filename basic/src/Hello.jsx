function Hello({username, backcolor}){
  const dynamicStyle = {backgroundColor: backcolor};
  return(
    <div className="div" style={dynamicStyle}>
      <h3 >Hello I'm {username} see my color :)</h3>
    </div>
  );
}

export default Hello;