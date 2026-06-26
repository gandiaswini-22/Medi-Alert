import { useState, useEffect } from "react";

function AddMedicine() {
  const [name, setName] = useState("");
  const [time, setTime] = useState("");
  const [list, setList] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("medicines")) || [];
    setList(data);
  }, []);

  const addMedicine = () => {
    if (!name || !time) {
      alert("Enter Medicine and Time");
      return;
    }

    const updated = [...list, { name, time }];

    setList(updated);
    localStorage.setItem("medicines", JSON.stringify(updated));

    setName("");
    setTime("");
  };

  return (
    <div className="container">
      <h2>Add Medicine</h2>

      <input
        type="text"
        placeholder="Medicine Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button onClick={addMedicine}>Add</button>

      <h3>Medicine List</h3>

      {list.map((item, index) => (
        <div className="medicine" key={index}>
          <h4>{item.name}</h4>
          <p>{item.time}</p>
        </div>
      ))}
    </div>
  );
}

export default AddMedicine;