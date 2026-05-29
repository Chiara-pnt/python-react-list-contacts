import { useEffect, useState } from "react";
import "./App.css";
import ContactList from "./ContactList";
import ContactForm from "./ContactForm";

function App() {
  const [contacts, setContacts] = useState([
    {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      message: "Hello!",
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentContact, setCurrentContact] = useState({});

  const fetchContacts = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/contacts");
      const data = await response.json();
      setContacts(data.contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  useEffect(() => {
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
      <ContactList
        contacts={contacts}
        updatedCallback={fetchContacts}
        updateContact={openEditModal}
      />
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
            />
          </div>
        </div>
      )}
      <button onClick={() => setIsModalOpen(true)}>Add Contact</button>
    </div>
  );
}

export default App;
