import { useState } from "react";

function ContactForm({ existingContact, updatedCallback, showAlert }) {
  const [formData, setFormData] = useState({
    firstName: existingContact.firstName || "",
    lastName: existingContact.lastName || "",
    email: existingContact.email || "",
    message: existingContact.message || "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    existingContact.imageUrl
      ? `http://127.0.0.1:5000${existingContact.imageUrl}`
      : null
  );

  const isUpdate = !!existingContact.id;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let response, data;
      if (imageFile) {
        // Use FormData if image is present
        const fd = new FormData();
        Object.entries(formData).forEach(([key, value]) =>
          fd.append(key, value)
        );
        fd.append("image", imageFile);
        response = await fetch(
          isUpdate
            ? `http://127.0.0.1:5000/update_contact/${existingContact.id}`
            : "http://127.0.0.1:5000/create_contact",
          {
            method: isUpdate ? "PATCH" : "POST",
            body: fd,
          }
        );
      } else {
        // Fallback to JSON if no image
        response = await fetch(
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
      }
      data = await response.json();
      console.log("Response from server:", data);

      if (showAlert) {
        showAlert(
          isUpdate
            ? "Contact updated successfully!"
            : "Contact added successfully!",
          "success"
        );
      }
      if (updatedCallback) updatedCallback();
    } catch (error) {
      if (showAlert) showAlert("Error saving contact.", "error");
      console.error("Error adding contact:", error);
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
        required
      />
      <label htmlFor="lastName">Last Name</label>
      <input
        type="text"
        name="lastName"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange}
        required
      />
      <label htmlFor="email">Email</label>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <label htmlFor="message">Message</label>
      <textarea
        name="message"
        placeholder="Message"
        value={formData.message}
        onChange={handleChange}
      />
      <label htmlFor="image">Image</label>
      <input
        type="file"
        name="image"
        accept="image/*"
        onChange={handleImageChange}
      />
      {imagePreview && (
        <div style={{ margin: "10px 0" }}>
          <img
            src={imagePreview}
            alt="Preview"
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
        </div>
      )}
      <button type="submit">
        {isUpdate ? "Update Contact" : "Add Contact"}
      </button>
    </form>
  );
}

export default ContactForm;
