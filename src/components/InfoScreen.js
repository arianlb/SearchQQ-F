export const InfoScreen = ({ info }) => {
  return (
    <div className="card m-3">
      <ul className="list-group list-group-flush">
        <li className="list-group-item list-group-item-light">
          <strong>Agente:</strong> {info.Agent}
        </li>
        <li className="list-group-item list-group-item-light">
          <strong>Contacto desde:</strong> {info.CustomerSinceString}
        </li>
        <li className="list-group-item list-group-item-light">
          <strong>QQ ID:</strong> {info.CustomerID}
        </li>
      </ul>
    </div>
  );
};