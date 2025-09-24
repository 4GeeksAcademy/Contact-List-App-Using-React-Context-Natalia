import React from "react";
import ReactDOM from "react-dom/client";
import { ContactsProvider } from "./context/ContactsContext";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ContactsProvider>
      <RouterProvider router={router} />
    </ContactsProvider>
  </React.StrictMode>
);
