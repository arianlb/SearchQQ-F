export const NoteScreen = ({ notes }) => {
  return (
    <div className="card m-3">
      <ul className="list-group list-group-flush">
        <li className="list-group-item list-group-item-warning">
          <strong>Creado por:</strong> {notes.CreatedBy}
        </li>
        <li className="list-group-item list-group-item-light">
          <strong>Fecha:</strong>{" "}
          {notes.CreatedOn.substring(0, 10)}
        </li>
        <li className="list-group-item list-group-item-light">
          <strong>Nota:</strong> {notes.Comment}
        </li>
      </ul>
    </div>
  );
};