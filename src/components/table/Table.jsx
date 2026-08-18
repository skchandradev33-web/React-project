import axios from 'axios';
import React, { useEffect, useState } from 'react';
import ChildDataPass from './ChildDataPass';

const Table = () => {
  const [student, setStudent] = useState([]);

  const getStudentsDetails = async () => {
    try {
      const response = await axios.get('https://dummyjson.com/products');

      setStudent(response.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() =>{
    getStudentsDetails();
  },[]);

  return (
    <>
    <div>
      {/* <button onClick={getStudentsDetails}>Products</button> */}

      <table className="table">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Title</th>
            <th scope="col">Price</th>
            <th scope="col">Category</th>
            <th scope ="col">Brand</th>
            <th scope ="col">Types</th>
          </tr>
        </thead>

        <tbody>
          {student.map((product) => (
            <tr key={product.id}>
              <th scope="row">{product.id}</th>
              <td>{product.title}</td>
              <td>${product.price}</td>
              <td>{product.category}</td>
              <td>{product.brand}</td>
              <td>{product.Types}</td>
              <img src={product.thumbnail} style={{height:"50px" , width:"50px"}} />

            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <ChildDataPass  props={student}/>
    </>
  );
};

export default Table;
