import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <Link to="/" className="brand">
                    <span className="brand-mark">O</span>
                    <span>OCMS</span>
                </Link>

                <nav className="footer-links" aria-label="Footer">
                    <Link to="/">Home</Link>
                    <Link to="/courses">Courses</Link>
                    <Link to="/login">Login</Link>
                </nav>

                <p>© {new Date().getFullYear()} OCMS. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
