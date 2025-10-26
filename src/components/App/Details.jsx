import React from 'react';
import downlode from '../../assets/icon-downloads.png';
import ratting from '../../assets/icon-ratings.png';
import { useLoaderData, useParams } from 'react-router';
import { formatNumber } from '../../../public/numberFormet';

const Details = () => {
    const { id } = useParams();
    const numberId = parseInt(id);
    const data = useLoaderData();
    const selectedId = data.find(item => item.id === numberId);
    console.log(selectedId)
    const { image, title, ratingAvg, downloads, description, companyName } = selectedId;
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
                    <div className='flex justify-between'>
                        <div className='flex justify-between items-center gap-5 text-2xl font-bold'>
                            <img className='h-[50px] w-[50px]' src={downlode} alt="" srcset="" />{formatNumber(downloads)}
                        </div>
                        <div className='flex justify-between items-center gap-5 text-2xl font-bold'>
                            <img className='h-[50px] w-[50px]' src={ratting} alt="" />{ratingAvg}
                        </div>
                        <div></div>
                    </div>
                    <div className="card-actions justify-start">
                        <button className="btn btn-primary">Installation</button>
                    </div>
                </div>

            </div>
            <div>
                <p>{description}</p>
            </div>
        </div>
    );
};

export default Details;