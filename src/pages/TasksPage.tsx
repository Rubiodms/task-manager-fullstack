import { useAuth } from "../hooks/useAuth";
import { useTasks } from "../hooks/useTasks";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function TasksPage() {
  const { currentUser, logout } =
    useAuth();

  const {
    tasks,
    loading,
    addTask,
    toggleTaskStatus,
    deleteTask,
  } = useTasks();

  return (
    <div>
      <header>
        <h1>
          Mis tareas
        </h1>

        <p>
          {currentUser?.email}
        </p>

        <button
          onClick={logout}
        >
          Cerrar sesión
        </button>
      </header>

      <TaskForm
        addTask={addTask}
      />

      <TaskList
        tasks={tasks}
        loading={loading}
        toggleTaskStatus={
          toggleTaskStatus
        }
        deleteTask={deleteTask}
      />
    </div>
  );
}