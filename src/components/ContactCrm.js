import { useState } from "react";

export const ContactCrm = ({ contact }) => {
  return (
    <div className="col m-3">
      <div className="card">
        <div className="card-body">
          <h4 className="card-title">
            <strong>{contact.contactName}</strong>
          </h4>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Teléfono:</strong> {contact.phone}
            </li>
            {contact.email && contact.email.length > 0 && (
              <li className="list-group-item">
                <strong>Correo:</strong> {contact.email}
              </li>
            )}
          </ul>
          <button
            onClick={() =>
              window.open(
                `https://app.gohighlevel.com/v2/location/${contact.locationId}/contacts/detail/${contact.id}`,
                "_blank",
              )
            }
            className="btn btn-primary m-2 col"
          >
            Ir al CRM
          </button>
        </div>
      </div>
    </div>
  );
};
