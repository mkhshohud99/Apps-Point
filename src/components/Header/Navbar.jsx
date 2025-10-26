import React from 'react';
import logo from '../../assets/logo.png'
import { NavLink } from 'react-router';
import github from '../../assets/Github.svg'
import { Link } from 'react-router';

const Navbar = () => {
    const links = <>
        <NavLink to='/' className={'m-2'}>Home</NavLink>
        <NavLink to='/apps' className={'m-2'}>Apps</NavLink>
        <NavLink to='/instalations' className={'m-2'}>Installation</NavLink>
    </>


    return (
        <div className="navbar shadow-sm bg-white text-black">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <Link to={'/'}><a className="btn btn-ghost text-xl flex flex-row gap-0 mx-3"><img className='h-15 w-20' src={logo} alt="" /><span className='text-[#8154e9] font-bold w-full'>APPS POINT</span></a></Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                <NavLink to='https://github.com/mkhshohud99'><a className="btn bg-[#8154e9]"><img className='h-[20px] w-[20px]' src={github} alt="" srcset="" />Contribute</a></NavLink>
            </div>
        </div>
    );
};

export default Navbar;