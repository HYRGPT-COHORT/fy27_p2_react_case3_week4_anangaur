import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { MainContent } from './MainContent'
import { Footer } from './Footer'
export function Layout() { return <div className="shell"><Header /><MainContent><Outlet /></MainContent><div className="footer-wrap"><Footer /></div></div> }
