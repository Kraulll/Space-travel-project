import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SpaceTravelApi from "../services/SpaceTravelApi";
import Loading from "../components/Loading";
import styles from "./SpacecraftsPage.module.css";

function SpacecraftsPage() {
  const [spacecrafts, setSpacecrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSpacecrafts = async () => {
    setLoading(true);
    const response = await SpaceTravelApi.getSpacecrafts();

    if (response.isError) {
      setError("Unable to load spacecraft.");
      setSpacecrafts([]);
    } else {
      setError("");
      setSpacecrafts(response.data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadSpacecrafts();
  }, []);

  const handleDecommission = async (id) => {
    const response = await SpaceTravelApi.destroySpacecraftById({ id });

    if (response.isError) {
      setError("Unable to decommission spacecraft.");
      return;
    }

    setSpacecrafts((current) => current.filter((spacecraft) => spacecraft.id !== id));
  };

  if (loading) return <Loading />;

  return (
    <div className={styles.page}>
      <h2>Spacecraft Fleet</h2>
      <Link to="/construct" className={styles.addBtn}>+ Build a Spacecraft</Link>
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.list}>
        {spacecrafts.map((spacecraft) => (
          <article key={spacecraft.id} className={styles.card}>
            <Link to={`/spacecrafts/${spacecraft.id}`} className={styles.detailsLink}>
              <img
                src={spacecraft.pictureUrl || "https://via.placeholder.com/150"}
                alt={spacecraft.name}
                className={styles.image}
              />
              <div className={styles.info}>
                <h3>{spacecraft.name}</h3>
                <p>Capacity: {spacecraft.capacity.toLocaleString()}</p>
                <p>{spacecraft.description}</p>
              </div>
            </Link>
            <button
              type="button"
              className={styles.deleteBtn}
              onClick={() => handleDecommission(spacecraft.id)}
            >
              Decommission
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

export default SpacecraftsPage;
