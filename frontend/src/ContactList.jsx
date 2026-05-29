function ContactList({ contacts, updatedCallback, updateContact, showAlert }) {
  const onDelete = async (contact) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:5000/delete_contact/${contact.id}`,
        { method: "DELETE" }
      );
      if (response.ok) {
        updatedCallback();
        if (showAlert) showAlert("Contact deleted successfully!", "success");
      } else {
        if (showAlert) showAlert("Error deleting contact.", "error");
        console.error("Error deleting contact:", response.statusText);
      }
    } catch (error) {
      if (showAlert) showAlert("Error deleting contact.", "error");
      console.error("Error deleting contact:", error);
    }
  };
  return (
    <div className="contact-list">
      <h2 className="app-title">Contact List</h2>
      {contacts.map((contact) => (
        <div className="contact-card" key={contact.id}>
          <div className="contact-info">
            <div>
              <strong>First Name:</strong> {contact.firstName}
            </div>
            <div>
              <strong>Last Name:</strong> {contact.lastName}
            </div>
            <div>
              <strong>Email:</strong> {contact.email}
            </div>
            <div>
              <strong>Message:</strong> {contact.message}
            </div>
            <div className="contact-actions">
              <button onClick={() => updateContact(contact)}>Edit</button>
              <button
                onClick={() => {
                  onDelete(contact);
                  updatedCallback();
                }}
              >
                Delete
              </button>
            </div>
          </div>
          {contact.imageUrl && (
            <div className="contact-image-side">
              <img
                src={`http://127.0.0.1:5000${contact.imageUrl}`}
                alt="Contact"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ContactList;
