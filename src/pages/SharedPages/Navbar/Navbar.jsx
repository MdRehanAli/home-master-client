import { Link, NavLink } from 'react-router-dom';
import logo from '../../../../src/assets/logo/logo.png'

const Navbar = () => {

    const navlinks = <>

        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/services">Services</NavLink></li>
        <li>
            <details>
                <summary>Dashboard</summary>
                <ul className="p-2">
                    <li><NavLink to="/addService"> Add Service </NavLink></li>
                    <li><NavLink to="/manageService"> Manage Service </NavLink></li>
                    <li><NavLink to="/bookedServices"> Booked Services </NavLink></li>
                    <li><NavLink to="/serviceToDo"> Service To Do </NavLink></li>
                </ul>
            </details>
            <NavLink to="/dashboard"></NavLink>

        </li>

    </>

    return (
        <div className='max-w-7xl mx-auto my-8 z-50 relative'>
            <div className="navbar bg-base-100 ">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                        </div>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                            {navlinks}
                        </ul>
                    </div>
                    <Link to="/" className='btn btn-ghost'>
                        <img className='w-3/4' src={logo} alt="Logo" />
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex ">
                    <ul className="menu menu-horizontal px-1">
                        {navlinks}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn btn-outline hover:bg-orange-400">Login</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;