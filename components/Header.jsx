import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Menu } from './Menu'
export function Header() { const { authenticated, user, logout } = useAuth(); const navigate = useNavigate(); return <header className="header"><div className="header-inner"><Link className="brand" to="/">ABC <span>Store</span></Link><Menu /><div className="account">{authenticated ? <><span>Profile: {user?.name ?? 'User'}</span><button onClick={() => { logout(); navigate('/') }}>Logout</button></> : <><Link to="/login">Login</Link><Link to="/register">Register</Link></>}</div></div></header> }
