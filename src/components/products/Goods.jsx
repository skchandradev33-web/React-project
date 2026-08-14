import "./NewStyle.css" 
import React from 'react';
const Items = [
  {
    ProductName: "Pearl",
    Description: "Missha Airy Fit Sheet Mask # Pearl",
    Discount: "10% Off",
    img : "src/assets/cala.jpg"
  },
  {
    ProductName: "Missha",
    Description: "Missha Perfect Cover Bb Cream Pro 27",
    Discount: "10% Off",
    img :"src/assets/images.jpg"
    
  },
  {
    ProductName: "Rice",
    Description: "Missha Airy Fit Sheet Mask # Pearl",
    Discount: "50%  Off",
    img : "src/assets/ttttttttttt.jpg"
  
  },
  {
    ProductName: "Anua",
    Description: "Missha Airy Fit Sheet Mask # Pearl",
    Discount: "40% Off",
    img : "src/assets/Support.jpg"
   
  },
];

const Goods = () => {
  return (
    <div className="Goods">
      {Items.map((item, idx) => (
        <div
          key={idx}
          style={{
            background: "green",
            padding: "1rem",
            margin: "1rem",
            // display :"flex"
          }}
        >
            <div><img src = {item.img}/></div>
            
          <div>{item.ProductName}</div>
          <div>{item.Description}</div>
          <div>{item.Discount}</div>
        </div>
      ))}
    </div>
  );
};

export default Goods;

