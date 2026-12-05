import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Card from "./components/Card.jsx";
import Form from "./components/Form.jsx";

const initialCards = [
  { id: "1", title: "Props", description: "Data passed from a parent to a child." },
  { id: "2", title: "State", description: "Data a component remembers and updates." },
];

export default function App() {
  const [cards, setCards] = useState(initialCards);

  const addCard = (card) =>
    setCards((list) => [...list, { id: `${Date.now()}`, ...card }]);

  const deleteCard = (id) =>
    setCards((list) => list.filter((c) => c.id !== id));

  return (
    <div className="app">
      <Header title="React Components Practice" count={cards.length} />
      <main>
        <Form onSubmit={addCard} submitLabel="Add Card" />
        {cards.length === 0 ? (
          <p>No cards yet. Add one above.</p>
        ) : (
          <section className="grid">
            {cards.map(({ id, ...card }) => (
              <Card key={id} {...card} onDelete={() => deleteCard(id)} />
            ))}
          </section>
        )}
      </main>
      <Footer author="Your Name" />
    </div>
  );
}
