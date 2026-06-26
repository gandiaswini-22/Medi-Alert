import { useEffect, useState } from "react";

function Reminder() {
  const [meds, setMeds] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("medicines")) || [];
    setMeds(data);
  }, []);

  return (
    <div className="container">
      <h2>Medicine Reminders ⏰</h2>

      {meds.length === 0 ? (
        <p>No reminders found</p>
      ) : (
        meds.map((m, i) => (
          <div className="medicine" key={i}>
            <h3>{m.name}</h3>
            <p>Time: {m.time}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Reminder;