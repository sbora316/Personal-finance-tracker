import { NavLink } from "react-router";
import './Navbar.css';

function NavBar(){
    return ( 
        <nav className="navbar">
            <div className="nav-logo">
                Shweta's Personal Finance Tracker
            </div>
            <div className="Nav-container">
                <NavLink to='/' >Home </NavLink>
                <NavLink to='/analytics' >Analytics </NavLink>
                <NavLink to='/transactions'>Transactions </NavLink>
            </div>
        </nav>
    

)}

export default NavBar;