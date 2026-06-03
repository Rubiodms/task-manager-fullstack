import { useAuth } from "../hooks/useAuth";

export default function TasksPage() {
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div>
      <h1>Zona protegida</h1>

      <p>
        Bienvenido:
        {" "}
        {currentUser?.email}
      </p>

      <button onClick={handleLogout}>
        Cerrar sesión
      </button>
    </div>
  );
}