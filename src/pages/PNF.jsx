import React from 'react';
import { Link } from 'react-router';
import { Route } from 'react-router';

const PNF = () => {
    return (
        <div className='text-center bg-red-950 text-white w-[1200px] h-auto min-h-[800px] text-8xl pt-50'>
            <h1>404!!! </h1>
            <p>Page Not Found</p>
            <Link to={'/'}><button className="btn btn-primary">Go Back to Home</button></Link>
        </div>
    );
};

export default PNF;