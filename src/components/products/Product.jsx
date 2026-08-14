
import "./style.css"
import React from 'react';


const menuItems = [
  {
    Name: "shirt",
    price: "Rs. 200000000",
    color: "white",
  },
  {
    Name: "shirt",
    price: "Rs. 200000000",
    color: "white",
  },
  {
    Name: "shirt",
    price: "Rs. 200000000",
    color: "white",
  },
];

const Product = () => {
  return (
    <div className="Products">
      {menuItems.map((item, index) => (
        <div key={index} style={{background :"red" ,padding :"1rem", margin:"1rem"}}>
          <div>{item.Name}</div>
          <div>{item.price}</div>
          <div>{item.color}</div>
        </div>
      ))}
    </div>
  );
};

export default Product;

