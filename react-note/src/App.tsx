import { useState } from "react";
import type { FormEvent } from "react";
import useLocalStorage, { type Note } from "./hooks/useLocalStorage";

function App() {
  const { value: notes, setValue: setNotes } = useLocalStorage("notes", []);

  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedText = text.trim();

    if (trimmedText === "") {
      return;
    }

    if (editingId !== null) {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === editingId
            ? { ...note, text: trimmedText }
            : note
        )
      );
    } else {
      const newNote: Note = {
        id: Date.now(),
        text: trimmedText,
      };

      setNotes((currentNotes) => [...currentNotes, newNote]);
    }

    setText("");
    setEditingId(null);
  }

  function handleEdit(note: Note) {
    setText(note.text);
    setEditingId(note.id);
  }

  function handleDelete(id: number) {
    setNotes((currentNotes) =>
      currentNotes.filter((note) => note.id !== id)
    );

    if (editingId === id) {
      setText("");
      setEditingId(null);
    }
  }

  return (
    <main>
      <h1>Мои заметки</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Введите заметку"
        />

        <button type="submit">
          {editingId !== null ? "Сохранить изменения" : "Добавить"}
        </button>
      </form>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <span>{note.text}</span>

            <button type="button" onClick={() => handleEdit(note)}>
              Изменить
            </button>

            <button type="button" onClick={() => handleDelete(note.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;