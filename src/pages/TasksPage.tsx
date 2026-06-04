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

        <button 
          onClick={() => sendEmailSummary(currentUser?.email || '', tasks)} 
          disabled={isSending || tasks.length === 0}
          style={{ backgroundColor: isSending ? '#ccc' : '#4A90E2', color: 'white', padding: '10px', borderRadius: '5px', cursor: 'pointer', marginLeft: '10px' }}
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