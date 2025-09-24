import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { StoreProvider } from "./hooks/useGlobalReducer";
import { ContactsProvider } from "./context/ContactsContext"; 

const Main = () => (
  <React.StrictMode>
    
      <ContactsProvider>
        <RouterProvider router={router} />
      </ContactsProvider>

  </React.StrictMode>
);

ReactDOM.createRoot(document.getElementById("root")).render(<Main />);
