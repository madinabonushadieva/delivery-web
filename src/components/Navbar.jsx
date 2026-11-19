import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'

function Navbar() {
    const { token, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <Link to="/" className="logo">
                    <span className="logo-icon">🛵</span> Delivery
                </Link>

                <nav className="nav-links">
                    <NavLink to="/" end>Bosh sahifa</NavLink>
                    <NavLink to="/couriers">Kuryerlar</NavLink>
                </nav>

                {token ? (
                    <button className="btn btn-outline" onClick={handleLogout}>
                        Chiqish
                    </button>
                ) : (
                    <Link to="/login" className="btn btn-primary">
                        Kirish
                    </Link>
                )}
            </div>
        </header>
    )
}

export default Navbar
