import React, { Suspense } from 'react';
import Item from '../Item/Item';

const Items = ({ data }) => {

    const slicedata = data.slice(0, 8);
    return (
        <div>
            <h1 className='text-4xl font-bold text-black mt-5'>Trending Apps</h1>
            <p className='text-lg text-black mt-5 mb-10'>Explore All Trending Apps on the Market developed by us</p>
            <div className='grid grid-cols-4 mx-5 gap-5'>
                <Suspense fallback={<span>Loading.......</span>}>
                    {
                        slicedata.map((singleItem) => <Item key={singleItem.id} singleItem={singleItem}></Item>)
                    }
                </Suspense>
            </div>
        </div>
    );
};

export default Items;