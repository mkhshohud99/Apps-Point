import React from 'react';
import logo1 from '../../assets/playstore.png'
import logo2 from '../../assets/appsstore.png'
import banner from '../../assets/hero.png'

const Banner = () => {
    return (
        <div className=''>
            <div className='pt-15 '>
                <h1 className='text-4xl font-bold text-black'>We Build <br />
                    <span className='text-[#8154e9]'>Productive</span> Apps</h1>
                <p className='px-50 text-[#627382] my-5'>At APPS Point, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.?Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            </div>
            <div className='flex justify-center items-center gap-10 my-5'>
                <button className='btn flex gap-2 items-center justify-center py-7 rounded-xl px-3'><img src={logo1} alt="" srcset="" />Google Play</button>
                <button className='btn flex gap-2 items-center justify-center py-7 rounded-xl px-3'><img src={logo2} alt="" srcset="" />Apps Store</button>
            </div>
            <div className='mt-5'>
                <img className='mx-auto px-50' src={banner} alt="" srcset="" />
            </div>
            <div className='bg-linear-to-bl from-[#632EE3] to-[#9f62f2] pt-30 pb-10'>
                <h2 className='text-3xl font-bold'>Trusted by Millions, Built for You</h2>
                <div className='flex justify-around px-50 my-10'>
                    <div>
                        <small>Total Downloads</small>
                        <h1 className='text-4xl font-bold'>29.6M</h1>
                        <small>21% more than last month</small>
                    </div>
                    <div>
                        <small>Total Reviews</small>
                        <h1 className='text-4xl font-bold'>906K</h1>
                        <small>46% more than last month</small>
                    </div>
                    <div>
                        <small>Active Apps</small>
                        <h1 className='text-4xl font-bold'>132+</h1>
                        <small>31 more will Launch</small>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;