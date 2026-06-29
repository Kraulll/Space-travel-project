import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import SpacecraftsPage from "./pages/SpacecraftsPage";
import SpacecraftPage from "./pages/SpacecraftPage";
import ConstructionPage from "./pages/ConstructionPage";
import PlanetsPage from "./pages/PlanetsPage";
import styles from "./App.module.css";

function App() {
  return (
    <Router>
      <div className={styles.app}>
        <NavBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/spacecrafts" element={<SpacecraftsPage />} />
          <Route path="/spacecrafts/:id" element={<SpacecraftPage />} />
          <Route path="/construct" element={<ConstructionPage />} />
          <Route path="/planets" element={<PlanetsPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
