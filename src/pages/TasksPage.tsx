import { useAuth } from "../hooks/useAuth";
import { useTasks } from "../hooks/useTasks";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

import { useEmail } from "../hooks/useEmail";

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

  const { sendEmailSummary, isSending } = useEmail();

  return (
    <div className="tasks-page">
      <header className="tasks-header">
        <h1 className="tasks-title">
          Mis tareas
        </h1>

        <p className="user-email">
          {currentUser?.email}
        </p>

        <button
          className="logout-button"
          onClick={logout}
        >
          Cerrar sesión     
        </button>

        <button 
          className="email-button"
          onClick={() => sendEmailSummary(currentUser?.email || '', tasks)} 
          disabled={isSending || tasks.length === 0}
        >
          {isSending ? 'Enviando reporte...' : '📧 Enviar resumen por correo'}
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