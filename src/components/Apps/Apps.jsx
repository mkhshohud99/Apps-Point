import React, { useState } from 'react';
import {  useLoaderData } from 'react-router';
import Item from '../Item/Item';
import App from '../App/App';
import { Suspense } from 'react';

const Apps = () => {
    const apps = useLoaderData();
    const [search , setSerch] = useState('');
    const filteredItem = apps.filter((item) => `${item.title}`.toLowerCase().includes(search.toLowerCase()))
    return (
        <div className='bg-[#ebe6e6]'>
            <h1 className='text-4xl font-bold text-black pt-5'>Our All Applications</h1>
            <p className='text-lg text-black mt-5 mb-10'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className='flex justify-between mx-10'>
                <div>
                    <h3 className='text-black font-bold'>Total Apps: {filteredItem.length}</h3>
                </div>
                <div>
                    <input className='text-black font-bold px-5 border-2 rounded-2xl' onChange={(e)=> setSerch(e.target.value)} type='text' placeholder='Search here'></input>
                </div>
            </div>
            <div className='grid grid-cols-4 mx-5 gap-5 py-5 '>
            <Suspense fallback={<span>Loading.......</span>}>
                    {
                        filteredItem.map((app) => <App key={app.id} app={app}></App>)
                    }
                </Suspense>
        </div>
        </div>
    );
};

export default Apps;