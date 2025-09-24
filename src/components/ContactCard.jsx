// ContactCard.js
import React from "react";
import { useContacts } from "../context/ContactsContext";
import maleFace from "../assets/img/male-face.jpg"; 
import backgroundImage from "../assets/img/contactlistback.jpg"; 

export const ContactCard = ({ contact }) => {
  const { deleteContact } = useContacts();

  const avatarUrl = maleFace;

  return (
    <div className="contact-card">
      <img
        src={avatarUrl}
        alt={`${contact.full_name} avatar`}
        className="contact-avatar"
      />
      <div className="contact-info">
        <h3>{contact.full_name}</h3>
        <p>Email: {contact.email}</p>
        <p>Phone: {contact.phone}</p>
        <p>Address: {contact.address}</p>
      </div>
      <button
        className="delete-button"
        onClick={() => {
          if (window.confirm(`Delete ${contact.full_name}?`)) {
            deleteContact(contact.id);
          }
        }}
      >
        Delete
      </button>
    </div>
  );
};
