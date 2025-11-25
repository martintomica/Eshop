import {Link} from "react-router-dom";

function Header() {
    return (
        <header style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            padding: "10px",
            background: "#022135",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 1000 
        }}>
            <nav style={{ display: "flex", alignItems: "center", width: "100%", padding: "10px" }}>
                {/* Levá část */}
                <ul style={{ display: "flex", listStyle: "none", margin: 0, padding: 0 }}>
                    <li>
                        <Link to="/shop" style={{
                            textDecoration: "none",
                            background: "#1ABC9C",
                            color: "#e5e4e2",
                            padding: "8px 16px",
                            borderRadius: "5px",
                            font: "Open Sauce"
                        }}>
                            E-shop
                        </Link>
                    </li>
                </ul>

                {/* Pravá část */}
                <ul style={{ listStyle: "none", display: "flex", gap: "20px", margin: 0, paddingRight: "50px", alignItems: "center", marginLeft: "auto" }}>
                    <li><Link to="/" style={{ color: "#e5e4e2", textDecoration: "none" }}>Domů</Link></li>
                    <li><Link to="/services" style={{ color: "#e5e4e2", textDecoration: "none" }}>Služby</Link></li>
                    <li><Link to="/about" style={{ color: "#e5e4e2", textDecoration: "none" }}>O nás</Link></li>
                    <li><Link to="/contact" style={{ color: "#e5e4e2", textDecoration: "none" }}>Kontakt</Link></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;