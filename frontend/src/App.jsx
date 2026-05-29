import { useEffect, useState } from "react";
import "./App.css";
import ContactList from "./ContactList";
import ContactForm from "./ContactForm";
import AlertBanner from "./AlertBanner";

function SunnyBG() {
  return (
    <svg className="weather-bg" viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="50" fill="#FFD93B" />
      {/* Sun rays */}
      {[...Array(8)].map((_, i) => (
        <rect
          key={i}
          x="97"
          y="20"
          width="6"
          height="30"
          fill="#FFD93B"
          transform={`rotate(${i * 45} 100 100)`}
        />
      ))}
    </svg>
  );
}

function RainyBG() {
  return (
    <svg className="weather-bg" viewBox="0 0 200 200">
      <ellipse cx="120" cy="90" rx="60" ry="30" fill="#b3c6e7" />
      {[...Array(8)].map((_, i) => (
        <rect
          key={i}
          x={60 + i * 15}
          y="110"
          width="4"
          height="30"
          fill="#4a90e2"
          rx="2"
        />
      ))}
    </svg>
  );
}

function SnowyBG() {
  return (
    <svg className="weather-bg" viewBox="0 0 200 200">
      {[...Array(10)].map((_, i) => (
        <circle
          key={i}
          cx={30 + i * 16}
          cy={120 + (i % 2) * 20}
          r="6"
          fill="#fff"
          opacity="0.8"
        />
      ))}
      <ellipse cx="120" cy="170" rx="70" ry="18" fill="#e0eafc" />
    </svg>
  );
}
function WindyBG() {
  return (
    <svg className="weather-bg" viewBox="0 0 200 200">
      <path
        d="M30 120 Q80 100 130 120 T200 120"
        stroke="#b3c6e7"
        strokeWidth="8"
        fill="none"
      />
      <path
        d="M50 140 Q100 130 170 140"
        stroke="#b3c6e7"
        strokeWidth="5"
        fill="none"
      />
    </svg>
  );
}

function App() {
  const [contacts, setContacts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentContact, setCurrentContact] = useState({});
  const [alertMessage, setAlertMessage] = useState("");
  const [weather, setWeather] = useState("sunny");

  let WeatherBG = null;
  if (weather === "sunny") WeatherBG = SunnyBG;
  if (weather === "rainy") WeatherBG = RainyBG;
  if (weather === "snowy") WeatherBG = SnowyBG;
  if (weather === "windy") WeatherBG = WindyBG;

  const fetchContacts = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/contacts");
      const data = await response.json();
      setContacts(data.contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  const showAlert = (message, type = "success") => {
    setAlertMessage({ message, type });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchContacts();
  }, []);

  const openEditModal = (contact) => {
    if (isModalOpen) return; // Prevent opening multiple modals
    setCurrentContact(contact);
    setIsModalOpen(true);
  };

  const onUpdate = () => {
    setIsModalOpen(false);
    setCurrentContact({});
    fetchContacts();
  };

  return (
    <div className="App">
      <AlertBanner
        message={alertMessage.message}
        type={alertMessage.type}
        onClose={() => setAlertMessage({ ...alert, message: "" })}
      />
      <div className={`App weather-${weather}`}>
        <WeatherBG />
        <div className="weather-toggle-bar">
          <button
            className={weather === "sunny" ? "active" : ""}
            onClick={() => setWeather("sunny")}
          >
            ☀️
          </button>
          <button
            className={weather === "rainy" ? "active" : ""}
            onClick={() => setWeather("rainy")}
          >
            🌧️
          </button>
          <button
            className={weather === "snowy" ? "active" : ""}
            onClick={() => setWeather("snowy")}
          >
            ❄️
          </button>
          <button
            className={weather === "windy" ? "active" : ""}
            onClick={() => setWeather("windy")}
          >
            💨
          </button>
        </div>
      </div>
      <div className="contact-list">
        <ContactList
          contacts={contacts}
          updatedCallback={fetchContacts}
          updateContact={openEditModal}
          showAlert={showAlert}
        />
      </div>

      {isModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <span
              className="close"
              onClick={() => {
                setIsModalOpen(false);
                setCurrentContact({});
              }}
            >
              &times;
            </span>
            <ContactForm
              existingContact={currentContact}
              updatedCallback={onUpdate}
              showAlert={showAlert}
            />
          </div>
        </div>
      )}
      <button className="sticky-add-btn" onClick={() => setIsModalOpen(true)}>
        Add Contact
      </button>
    </div>
  );
}

export default App;
