import styles from "./HomePage.module.css";

function HomePage() {
  const sections = [
    {
      title: "Manage the Fleet",
      text: "View every spacecraft, open full details, construct new vessels, and decommission spacecraft that are no longer in service."
    },
    {
      title: "Coordinate Planetary Missions",
      text: "Review each planet, see which spacecraft are stationed there, and dispatch spacecraft to new destinations."
    },
    {
      title: "Build With Confidence",
      text: "The construction form checks required spacecraft details before adding a new vessel to the fleet."
    },
  ];

  return (
    <main className={styles.home}>
      <h1>Space Travel Command Center</h1>
      <p className={styles.intro}>
        Welcome aboard. Use this app to manage spacecraft, plan planetary dispatches, and keep humanity's fleet ready for its next mission.
      </p>
      <div className={styles.grid}>
        {sections.map((section) => (
          <section key={section.title} className={styles.card}>
            <h3>{section.title}</h3>
            <p>{section.text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}

export default HomePage;
