import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
export function Menu() { const { authenticated } = useAuth(); const { itemCount } = useCart(); return <nav className="nav" aria-label="Main navigation"><NavLink to="/">Products</NavLink><NavLink to="/cart">Cart ({itemCount})</NavLink>{authenticated && <NavLink to="/orders">Orders</NavLink>}</nav> }
