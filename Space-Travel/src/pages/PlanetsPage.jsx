import { useEffect, useMemo, useState } from "react";
import SpaceTravelApi from "../services/SpaceTravelApi";
import Loading from "../components/Loading";
import styles from "./PlanetsPage.module.css";

function PlanetsPage() {
  const [planets, setPlanets] = useState([]);
  const [spacecrafts, setSpacecrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpacecraftId, setSelectedSpacecraftId] = useState("");
  const [selectedPlanetId, setSelectedPlanetId] = useState("");
  const [message, setMessage] = useState("");

  const selectedSpacecraft = useMemo(
    () => spacecrafts.find((spacecraft) => spacecraft.id === selectedSpacecraftId),
    [spacecrafts, selectedSpacecraftId]
  );

  const getStationedSpacecraft = (planetId) => {
    return spacecrafts.filter((spacecraft) => spacecraft.currentLocation === planetId);
  };

  const loadData = async () => {
    setLoading(true);
    const [planetResponse, spacecraftResponse] = await Promise.all([
      SpaceTravelApi.getPlanets(),
      SpaceTravelApi.getSpacecrafts(),
    ]);

    setPlanets(planetResponse.isError ? [] : planetResponse.data || []);
    setSpacecrafts(spacecraftResponse.isError ? [] : spacecraftResponse.data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDispatch = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!selectedSpacecraftId || !selectedPlanetId) {
      setMessage("Choose a spacecraft and a destination planet.");
      return;
    }

    const destinationId = Number(selectedPlanetId);

    if (selectedSpacecraft?.currentLocation === destinationId) {
      setMessage("Destination must differ from the spacecraft's current location.");
      return;
    }

    const response = await SpaceTravelApi.sendSpacecraftToPlanet({
      spacecraftId: selectedSpacecraftId,
      targetPlanetId: destinationId,
    });

    if (response.isError) {
      setMessage(response.data?.message || "Unable to dispatch spacecraft.");
      return;
    }

    setMessage("Spacecraft dispatched successfully.");
    setSelectedPlanetId("");
    await loadData();
  };

  if (loading) return <Loading />;

  return (
    <div className={styles.page}>
      <h2>Planets and Stationed Spacecraft</h2>

      <form className={styles.dispatchPanel} onSubmit={handleDispatch}>
        <label>
          Spacecraft
          <select
            value={selectedSpacecraftId}
            onChange={(e) => {
              setSelectedSpacecraftId(e.target.value);
              setSelectedPlanetId("");
              setMessage("");
            }}
          >
            <option value="">Select spacecraft</option>
            {spacecrafts.map((spacecraft) => (
              <option key={spacecraft.id} value={spacecraft.id}>
                {spacecraft.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Destination
          <select
            value={selectedPlanetId}
            onChange={(e) => setSelectedPlanetId(e.target.value)}
            disabled={!selectedSpacecraft}
          >
            <option value="">Select planet</option>
            {planets.map((planet) => (
              <option
                key={planet.id}
                value={planet.id}
                disabled={selectedSpacecraft?.currentLocation === planet.id}
              >
                {planet.name}
                {selectedSpacecraft?.currentLocation === planet.id ? " (current)" : ""}
              </option>
            ))}
          </select>
        </label>

        <button type="submit">Dispatch</button>
      </form>

      {message && <p className={styles.message}>{message}</p>}

      <div className={styles.list}>
        {planets.map((planet) => {
          const stationedSpacecraft = getStationedSpacecraft(planet.id);

          return (
            <article key={planet.id} className={styles.card}>
              <div className={styles.left}>
                <img src={planet.pictureUrl} alt={planet.name} className={styles.image} />
                <h3>{planet.name}</h3>
                <p className={styles.population}>Population: {planet.currentPopulation.toLocaleString()}</p>
              </div>

              <div className={styles.right}>
                <p>Stationed Spacecraft</p>
                {stationedSpacecraft.length > 0 ? (
                  <ul>
                    {stationedSpacecraft.map((spacecraft) => (
                      <li key={spacecraft.id}>{spacecraft.name}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.empty}>No spacecraft stationed here.</p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default PlanetsPage;
