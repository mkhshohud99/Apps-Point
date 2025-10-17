import React from 'react';
import downlode from '../../assets/icon-downloads.png';
import ratting from '../../assets/icon-ratings.png';

const App = ({ app }) => {
    console.log(app)
    const {image, title, ratingAvg, downloads} = app


    return (
        <div className='col-span-1'>
            <div className="card bg-white text-black w-full shadow-sm p-0">
                <figure>
                    <img className='w-full'
                        src={image}
                        alt="Products Image" />
                </figure>
                <div className="card-body p-0">
                    <p className='text-lg my-5'>{title}</p>
                    <div className="card-actions justify-between">
                        <div className="btn bg-[#ebe6e6] text-green-500 p-2"><img className='h-[20px] w-[20px]' src={downlode} alt="" srcset="" />{downloads}</div>
                        <div className="btn bg-[#ebe6e6] text-yellow-700 p-2"><img className='h-[20px] w-[20px]' src={ratting} alt="" />{ratingAvg}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;