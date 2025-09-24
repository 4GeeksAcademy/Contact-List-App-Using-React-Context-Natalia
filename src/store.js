export const initialStore = () => {
  return {
    message: null,
    contacts: [
      {
        id: 1,
        name: "Jane Doe",
        email: "jane@example.com",
        phone: "123-456-789",
        favorite: false,
      },
      {
        id: 2,
        name: "Adam Doe",
        email: "adam@example.com",
        phone: "987-654-321",
        favorite: true,
      },
    ],
    navbarOpen: false,
  };
};


export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'toggle_favorite':
      const { id } = action.payload;
      return {
        ...store,
        contacts: store.contacts.map(contact =>
          contact.id === id ? { ...contact, favorite: !contact.favorite } : contact
        ),
      };

    case 'toggle_navbar':
      return {
        ...store,
        navbarOpen: !store.navbarOpen,
      };

    case 'add_contact':
      return {
        ...store,
        contacts: [...store.contacts, action.payload],
      };

    default:
      throw new Error('Unknown action.');
  }
}
