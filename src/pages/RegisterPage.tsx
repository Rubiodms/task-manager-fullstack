import { useState } from "react";
import { FirebaseError } from "firebase/app";
import { useAuth } from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const { register } = useAuth();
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
      case "auth/email-already-in-use":
        return "Este correo ya está registrado.";

      case "auth/weak-password":
        return "La contraseña debe tener al menos 6 caracteres.";

      case "auth/invalid-email":
        return "Correo electrónico inválido.";

      default:
        return "Ocurrió un error al registrarse.";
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

      await register(email, password);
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
    <div>
      <h1>Registro</h1>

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
            ? "Registrando..."
            : "Registrarse"}
        </button>
      </form>

      {error && <p>{error}</p>}

        <p>
            ¿Ya tienes cuenta?{" "}
            <Link to="/login">
                Inicia sesión
            </Link>
        </p>

    </div>
  );
}