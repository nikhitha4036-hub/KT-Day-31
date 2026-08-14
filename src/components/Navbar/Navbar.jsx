import { NavLink } from 'react-router-dom'
import './Navbar.css'
const links = [{ to: '/', label: 'Home' }, { to: '/career', label: 'Career' }, { to: '/skills', label: 'Skills' }, { to: '/blog', label: 'Insights' }]
function Navbar() { return <header className="navbar"><div className="navbar-inner"><NavLink className="brand" to="/" aria-label="Nikhitha home"><span className="brand-mark">N</span><span>Nikhitha<span className="brand-dot">.</span></span></NavLink><nav className="nav-links" aria-label="Main navigation">{links.map(({ to, label }) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</nav><NavLink className="nav-contact" to="/contact">Let's connect</NavLink></div></header> }
export default Navbar
