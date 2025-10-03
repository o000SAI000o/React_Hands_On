import { useState } from "react";
import "./Comment.css"
import CommentsForm from "./CommentsForm";

export default function ShowComment(){
    let [comments, setComments] = useState([
        {
        username: "@vj",
        comment:"great job",
        rating: 4
        }
    ]);


    let addnewcomment = (comment) => {
        setComments((comments) => [...comments, comment]);
    }
    return(
        <div>
            <h1> comment Section</h1><hr/>
            {comments.map((c,index) => (
                <div key={index} className="comment">
                    <span>{c.comment}</span><br/>
                    <span>-{c.username}:</span><br/>
                    &nbsp;
                    <span>(rating = {c.rating})</span>
            </div>
            ))}
            <hr />
            <CommentsForm addnewcomment={addnewcomment}/>
        </div>
    );
}