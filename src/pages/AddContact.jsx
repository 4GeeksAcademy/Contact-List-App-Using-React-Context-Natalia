import React, { useState } from "react";
import { useContacts } from "../context/ContactsContext";
import { useNavigate } from "react-router-dom";


export const AddContact = () => {
  const { addContact } = useContacts();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addContact(formData);  
    navigate("/contacts");
  };

  return (
    <div className="add-contact-container">
      <h2>Add New Contact</h2>
      <form onSubmit={handleSubmit} className="add-contact-form">
        <label>
          Full Name
          <input
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            placeholder="Full Name"
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
        </label>
        <label>
          Phone
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            required
          />
        </label>
        <label>
          Address
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Address"
            required
          />
        </label>
        <button type="submit" className="btn-submit">Add Contact</button>
      </form>
    </div>
  );
};
