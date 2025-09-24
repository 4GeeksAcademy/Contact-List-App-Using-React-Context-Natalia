// src/context/ContactsContext.jsx
import React, { createContext, useState, useEffect, useContext, useRef } from "react";


export const ContactsContext = createContext();

export const useContacts = () => useContext(ContactsContext);

const API_BASE = "https://playground.4geeks.com/contact";
const AGENDA_SLUG = "natalia-agenda";

export const ContactsProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

 
 const createAgenda = async () => {
  try {
    const res = await fetch(`https://playground.4geeks.com/contact/agendas/${AGENDA_SLUG}`, {
  method: "POST",
  headers: { "accept": "application/json" },
  body: null,
});


    if (!res.ok) {
      const errorData = await res.json();
      console.error("Błąd przy tworzeniu agendy:", errorData);
      throw new Error("Agenda creation failed");
    }

    console.log("Agenda utworzona");
  } catch (err) {
    console.error("Błąd przy tworzeniu agendy:", err);
  }
};



const createAgendaAttempted = useRef(false);

const fetchContacts = async () => {
  setLoading(true);
  setError(null);
  try {
    const res = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}`);

    if (res.status === 404 && !createAgendaAttempted.current) {
      createAgendaAttempted.current = true;
      await createAgenda();
      return fetchContacts(); 
    }

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

    const data = await res.json();
    setContacts(data.contacts || data);
  } catch (err) {
    setError(err.message);
    setContacts([]);
  } finally {
    setLoading(false);
  }
};


const addContact = async (contact) => {
  try {
    const body = {
      name: contact.full_name,  
      email: contact.email,
      phone: contact.phone,
      address: contact.address,
      agenda_slug: AGENDA_SLUG,
    };

    const res = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error("Błąd podczas dodawania:", JSON.stringify(errorData, null, 2));
      setError("Failed to add contact");
      throw new Error("Failed to add contact");
    }

    await fetchContacts();
  } catch (err) {
    setError(err.message);
    console.error("Błąd podczas dodawania:", err);
  }
};


const updateContact = async (id, updatedData) => {
  try {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error("Błąd podczas aktualizacji:", errorData);
      setError("Failed to update contact"); 
      throw new Error("Failed to update contact");
    }

    await fetchContacts();
  } catch (err) {
    setError(err.message); 
    console.error("Błąd podczas aktualizacji:", err);
  }
};

const deleteContact = async (id) => {
  try {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      setError("Failed to delete contact"); 
      throw new Error("Failed to delete contact");
    }

    await fetchContacts();
  } catch (err) {
    setError(err.message); 
    console.error("Błąd podczas usuwania:", err);
  }
};


const deleteAgenda = async () => {
  try {
    const res = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}`, {
      method: "DELETE",
      headers: {
        "accept": "application/json",
      },
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error("Błąd podczas usuwania agendy:", errorData);
      throw new Error("Failed to delete agenda");
    }

    console.log("Agenda usunięta pomyślnie");
    setContacts([]); 
  } catch (err) {
    console.error("Błąd podczas usuwania agendy:", err);
    setError(err.message);
  }
};


  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <ContactsContext.Provider
      value={{
        contacts,
        loading,
        error,
        addContact,
        deleteContact,
        updateContact,
        deleteAgenda,
        fetchContacts,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
};
