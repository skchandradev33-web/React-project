import React from 'react'

const ChildDataPass = ({props}) => {
    console.log("props", props);
  return (
    <>
    <div>
    name:{props.name}
   
  </div>
   {props.map((item , index)=>
           
    <div className="card" style={{width : "18rem"}}>
  {/* <img className="card-img-top" src="..." alt="Card image cap"/> */}
   <img src={item.thumbnail}  />
  <div className="card-body">
    <h5 className="card-title">{item.title}</h5>
    <p className="card-text">Some quick example
         text to build on the card title
         and make up the bulk 
         of the card's content.</p>
        
    <a href="#" className="btn btn-primary">Go somewhere : {item.Gosomewhere}</a>
  </div>
  
</div>
 )}
 


</>
  )
}

export default ChildDataPass;
