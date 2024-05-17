import { Link, NavLink } from 'react-router-dom';
import logo from '../../../../src/assets/logo/logo.png'
import { useContext, useEffect, useState } from 'react';
import { IoMoon, IoSunnyOutline } from 'react-icons/io5';
import { AuthContext } from '../../../providers/AuthProvider';
import Swal from 'sweetalert2';

const Navbar = () => {

    const { user, logOut } = useContext(AuthContext)

    const handleLogOut = () => {
        Swal.fire({
            title: "Are you sure, you want to logout?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, LogOut now!"
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: "Logged Out Successfully!",
                    text: "Click Login button for Login again",
                    icon: "success"
                });
                logOut()
                    .then()
                    .cath(error => console.log(error))
            }
        });

    }


    const [darkMode, setDarkMode] = useState(false)

    useEffect(() => {
        if (darkMode) {

            document.documentElement.classList.add('dark')
        }
        else {
            document.documentElement.classList.remove('dark')

        }
    }, [darkMode])


    const navlinks = <>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/allServices">All Services</NavLink></li>
        {
            user && <li>
                <details>
                    <summary>Dashboard</summary>
                    <ul className="p-2  lg:text-black lg:bg-white">
                        <li><NavLink to="/addService"> Add Service </NavLink></li>
                        <li><NavLink to="/manageService"> Manage Service </NavLink></li>
                        <li><NavLink to="/bookedService"> Booked Services </NavLink></li>
                        <li><NavLink to="/serviceToDo"> Service To Do </NavLink></li>
                    </ul>
                </details>
            </li>
        }
    </>

    return (
        <div className='max-w-7xl mx-auto pt-8 mb-12 z-50 relative dark:bg-black dark:text-white'>
            <div className="navbar">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                        </div>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow rounded-box w-52 dark:text-black dark:bg-white text-black bg-white">
                            {navlinks}
                        </ul>
                    </div>
                    <Link to="/" className='btn btn-ghost'>
                        <img className='w-3/4 dark:bg-orange-100 dark:bg-opacity-50 ' src={logo} alt="Logo" />
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex ">
                    <ul className="menu menu-horizontal px-1">
                        {navlinks}
                    </ul>
                </div>
                <div className="navbar-end">

                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        {
                            user &&
                            <div className="w-10 rounded-full">
                                <img alt="Tailwind CSS Navbar component" src={user.photoURL} />
                            </div>
                        }
                    </div>

                    <button className='text-4xl mr-3' onClick={() => {
                        setDarkMode(!darkMode)
                    }}>
                        {darkMode ? <IoSunnyOutline /> : <IoMoon />}
                    </button>

                    {
                        user?.email ?
                            <Link to="/">
                                <button onClick={handleLogOut} className="btn">Log Out</button>
                            </Link>

                            :
                            <Link to="/login" className="btn hover:bg-orange-400">Login</Link>
                    }
                </div>
            </div>
        </div>
    );
};

export default Navbar;