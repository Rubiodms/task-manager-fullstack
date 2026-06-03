import { useState } from "react";
import { FirebaseError } from "firebase/app";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();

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
    <div>
      <h1>Iniciar Sesión</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Ingresando..."
            : "Ingresar"}
        </button>
      </form>

      {error && <p>{error}</p>}
    </div>
  );
}