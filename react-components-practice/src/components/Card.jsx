import { useState } from "react";
import Button from "./Button.jsx";

export default function Card({ title, description, onDelete }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="actions">
        <Button variant="secondary" onClick={() => setLiked((v) => !v)}>
          {liked ? "♥ Liked" : "♡ Like"}
        </Button>
        <Button variant="danger" onClick={onDelete}>Delete</Button>
      </div>
    </article>
  );
}
