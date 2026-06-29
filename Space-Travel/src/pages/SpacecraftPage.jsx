import { useParams, Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import SpaceTravelApi from "../services/SpaceTravelApi";
import Loading from "../components/Loading";
import styles from "./SpacecraftPage.module.css";

function SpacecraftPage() {
  const { id } = useParams();
  const [spacecraft, setSpacecraft] = useState(null);
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);

  const currentPlanet = useMemo(
    () => planets.find((planet) => planet.id === spacecraft?.currentLocation),
    [planets, spacecraft]
  );

  useEffect(() => {
    Promise.all([
      SpaceTravelApi.getSpacecraftById({ id }),
      SpaceTravelApi.getPlanets(),
    ]).then(([spacecraftResponse, planetResponse]) => {
      setSpacecraft(spacecraftResponse.isError ? null : spacecraftResponse.data);
      setPlanets(planetResponse.isError ? [] : planetResponse.data || []);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loading />;

  if (!spacecraft) {
    return (
      <div className={styles.page}>
        <h2>Spacecraft not found</h2>
        <Link to="/spacecrafts" className={styles.backLink}>Back to spacecrafts</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link to="/spacecrafts" className={styles.backLink}>Back to spacecrafts</Link>
      <div className={styles.imageContainer}>
        <img
          src={spacecraft.pictureUrl || "https://via.placeholder.com/150"}
          alt={spacecraft.name}
          className={styles.image}
        />
      </div>
      <div className={styles.info}>
        <h2>{spacecraft.name}</h2>
        <p>Capacity: {spacecraft.capacity.toLocaleString()}</p>
        <p>Current location: {currentPlanet?.name || "Unknown"}</p>
      </div>
      <div className={styles.description}>
        <h3>Description</h3>
        <p>{spacecraft.description}</p>
      </div>
    </div>
  );
}

export default SpacecraftPage;
