import { useContext } from "react";
import { AuthContext } from "../features/auth/AuthContext";

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth debe ser usado dentro de un AuthProvider"
    );
  }

  return context;
}