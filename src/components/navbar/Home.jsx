import React from 'react';
import Product from '../products/Product';
import Navbar from './Navbar';
import Goods from '../products/Goods';
import UserList from '../hooks/UserList';
import Table from '../table/Table';



const Home = () => {
  return (
    <div>
      <Navbar />
      <Product />
      <Goods />
      <UserList />
      <Table />
      
    </div>
  );
};

export default Home;