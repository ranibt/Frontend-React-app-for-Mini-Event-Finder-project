import React, { useEffect, useState } from "react";
import axios from "axios";
import CreateEvent from "./components/CreateEvent";

// 🌍 Haversine formula to calculate distance between two coordinates (in km)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1);
}

export default function App() {
  const [events, setEvents] = useState([]);
  const [filterLocation, setFilterLocation] = useState("");
  const [userLocation, setUserLocation] = useState(null);

  // 📡 Fetch all or filtered events
  const fetchEvents = async (location = "") => {
    try {
      let url = "http://localhost:5000/api/events";
      if (location) url += `?location=${location}`;
      if (userLocation)
        url += `${location ? "&" : "?"}lat=${userLocation.lat}&lon=${userLocation.lon}`;
      const res = await axios.get(url);
      setEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
    }
  };

  // 📍 Detect user location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
        fetchEvents();
      },
      () => {
        console.warn("User location not available");
        fetchEvents();
      }
    );
  }, []);

  // ✳️ Create event callback
  const handleEventCreated = (newEvent) => {
    setEvents([...events, newEvent]);
  };

  // 🔍 Search handler
  const handleSearch = (e) => {
    e.preventDefault();
    fetchEvents(filterLocation.trim());
  };

  // ➕ Join event handler
  const handleJoinEvent = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/events/${id}/join`);
      setEvents((prev) =>
        prev.map((e) =>
          e.id === id
            ? {
                ...e,
                currentParticipants:
                  e.currentParticipants + 1 > e.maxParticipants
                    ? e.maxParticipants
                    : e.currentParticipants + 1,
              }
            : e
        )
      );
    } catch (err) {
      console.error("Error joining event:", err);
      alert("Unable to join — event might be full!");
    }
  };

  // ❌ Delete event handler
  const handleDeleteEvent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/events/${id}`);
      setEvents(events.filter((event) => event.id !== id));
    } catch (err) {
      console.error("Error deleting event:", err);
      alert("Failed to delete event.");
    }
  };

  return (
    <div style={{ ...styles.container, background: theme.background, color: theme.text }}>
      {/* Header */}
      <header style={{ ...styles.header, background: theme.headerBg, color: theme.headerText }}>
        <h1 style={styles.title}>🎯 Mini Event Finder</h1>
        <p style={styles.subtitle}>Discover & Create exciting local events</p>
      </header>

      {/* Create Event */}
      <section style={styles.createSection}>
        <div style={{ ...styles.createCard, background: theme.cardBg, boxShadow: theme.cardShadow }}>
          <CreateEvent onEventCreated={handleEventCreated} />
        </div>
      </section>

      {/* Search Bar */}
      <section style={styles.searchSection}>
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            placeholder="🔍 Filter by location (e.g., Bangalore)"
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchButton}>
            Search
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterLocation("");
              fetchEvents();
            }}
            style={styles.clearButton}
          >
            Clear
          </button>
        </form>
      </section>

      {/* Events List */}
      <section style={styles.eventSection}>
        <h2 style={{ ...styles.eventHeading, color: theme.primary }}>Upcoming Events</h2>
        {events.length === 0 ? (
          <p style={styles.emptyText}>No events found — try another location!</p>
        ) : (
          <div style={styles.grid}>
            {events.map((event) => (
              <div
                key={event.id}
                style={{
                  ...styles.card,
                  background: theme.cardBg,
                  color: theme.text,
                  boxShadow: theme.cardShadow,
                }}
              >
                <h3 style={{ ...styles.cardTitle, color: theme.primary }}>{event.title}</h3>
                <p style={styles.cardDesc}>{event.description}</p>
                <p>📍 <strong>{event.location}</strong></p>
                <p>📅 {event.date}</p>
                <p>👥 {event.currentParticipants}/{event.maxParticipants}</p>

                {/* 📏 Distance from user */}
                {userLocation && event.lat && event.lon && (
                  <p>📏 Distance: {calculateDistance(userLocation.lat, userLocation.lon, event.lat, event.lon)} km</p>
                )}

                <button
                  style={{
                    ...styles.joinButton,
                    backgroundColor:
                      event.currentParticipants >= event.maxParticipants ? "#ccc" : "#1d4ed8",
                    cursor:
                      event.currentParticipants >= event.maxParticipants ? "not-allowed" : "pointer",
                  }}
                  disabled={event.currentParticipants >= event.maxParticipants}
                  onClick={() => handleJoinEvent(event.id)}
                >
                  {event.currentParticipants >= event.maxParticipants ? "Full" : "Join Event"}
                </button>

                {/* ❌ Delete Button */}
                <button
                  style={{
                    ...styles.joinButton,
                    backgroundColor: "#ef4444",
                    marginTop: "10px",
                  }}
                  onClick={() => handleDeleteEvent(event.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer style={{ ...styles.footer, background: theme.headerBg, color: theme.headerText }}>
        <p>© {new Date().getFullYear()} Mini Event Finder | Built with 💻 React & Node.js</p>
      </footer>
    </div>
  );
}

/* 🎨 Light Theme */
const theme = {
  background: "linear-gradient(135deg, #f0f7ff, #ffffff)",
  text: "#111",
  primary: "#1d4ed8",
  cardBg: "#ffffff",
  cardShadow: "0 6px 18px rgba(0,0,0,0.1)",
  headerBg: "#1e3a8a",
  headerText: "#ffffff",
};

/* 🧱 Styles */
const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    overflowX: "hidden",
  },
  header: {
    width: "100%",
    padding: "40px 0",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "10px",
    fontWeight: "700",
  },
  subtitle: {
    fontSize: "1.2rem",
    opacity: 0.9,
  },
  createSection: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "40px 0",
  },
  createCard: {
    width: "90%",
    maxWidth: "600px",
    padding: "30px",
    borderRadius: "15px",
  },
  searchSection: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    marginBottom: "30px",
  },
  searchForm: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center",
  },
  searchInput: {
    padding: "10px 15px",
    fontSize: "1rem",
    borderRadius: "10px",
    border: "1px solid #ccc",
    width: "300px",
    minWidth: "200px",
  },
  searchButton: {
    backgroundColor: "#1d4ed8",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 20px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "all 0.3s ease",
  },
  clearButton: {
    backgroundColor: "#f87171",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 20px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "all 0.3s ease",
  },
  joinButton: {
    marginTop: "10px",
    width: "100%",
    border: "none",
    color: "#fff",
    padding: "10px",
    borderRadius: "10px",
    fontWeight: "600",
    transition: "transform 0.2s, background 0.3s ease",
  },
  eventSection: {
    width: "100%",
    maxWidth: "1400px",
    padding: "30px 3%",
  },
  eventHeading: {
    textAlign: "center",
    marginBottom: "25px",
    fontWeight: "600",
    fontSize: "2rem",
  },
  emptyText: {
    textAlign: "center",
    opacity: 0.7,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "25px",
    width: "100%",
  },
  card: {
    padding: "25px",
    borderRadius: "15px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  cardTitle: {
    fontSize: "1.6rem",
    marginBottom: "10px",
  },
  cardDesc: {
    marginBottom: "10px",
  },
  footer: {
    marginTop: "auto",
    width: "100%",
    textAlign: "center",
    padding: "20px 0",
    fontSize: "0.9rem",
  },
};











