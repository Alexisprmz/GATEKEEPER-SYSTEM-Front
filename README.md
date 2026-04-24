# Access Portal Client

Interfaz de usuario disruptiva con estética **Cyberpunk / Neo-Brutalista**. Permite a los alumnos solicitar su gafete digital mediante su correo institucional y folio de pago.

## Tecnologías
* **Framework:** React 18 (Vite)
* **Estilos:** CSS3 (Custom Properties + Neo-Brutalismo)
* **Polling:** Integración asíncrona con el Backend para actualizaciones en tiempo real.

## Características
* **Validación Estricta:** Bloqueo de correos que no pertenecen al dominio `@itses.edu.mx`.
* **Real-time Polling:** Escucha cambios en la base de datos cada 5 segundos tras enviar la solicitud.
* **Gafete Dinámico:** Generación automática de códigos QR mediante API externa.
* **UI Adaptativa:** Estados visuales diferenciados para: *Inicial, Procesando, Aceptado* y *Rechazado*.

## Configuración

1.  **Instalar dependencias:**
    ```bash
    npm install
    ```

2.  **Variables de Entorno:**
    Crea un archivo `.env.local`:
    ```env
    VITE_API_URL=http://localhost:4000/api
    ```

3.  **Ejecutar Proyecto:**
    ```bash
    npm run dev
    ```

##  Notas de Uso
Si el estatus devuelto por el servidor es `Rechazado`, la interfaz bloqueará el acceso y mostrará un mensaje de error crítico, permitiendo al usuario reintentar tras limpiar el formulario.
