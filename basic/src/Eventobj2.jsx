function handleSubmitForm(event){
    event.preventDefault();
    console.log("form was submited");
}

export default function Eventobj2(){
  return(
    <form>
      <input placeholder="enter your feedback here !" />
      <button onClick={handleSubmitForm}> submit</button>
    </form>
  );
}