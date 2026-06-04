import { useState } from "react";

interface TaskFormProps {
  addTask: (
    title: string,
    description: string
  ) => Promise<void>;
}

export default function TaskForm({
  addTask,
}: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const handleSubmit = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    if (!title.trim()) return;

    await addTask(
      title,
      description
    );

    setTitle("");
    setDescription("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        className="task-input"
        type="text"
        placeholder="Descripción de la tarea"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <button className="add-task-button" type="submit">
        Agregar tarea
      </button>
    </form>
  );
}