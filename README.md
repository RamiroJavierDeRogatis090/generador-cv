# CV Studio — Generador de Currículum Interactivo

Aplicación web desarrollada con **React, Vite y Tailwind CSS** para crear, personalizar y exportar currículums en formato A4 con vista previa en tiempo real.

## Demo en vivo
🔗 **[Probar CV Studio online](https://generador-cv-xi.vercel.app)**

## Características principales
- **Vista previa A4 en tiempo real:** Edición dividida en dos paneles (formulario interactivo a la izquierda y hoja A4 a la derecha), con pestañas responsivas para dispositivos móviles.
- **Plantillas intercambiables:** Modo **Moderna** (con encabezados y etiquetas en color de acento) y modo **Clásica ATS** (optimizada para sistemas de seguimiento de candidatos).
- **Personalización visual:** Selector de paleta de colores ejecutivos aplicados dinámicamente.
- **Persistencia automática:** Guardado local en `localStorage` para conservar los datos al recargar el navegador, además de botones para cargar un perfil de ejemplo o limpiar el formulario.
- **Exportación limpia a PDF:** Renderizado aislado de la hoja A4 al imprimir (`window.print()`), generando un PDF listo para enviar sin elementos de la interfaz.

## Stack tecnológico
- **React** (`useState`, `useEffect`)
- **Vite**
- **Tailwind CSS**
- **Lucide React**

## Instalación y ejecución local

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/RamiroJavierDeRogatis090/generador-cv.git](https://github.com/RamiroJavierDeRogatis090/generador-cv.git)
   cd generador-cv
