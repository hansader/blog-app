import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

function Navbar() {
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth.isAuthenticated);

  return (
    <nav className="blog-nav">
      <div className="nav-inner">
        <Link to="/" className="brand">Blog<span>Craft</span></Link>
        <div className="nav-links">
          {auth && (
            <>
              <Link to="/" className="nav-link-home">
                <i className="fas fa-newspaper me-1"></i> Home
              </Link>
              <Link to="/add" className="nav-link-add">
                <i className="fas fa-pen me-1"></i> Write Post
              </Link>
              <button className="nav-link-logout" onClick={() => dispatch({ type: "LOGOUT" })}>
                <i className="fas fa-sign-out-alt me-1"></i> Logout
              </button>
            </>
          )}
          {!auth && (
            <Link to="/login" className="nav-link-add">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;