import { useState } from "react";

function ContactForm({ existingContact, updatedCallback, showAlert }) {
  const [formData, setFormData] = useState({
    firstName: existingContact.firstName || "",
    lastName: existingContact.lastName || "",
    email: existingContact.email || "",
    message: existingContact.message || "",
  });

  const isUpdate = !!existingContact.id;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        isUpdate
          ? `http://127.0.0.1:5000/update_contact/${existingContact.id}`
          : "http://127.0.0.1:5000/create_contact",
        {
          method: isUpdate ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );
      const data = await response.json();
      if (showAlert) {
        showAlert(
          isUpdate
            ? "Contact updated successfully!"
            : "Contact added successfully!",
          "success"
        );
      }
      console.log("Contact added:", data);
    } catch (error) {
      if (showAlert) showAlert("Error saving contact.", "error");
      console.error("Error adding contact:", error);
    } finally {
      if (updatedCallback) {
        updatedCallback();
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="firstName">First Name</label>
      <input
        type="text"
        name="firstName"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange}
      />
      <label htmlFor="lastName">Last Name</label>
      <input
        type="text"
        name="lastName"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange}
      />
      <label htmlFor="email">Email</label>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />
      <label htmlFor="message">Message</label>
      <textarea
        name="message"
        placeholder="Message"
        value={formData.message}
        onChange={handleChange}
      />
      <button type="submit">
        {isUpdate ? "Update Contact" : "Add Contact"}
      </button>
    </form>
  );
}

export default ContactForm;
