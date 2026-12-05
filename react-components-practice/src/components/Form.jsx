import { useState } from "react";
import Button from "./Button.jsx";

const empty = { title: "", description: "" };

export default function Form({ onSubmit, submitLabel = "Add" }) {
  const [values, setValues] = useState(empty);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const title = values.title.trim();
    const description = values.description.trim();
    if (!title || !description) {
      setError("Please fill in both fields.");
      return;
    }
    onSubmit({ title, description });
    setValues(empty);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="title" aria-label="Title" placeholder="Title"
        value={values.title} onChange={handleChange} />
      <textarea name="description" aria-label="Description" placeholder="Description"
        value={values.description} onChange={handleChange} />
      {error && <p className="error" role="alert">{error}</p>}
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
