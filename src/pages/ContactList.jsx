import { useContacts } from "../context/ContactsContext";
import { ContactCard } from "../components/ContactCard";
import { Link } from "react-router-dom"; 

const ContactList = () => {
  const { contacts, loading, error } = useContacts();

  if (loading) return <p>Loading contacts...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="contact-list-page">
      <h1>CONTACT LIST</h1>
      {contacts.length === 0 ? (
        <p>No contacts found</p>
      ) : (
        contacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} />
        ))
      )}
      <Link to="/">
        <button className="btn btn-primary">Back home</button>
      </Link>
    </div>
  );
};

export default ContactList;
