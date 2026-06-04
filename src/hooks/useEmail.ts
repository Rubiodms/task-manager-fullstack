import { useState } from 'react';
import { Task } from '../types/task.types';

export const useEmail = () => {
  const [isSending, setIsSending] = useState(false);

  const sendEmailSummary = async (email: string, tasks: Task[]) => {
    setIsSending(true);
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, tasks }),
      });

      if (!response.ok) throw new Error('Error al enviar el correo');
      
      alert('¡Resumen enviado con éxito a tu bandeja de entrada!');
    } catch (error) {
      console.error(error);
      alert('No se pudo enviar el correo. Revisa la consola.');
    } finally {
      setIsSending(false);
    }
  };

  return { sendEmailSummary, isSending };
};