import type { Task } from "../types/task.types";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  loading: boolean;

  toggleTaskStatus: (
    taskId: string,
    currentStatus: boolean
  ) => Promise<void>;

  deleteTask: (
    taskId: string
  ) => Promise<void>;
}

export default function TaskList({
  tasks,
  loading,
  toggleTaskStatus,
  deleteTask,
}: TaskListProps) {
  if (loading) {
    return (
      <p>
        Cargando tus tareas...
      </p>
    );
  }

  if (tasks.length === 0) {
    return (
      <p>
        No tienes tareas.
      </p>
    );
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTaskStatus={
            toggleTaskStatus
          }
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}