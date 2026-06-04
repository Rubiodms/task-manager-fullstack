import { VercelRequest, VercelResponse } from '@vercel/node';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';

// 1. Inicializar el cliente de AWS SES con tus variables seguras del entorno
const sesClient = new SESClient({
  region: process.env.AWS_REGION_CUSTOM || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID_CUSTOM || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY_CUSTOM || '',
  },
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 2. Seguridad: Solo permitir peticiones de tipo POST (para enviar datos de tareas)
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido. Usa POST.' });
  }

  try {
    // 3. Extraer los datos enviados desde tu frontend de React
    const { email, tasks } = req.body;

    if (!email || !tasks || !Array.isArray(tasks)) {
      return res.status(400).json({ error: 'Faltan datos requeridos (email o lista de tareas).' });
    }

    // 4. Clasificar las tareas para armar un reporte limpio
    const tareasCompletadas = tasks.filter((t: any) => t.completed);
    const tareasPendientes = tasks.filter((t: any) => !t.completed);

    // 5. Construir el diseño del correo en HTML estructurado
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
        <h2 style="color: #4A90E2; border-bottom: 2px solid #4A90E2; padding-bottom: 10px;">Resumen de tus Tareas Diarias</h2>
        <p>Hola, <strong>${email}</strong>. Aquí tienes el reporte de tu rendimiento actual:</p>
        
        <h3 style="color: #27AE60;">✅ Completadas (${tareasCompletadas.length})</h3>
        ${tareasCompletadas.length === 0 ? '<p style="color: #7f8c8d; font-style: italic;">No tienes tareas completadas aún.</p>' : '<ul>' + tareasCompletadas.map((t: any) => `<li><strong>${t.title}</strong>: ${t.description || 'Sin descripción'}</li>`).join('') + '</ul>'}
        
        <h3 style="color: #E67E22; margin-top: 20px;">⏳ Pendientes (${tareasPendientes.length})</h3>
        ${tareasPendientes.length === 0 ? '<p style="color: #27AE60; font-weight: bold;">¡Felicidades! No tienes tareas pendientes.</p>' : '<ul>' + tareasPendientes.map((t: any) => `<li><strong>${t.title}</strong>: ${t.description || 'Sin descripción'}</li>`).join('') + '</ul>'}
        
        <p style="margin-top: 30px; font-size: 12px; color: #7f8c8d; text-align: center; border-top: 1px solid #eee; padding-top: 10px;">
          Enviado automáticamente desde tu Gestor de Tareas Full-Stack.
        </p>
      </div>
    `;

    // 6. Configurar los parámetros obligatorios para AWS SES
    const sendEmailCommand = new SendEmailCommand({
      Source: 'dvdsntgrubio@gmail.com', // Remitente verificado en AWS
      Destination: {
        ToAddresses: ['dvdsntgrubio@gmail.com'], // Destinatario (el correo del empleado logueado)
      },
      Message: {
        Subject: {
          Data: `Reporte de Tareas - ${new Date().toLocaleDateString()}`,
          Charset: 'UTF-8',
        },
        Body: {
          Html: {
            Data: htmlContent,
            Charset: 'UTF-8',
          },
        },
      },
    });

    // 7. Ejecutar el comando de envío en los servidores de Amazon
    await sesClient.send(sendEmailCommand);

    // Responder al frontend que todo salió perfecto
    return res.status(200).json({ success: true, message: 'Correo enviado con éxito' });

  } catch (error: any) {
    console.error('Error en la Serverless Function de AWS SES:', error);
    return res.status(500).json({ error: 'Error interno al enviar el correo', details: error.message });
  }
}