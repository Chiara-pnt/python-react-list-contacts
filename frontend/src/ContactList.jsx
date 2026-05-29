function ContactList({ contacts, updatedCallback, updateContact }) {
  const onDelete = async (contact) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:5000/delete_contact/${contact.id}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        updatedCallback();
        alert("Contact deleted successfully!");
      } else {
        console.error("Error deleting contact:", response.statusText);
      }
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

  return (
    <div>
      <h2>Contact List</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id}>
              <td>{contact.id}</td>
              <td>{contact.firstName}</td>
              <td>{contact.lastName}</td>
              <td>{contact.email}</td>
              <td>{contact.message}</td>
              <td>
                <button
                  onClick={() => {
                    updateContact(contact);
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    onDelete(contact);
                    updatedCallback();
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ContactList;
