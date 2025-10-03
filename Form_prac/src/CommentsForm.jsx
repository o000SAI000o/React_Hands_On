import { useState } from "react"
import { useFormik } from "formik";

 const validate = values => {
   const errors = {};
   if (!values.username) {
     errors.username = 'Username is Required';
   } 
 
   if (!values.comment) {
     errors.comment = 'comment is Required cannot be Empty';
   } 

   return errors;
 };

export default function CommentsForm({addnewcomment}){

  // let [formdata, setformdata] = useState({
  //   username:"",
  //   comment:"",
  //   rating:5
  // });

  //by using formik instead iof usestate
   const formik = useFormik({
     initialValues: {
       username:"",
       comment:"",
       rating:5
     },
     validate,
     onSubmit: values => {
       alert(JSON.stringify(values, null, 2));
     },
   });

//   let handleInputChange = (event) =>{
//     let fieldname = event.target.name;
//     let newvalue = event.target.value;

//     setformdata((currData) => {
//       return {...currData, [fieldname]: newvalue };
//   });
// };

  // let handleSubmit = (event) =>{
  //   console.log(formdata)
  //   event.preventDefault();
  //   addnewcomment(formdata);
  //   setformdata({
  //     username:"",
  //     comment:"",
  //     rating:5
  //   });
  // };

  return(
    <div>
      <h4>Give a comment !</h4>
      <form onSubmit={formik.handleSubmit} action="/">
        <input 
          type="text" 
          placeholder="username" 
          value={formik.values.username} 
          onChange={formik.handleChange} 
          name="username"/>
          {formik.errors.username ? <p style={{color:"red"}}>{formik.er rors.username}</p> : null}
        <br/><br/>

        <textarea 
          name="comment" 
          id="comment" 
          value={formik.values.comment} 
          placeholder="your comment here !" 
          onChange={formik.handleChange}>
        </textarea>
        {formik.errors.comment ? <p style={{color:"red"}}>{formik.errors.comment}</p> : null}
        <br/><br/>
        
        <input 
          type="number" 
          placeholder="rating" 
          min={1} 
          max={5} 
          value={formik.values.rating} 
          onChange={formik.handleChange}
          name="rating"/>
          {formik.errors.rating ? <p style={{color:"red"}}>{formik.errors.rating}</p> : null}
          <br/><hr/>
        
        <button type="submit">Submit</button>
      
      </form>
    </div>
  );
}