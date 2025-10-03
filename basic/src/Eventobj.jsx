function eventobj(event){
    console.log(event);
}

export default function Eventobj(){
  return(
    <div>
      <p onMouseOver={eventobj}>Lorem ipsum dolor sit amet consectetur adipisicing elit. In harum totam eveniet laboriosam quae reiciendis expedita non soluta, natus quidem tempora veniam omnis vel mollitia debitis fugit pariatur accusamus sequi.lorelorem. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsa nostrum tenetur quo molestias nisi doloremque perspiciatis, veniam ipsum, corporis aut et explicabo nam officia ut fuga est delectus blanditiis architecto!</p>
    </div>
  );
}