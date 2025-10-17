import React from 'react';
import Banner from '../Banner/Banner';
import { NavLink, useLoaderData } from 'react-router';
import Item from '../Item/Item';
import Items from '../Items/Items';

const Home = () => {

    const data = useLoaderData();
    
    return (
        <div className='bg-[#ebe6e6]'>
            <Banner></Banner>
            <Items data ={data}></Items>
            <NavLink to='/apps'><button  className='btn m-5'>See All</button></NavLink>
        </div>
    );
};

export default Home;