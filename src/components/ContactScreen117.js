import { useState } from "react";
import { PolicyScreen } from "./PolicyScreen";
import { NoteScreen } from "./NoteScreen";
import { InfoScreen } from "./InfoScreen";

export const ContactScreen117 = ({ contact }) => {
  const [nameButton, setNameButton] = useState("Ver Polizas");
  const [infoButton, setInfoButton] = useState("Ver Info");
  const [notesButton, setNotesButton] = useState("Ver Notas");
  const [info, setInfo] = useState({});
  const [policies, setPolicies] = useState([]);
  const [notes, setNotes] = useState([]);

  const fetchCustomers = () => {
    setNameButton("Cargando...");
    fetch("https://search-qq-b.vercel.app/api/main/policies", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ location: 117, customerId: contact.EntityId }),
    })
      .then((response) => response.json())
      .then((data) => {
        setPolicies(data);
        setNameButton("Ver Polizas");
        console.log(policies);
      })
      .catch((error) => {
        alert(
          "An error occurred while processing the customers.",
          error.message,
        );
      });
  };

  const fetchInfo = () => {
    setInfoButton("Cargando...");
    fetch("https://search-qq-b.vercel.app/api/main/info", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ location: 117, customerId: contact.EntityId }),
    })
      .then((response) => response.json())
      .then((data) => {
        setInfo(data);
        setInfoButton("Ver Info");
      })
      .catch((error) => {
        alert(
          "An error occurred while processing the customers.",
          error.message,
        );
      });
  };

  const fetchNotes = () => {
    setNotesButton("Cargando...");
    fetch("https://search-qq-b.vercel.app/api/main/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ location: 117, customerId: contact.EntityId }),
    })
      .then((response) => response.json())
      .then((data) => {
        setNotes(data);
        setNotesButton("Ver Notas");
      })
      .catch((error) => {
        alert(
          "An error occurred while processing the customers.",
          error.message,
        );
      });
  };

  return (
    <div className="col m-3">
      <div className="card">
        <div className="card-body">
          <h4 className="card-title">
            <strong>{contact.ContactName}</strong>
          </h4>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Teléfono:</strong> {contact.PrimaryPhone}
            </li>
            {contact.PrimaryEmail.length > 0 && (
              <li className="list-group-item">
                <strong>Correo:</strong> {contact.PrimaryEmail}
              </li>
            )}
          </ul>
          <button onClick={fetchInfo} className="btn btn-success m-2 col">
            {infoButton}
          </button>
          <button onClick={fetchNotes} className="btn btn-warning m-2 col">
            {notesButton}
          </button>
          {contact.ContactType === "C" && (
            <button onClick={fetchCustomers} className="btn btn-primary m-2 col">
              {nameButton}
            </button>
          )}
          {Object.keys(info).length > 0 && <InfoScreen info={info} />}
          {notes.length > 0 &&
            notes.map((note) => (
              <NoteScreen key={note.Id} notes={note} />
            ))}
          {policies.length > 0 &&
            policies.map((policy) => (
              <div className="card-grid">
                <PolicyScreen key={policy.PolicyId} policy={policy} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
