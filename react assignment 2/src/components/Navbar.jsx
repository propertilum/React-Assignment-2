import "../App.css";

const NavLinks = ["Home", "About", "Services", "Contact"]
function Navbar() {
    return (
        <>
            <div className="NavItems">
                <div className="Navlogo">ReactX</div>
                <div className="NavMenu">
                    <ul>
                        {NavLinks.map((link) => (
                            <li className="Navlinks" key={link}>
                                <a className="NavAnchor" href="#">{link}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    )

}

export default Navbar