import { useState } from "react";
import { useForm } from "../hooks/useForm";
import { ContactScreen89 } from "./ContactScreen89";
import { ContactScreen117 } from "./ContactScreen117";
import { ContactCrm } from "./ContactCrm";

export const SearchScreen = () => {
  const [nameButton, setNameButton] = useState("Buscar en QQCatalyst");
  const [nameButton2, setNameButton2] = useState("Buscar en el CRM");
  const [activeButton, setActiveButton] = useState(true);
  const [contacts, setContacts] = useState({
    sebanda89: [],
    sebanda117: [],
  });
  const [contactsCrm, setContactsCrm] = useState({
    safeCrm: [],
    trustCrm: [],
  });
  const [formValues, handleInputChange] = useForm({
    criteria: "",
  });
  const { criteria } = formValues;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeButton) {
      setNameButton("Cargando...");
      fetchCustomers();
      setContactsCrm({
        safeCrm: [],
        trustCrm: [],
      });
    } else {
      setNameButton2("Cargando...");
      fetchCustomersCRM();
      setContacts({
        sebanda89: [],
        sebanda117: [],
      });
    }
  };

  const fetchCustomers = () => {
    fetch("https://search-qq-b.vercel.app/api/main/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formValues),
    })
      .then((response) => response.json())
      .then((data) => {
        setContacts(data);
        setNameButton("Buscar en QQCatalyst");
        if (data.sebanda89.length === 0 && data.sebanda117.length === 0) {
          alert("No se encontraron contactos con el criterio proporcionado en QQCatalyst.");
        }
      })
      .catch((error) => {
        alert(
          "An error occurred while processing the customers.",
          error.message,
        );
      });
  };
  
  const fetchCustomersCRM = () => {
    fetch("https://search-qq-b.vercel.app/api/main/search/crm", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formValues),
    })
      .then((response) => response.json())
      .then((data) => {
        setContactsCrm(data);
        setNameButton2("Buscar en el CRM");
        if (data.trustCrm.length === 0 && data.safeCrm.length === 0) {
          alert("No se encontraron contactos con el criterio proporcionado en el CRM.");
        }
      })
      .catch((error) => {
        alert(
          "An error occurred while processing the customers.",
          error.message,
        );
      });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>Buscar Contacto</h1>
        <hr />

        <div className="mb-3">
          <label className="form-label">Criterio de busqueda:</label>
          <div className="form-group">
            <input
              type="text"
              name="criteria"
              className="form-control"
              placeholder="Phone, Name, Email or Policy #"
              autoComplete="off"
              value={criteria}
              onChange={handleInputChange}
            />
          </div>
        </div>
        <button type="submit" onClick={() => setActiveButton(true)} className="btn btn-primary mb-3 col-12">
          {nameButton}
        </button>
        <button type="submit" onClick={() => setActiveButton(false)} className="btn btn-primary mb-3 col-12">
          {nameButton2}
        </button>
      </form>

      {contacts.sebanda89.length > 0 && (
        <>
          <label className="form-label">Sebanda 89</label>
          <div className="card-group">
            {contacts.sebanda89.map((contact) => (
              <ContactScreen89 key={contact.EntityId} contact={contact} />
            ))}
          </div>
        </>
      )}

      {contacts.sebanda117.length > 0 && (
        <>
          <label className="form-label">Sebanda 117</label>
          <div className="card-group">
            {contacts.sebanda117.map((contact) => (
              <ContactScreen117 key={contact.EntityId} contact={contact} />
            ))}
          </div>
        </>
      )}
      
      {contactsCrm.safeCrm.length > 0 && (
        <>
          <label className="form-label">Safe CRM</label>
          <div className="card-group">
            {contactsCrm.safeCrm.map((contact) => (
              <ContactCrm key={contact.id} contact={contact} />
            ))}
          </div>
        </>
      )}

      {contactsCrm.trustCrm.length > 0 && (
        <>
          <label className="form-label">Trust CRM</label>
          <div className="card-group">
            {contactsCrm.trustCrm.map((contact) => (
              <ContactCrm key={contact.id} contact={contact} />
            ))}
          </div>
        </>
      )}
    </>
  );
};
