import { NavLink } from "react-router-dom";
import celestialObjects from "../data/celestialObjects";

function NavBar() {
  return (
    <nav className="navbar">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        Home
      </NavLink>
      {celestialObjects.map((obj) => (
        <NavLink
          key={obj.id}
          to={`/object/${obj.id}`}
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          {obj.title}
        </NavLink>
      ))}
    </nav>
  );
}

export default NavBar;
