import { useAuth } from "./hooks/useAuth";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  const {
    currentUser,
    logout,
    loading,
  } = useAuth();

  if (loading) {
    return <h1>Cargando sesión...</h1>;
  }

  if (currentUser) {
    return (
      <div>
        <h1>Usuario autenticado</h1>

        <p>
          Email: {currentUser.email}
        </p>

        <button onClick={logout}>
          Cerrar sesión
        </button>
      </div>
    );
  }

  return (
    <>
      <RegisterPage />
      <hr />
      <LoginPage />
    </>
  );
}

export default App;