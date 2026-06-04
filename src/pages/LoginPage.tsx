import { useState } from "react";
import { FirebaseError } from "firebase/app";
import { useAuth } from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const getFirebaseMessage = (
    errorCode: string
  ) => {
    switch (errorCode) {
      case "auth/invalid-credential":
        return "Correo o contraseña incorrectos.";

      case "auth/user-not-found":
        return "Usuario no encontrado.";

      case "auth/wrong-password":
        return "Contraseña incorrecta.";

      case "auth/invalid-email":
        return "Correo electrónico inválido.";

      default:
        return "Error al iniciar sesión.";
    }
  };

  const handleSubmit = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
      setError(
        "Todos los campos son obligatorios."
      );
      return;
    }

    try {
      setLoading(true);

      await login(email, password);
      navigate("/tasks");
    } catch (error) {
      if (error instanceof FirebaseError) {
        setError(
          getFirebaseMessage(error.code)
        );
      } else {
        setError(
          "Error inesperado."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
        <div className="auth-card">
            <h1 className="auth-title">Iniciar Sesión</h1>

            <form  className="auth-form" onSubmit={handleSubmit}>
                <input
                className="auth-input"
                type="email"
                placeholder="Correo"
                value={email}
                onChange={(e) =>
                    setEmail(e.target.value)
                }
                />

                <input
                className="auth-input"
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
                />

                <button
                className="auth-button"
                type="submit"
                disabled={loading}
                >
                {loading
                    ? "Ingresando..."
                    : "Ingresar"}
                </button>
            </form>

            {error && <p  className="auth-error">{error}</p>}

                <p className="auth-link">
                    No tienes cuenta?{" "}
                    <Link to="/register">
                    Regístrate
                    </Link>
                </p>        
        </div>
    </div>
  );
}