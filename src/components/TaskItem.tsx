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
    <div
        className={`task-card ${
         task.completed
            ? "task-completed"
            : "task-pending"
        }`}
    >
      <h3 className="task-title">
        {task.completed
          ? "✅ "
          : "⬜ "}
        {task.title}
      </h3>

      <p className="task-description">{task.description}</p>

        <div className="task-actions">
            <button
                className="complete-button"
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
                className="delete-button"
                onClick={() =>
                deleteTask(task.id)
                }
            >
                Eliminar
            </button>
        </div>    
    </div>
  );
}