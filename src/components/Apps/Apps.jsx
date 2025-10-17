import React from 'react';
import { useLoaderData } from 'react-router';
import Item from '../Item/Item';
import App from '../App/App';
import { Suspense } from 'react';

const Apps = () => {
    const apps = useLoaderData();
    return (
        <div className='bg-[#ebe6e6]'>
            <h1 className='text-4xl font-bold text-black pt-5'>Our All Applications</h1>
            <p className='text-lg text-black mt-5 mb-10'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className='grid grid-cols-4 mx-5 gap-5 py-5 '>
            <Suspense fallback={<span>Loading.......</span>}>
                    {
                        apps.map((app) => <App key={app.id} app={app}></App>)
                    }
                </Suspense>
        </div>
        </div>
    );
};

export default Apps;