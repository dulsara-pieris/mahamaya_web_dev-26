import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav>
            <Link to="/">Open One</Link>
            <div className="nav-link">
                <Link to="/">Home</Link>
                <Link to="/buy">Buy</Link>
                <Link to="/about">About</Link>
            </div>
        </nav>
    )
}

export default Navbar