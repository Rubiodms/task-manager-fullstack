import type { Task } from "../types/task.types";

interface TaskItemProps {
  task: Task;

  toggleTaskStatus: (
    taskId: string,
    currentStatus: boolean
  ) => Promise<void>;

  deleteTask: (
    taskId: string
  ) => Promise<void>;
}

export default function TaskItem({
  task,
  toggleTaskStatus,
  deleteTask,
}: TaskItemProps) {
  return (
    <li>
      <h3>
        {task.completed
          ? "✅ "
          : "⬜ "}
        {task.title}
      </h3>

      <p>{task.description}</p>

      <button
        onClick={() =>
          toggleTaskStatus(
            task.id,
            task.completed
          )
        }
      >
        {task.completed
          ? "Marcar pendiente"
          : "Marcar completada"}
      </button>

      <button
        onClick={() =>
          deleteTask(task.id)
        }
      >
        Eliminar
      </button>
    </li>
  );
}