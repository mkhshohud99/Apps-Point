import React from 'react';
import downlode from '../../assets/icon-downloads.png';
import ratting from '../../assets/icon-ratings.png';
import review from '../../assets/icon-review.png';
import { useLoaderData, useParams } from 'react-router';
import { formatNumber } from '../../../public/numberFormet';
import { BarChart, YAxis } from 'recharts';
import { addToDB } from '../utility/addToDB';

const Details = () => {
    const { id } = useParams();
    const numberId = parseInt(id);
    const data = useLoaderData();
    const selectedId = data.find(item => item.id === numberId);
    console.log(selectedId);

    const handleInstall = id =>{
        addToDB(id)
    }



    const { image, title, ratingAvg, downloads, description, companyName, reviews } = selectedId;
    return (
        <div>
            <div className="card card-side bg-base-100 shadow-sm">
                <figure>
                    <img className='h-[300px] w-[300px]:'
                        src={image}
                        alt="image" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{title}</h2>
                    <p className='card-title items-start'>Developed By: {companyName}</p>
                    <div className='flex justify-between my-5'>
                        <div className=' items-center gap-5 text-2xl font-bold'>
                            <img className='h-[50px] w-[50px]' src={downlode} alt="" srcset="" />{formatNumber(downloads)}
                        </div>
                        <div className=' items-center gap-5 text-2xl font-bold'>
                            <img className='h-[50px] w-[50px]' src={ratting} alt="" />{ratingAvg}
                        </div>
                        <div className=' items-center gap-5 text-2xl font-bold'>
                            <img className='h-[50px] w-[50px]' src={review} alt="" />{formatNumber(reviews)}
                        </div>
                    </div>
                    <div className="card-actions justify-start">
                        <button onClick={()=>handleInstall(id)} className="btn btn-primary">Installation</button>
                    </div>
                </div>

            </div>
            {/* <div>
                <BarChart
                    accessibilityLayer
                    barCategoryGap="10%"
                    barGap={4}
                    data={ratings}
                    height={300}
                    layout="vertical"
                    margin={{
                        bottom: 5,
                        left: 5,
                        right: 5,
                        top: 5
                    }}
                    syncMethod="index"
                    width={500}
                >
                    <Bar
                        barSize={40}
                        dataKey="uv"
                        fill="blue"
                        xAxisId={2}
                    />
                    <Bar
                        barSize={30}
                        dataKey="pv"
                        fill="green"
                        xAxisId={1}
                    />
                    <XAxis
                        type="number"
                        xAxisId={1}
                    />
                    <XAxis
                        orientation="top"
                        type="number"
                        xAxisId={2}
                    />
                    <YAxis type="category" />
                    <RechartsHookInspector />
                </BarChart>
            </div> */}
            <div className='my-10 text-start'>
                <p>{description}</p>
            </div>
        </div>
    );
};

export default Details;