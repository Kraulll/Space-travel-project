import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SpaceTravelApi from "../services/SpaceTravelApi";
import styles from "./ConstructionPage.module.css";

function ConstructionPage() {
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("");
  const [description, setDescription] = useState("");
  const [pictureUrl, setPictureUrl] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};

    if (!name.trim()) nextErrors.name = "Name is required.";
    if (!capacity || Number(capacity) <= 0) nextErrors.capacity = "Capacity is required.";
    if (!description.trim()) nextErrors.description = "Description is required.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!validate()) return;

    const result = await SpaceTravelApi.buildSpacecraft({
      name: name.trim(),
      capacity: Number(capacity),
      description: description.trim(),
      pictureUrl: pictureUrl.trim() || undefined,
    });

    if (!result.isError) {
      navigate("/spacecrafts");
    } else {
      setSubmitError("Error building spacecraft. Please try again.");
    }
  };

  return (
    <div className={styles.page}>
      <h2>Construct New Spacecraft</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        {errors.name && <p className={styles.error}>{errors.name}</p>}

        <label>
          Capacity
          <input
            type="number"
            min="1"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
          />
        </label>
        {errors.capacity && <p className={styles.error}>{errors.capacity}</p>}

        <label>
          Picture URL
          <input
            type="url"
            value={pictureUrl}
            onChange={(e) => setPictureUrl(e.target.value)}
          />
        </label>

        <label>
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        {errors.description && <p className={styles.error}>{errors.description}</p>}

        {submitError && <p className={styles.error}>{submitError}</p>}
        <button type="submit">Construct</button>
      </form>
      <button type="button" className={styles.backLink} onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default ConstructionPage;
