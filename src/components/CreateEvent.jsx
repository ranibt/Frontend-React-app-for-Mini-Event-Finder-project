import React, { useState } from "react";
import axios from "axios";

function CreateEvent({ onEventCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    date: "",
    maxParticipants: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/events", {
        ...formData,
        currentParticipants: 0,
      });
      onEventCreated(res.data);
      setFormData({
        title: "",
        description: "",
        location: "",
        date: "",
        maxParticipants: "",
      });
    } catch (error) {
      console.error("Error creating event:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.heading}>Create New Event</h2>
      {["title", "description", "location", "date", "maxParticipants"].map((field) => (
        <input
          key={field}
          type={field === "date" ? "date" : field === "maxParticipants" ? "number" : "text"}
          name={field}
          placeholder={field.replace(/([A-Z])/g, " $1")}
          value={formData[field]}
          onChange={handleChange}
          required
          style={styles.input}
        />
      ))}
      <button type="submit" style={styles.button}>
        ➕ Add Event
      </button>
    </form>
  );
}

const styles = {
  form: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  heading: {
    textAlign: "center",
    color: "#222",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  },
  button: {
    padding: "10px",
    backgroundColor: "#2563eb",
    color: "white",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background 0.3s",
  },
};

export default CreateEvent;



