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
      <p className="tasks-message">
        Cargando tus tareas...
      </p>
    );
  }

  if (tasks.length === 0) {
    return (
      <p className="tasks-message">
        No tienes tareas.
      </p>
    );
  }

  return (
    <div className="task-list">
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
    </div>
  );
}