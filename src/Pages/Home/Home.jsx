import React from 'react';
import Banner from './Banner/Banner';
import Badges from './Badges/Badges';
import Products from './Products/Products';

const Home = () => {
    const coffeesPromis = fetch("http://localhost:3000/coffes").then(res => res.json());
    return (
        <div>
           <Banner></Banner>
           <Badges></Badges>
           <Products coffeesPromis = {coffeesPromis}></Products>
        </div>
    );
};

export default Home;