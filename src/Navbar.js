import { Link } from "react-router-dom";
const Navbar = () => {

    
    return (  
        <nav className="nav">
        <h1>Blog Site</h1>
        <>
        <Link to="/">Home</Link>
        <Link to="/create">create new</Link>
        
        </>
        </nav>
    );
}
 
export default Navbar;