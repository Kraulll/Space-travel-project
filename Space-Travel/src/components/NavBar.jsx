import { NavLink } from "react-router-dom";
import styles from "./NavBar.module.css";

function NavBar() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ""}>🏠 Home</NavLink>
      <NavLink to="/spacecrafts" className={({ isActive }) => isActive ? styles.active : ""}>🚀 Spacecrafts</NavLink>
      <NavLink to="/planets" className={({ isActive }) => isActive ? styles.active : ""}>🪐 Planets</NavLink>
    </nav>
  );
}

export default NavBar;
