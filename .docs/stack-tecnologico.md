# Manifesto y Stack Tecnológico del Proyecto Rumo Certo

**Versión:** 1.0
**Data:** 2025-11-15
**Status:** Definido

## 1. Manifiesto del Ecosistema Digital

Este manifiesto establece los principios que guiarán el diseño, desarrollo y mantenimiento de la presencia digital del proyecto "Rumo Certo". No es solo un sitio web; es una herramienta de empoderamiento, un puente hacia la oportunidad y un testamento de transparencia.

1.  **Humanidad en el Centro (Humanity First):** Cada línea de código y cada elemento de diseño debe servir a las personas. Priorizaremos la accesibilidad, la facilidad de uso y un lenguaje claro y empático. La plataforma debe ser acogedora tanto para quienes buscan ayuda como para quienes desean ofrecerla.

2.  **Diseño para la Dignidad (Design for Dignity):** Rechazamos el diseño que victimiza. Nuestra estética será profesional, esperanzadora y respetuosa. A través de imágenes, colores y tipografía, contaremos historias de resiliencia y potencial, no de carencia. La interfaz debe transmitir confianza y seriedad.

3.  **Transparencia Radical (Radical Transparency):** La confianza se construye con honestidad. Las secciones de "Rendición de Cuentas" y "Proyecciones" no serán meros adornos. Utilizaremos datos claros y visualizaciones para mostrar el impacto real de las donaciones y el esfuerzo del equipo. La tecnología debe hacer visible el progreso.

4.  **Inspirar la Acción, no la Lástima (Inspiring Action, not Pity):** Nuestro objetivo es movilizar a la comunidad. El storytelling se centrará en el éxito y la transformación. Los llamados a la acción (CTAs) serán claros, directos y ofrecerán múltiples formas de involucrarse: donar, ser voluntario, ofrecer empleo o simplemente difundir el mensaje.

5.  **Tecnología como Puente, no como Barrera (Technology as a Bridge, not a Barrier):** La plataforma será optimizada para un rendimiento máximo en cualquier dispositivo, incluyendo aquellos con conexiones a internet lentas. La internacionalización (i18n) garantizará que el idioma no sea un obstáculo para migrantes y colaboradores internacionales.

## 2. Stack Tecnológico

El siguiente stack ha sido seleccionado para cumplir con los principios de nuestro manifiesto, garantizando una base moderna, escalable, performante y con una excelente experiencia de desarrollo.

---

### **Frontend & Framework**

| Tecnología | Rol | Justificación |
| :--- | :--- | :--- |
| **Next.js 14+** | Framework Principal | **Rendimiento y SEO:** El renderizado del lado del servidor (SSR) y la generación de sitios estáticos (SSG) son cruciales para un rápido tiempo de carga y una óptima indexación en motores de búsqueda. El **App Router** simplifica el enrutamiento y la gestión de layouts complejos. |
| **React 19** | Biblioteca de UI | El estándar de la industria para construir interfaces de usuario interactivas y componentizadas. Su ecosistema maduro nos da acceso a un sinfín de herramientas y librerías. |
| **TypeScript** | Lenguaje | **Robustez y Escalabilidad:** Aporta un sistema de tipos estático que previene errores comunes, mejora la autocompletación y hace que el código base sea más fácil de mantener y escalar a futuro. |

---

### **Estilizado e Iconografía**

| Tecnología | Rol | Justificación |
| :--- | :--- | :--- |
| **Tailwind CSS 4.0** | Framework de CSS | **Desarrollo Rápido y Consistente:** Permite construir interfaces complejas directamente en el HTML con clases de utilidad, garantizando la consistencia visual y un diseño totalmente personalizable. La versión 4 promete un motor aún más rápido y una configuración mínima. |
| **Lucide React** | Biblioteca de Iconos | **Iconografía de UI:** Ofrece un conjunto de iconos minimalistas, consistentes y altamente personalizables en formato SVG. Perfectos para botones, alertas y elementos de la interfaz. |
| **React-Icons** | Biblioteca de Iconos | **Iconografía Social y de Marcas:** Proporciona acceso a miles de iconos populares (Font Awesome, Material Design, etc.), ideal para los enlaces a redes sociales en el footer. |
| **React Flag Kit** | Iconos de Banderas | **Language Switcher:** Una librería especializada y ligera para mostrar las banderas en el selector de idiomas de forma optimizada. |

---

### **Backend, Base de Datos y API (si es necesario)**

Esta arquitectura está diseñada para ser modular. Se implementará a medida que las funcionalidades lo requieran (ej. Blog, Newsletter, Galería Dinámica).

| Tecnología | Rol | Justificación |
| :--- | :--- | :--- |
| **Supabase** | Backend-as-a-Service (BaaS) | **Base de Datos y Autenticación:** Provee una base de datos **PostgreSQL** remota, gestionada y escalable. Su SDK facilita la gestión de usuarios, almacenamiento de archivos (para la galería) y funciones serverless. Es la base de nuestra capa de datos. |
| **Prisma** | ORM (Object-Relational Mapper) | **Acceso a Datos Type-Safe:** Actúa como una capa de abstracción sobre la base de datos de Supabase. Permite interactuar con la base de datos usando TypeScript de forma segura y eficiente, previniendo inyecciones SQL y simplificando las consultas complejas. |
| **GraphQL (Apollo Server)** | Capa de API | **API Flexible y Eficiente:** Se implementará si las necesidades de datos se vuelven complejas. Permite a los clientes (el frontend) solicitar exactamente los datos que necesitan, reduciendo el sobre-fetching y mejorando el rendimiento. Ideal para alimentar un blog, noticias y la sección del equipo de forma dinámica. |

---

### **Internacionalización y Herramientas Adicionales**

| Tecnología | Rol | Justificación |
| :--- | :--- | :--- |
| **next-intl** | Librería de i18n | **Internacionalización:** Se integra perfectamente con el App Router de Next.js para gestionar traducciones, formatos de fecha y números en múltiples idiomas, cumpliendo un requisito clave del manifiesto. |
| **next-themes** | Gestión de Temas | **Tema Claro/Oscuro:** Una solución simple y eficaz para implementar el cambio de tema, mejorando la accesibilidad y la preferencia del usuario. |
| **Vercel** | Plataforma de Deployment | **Hosting y CI/CD:** La plataforma creada por los desarrolladores de Next.js. Ofrece una integración perfecta, despliegues automáticos con cada push a Git, optimizaciones de rendimiento y escalabilidad global. |

---

Este stack tecnológico no es solo una elección técnica; es la herramienta que nos permitirá construir el manifiesto, creando una plataforma digital digna del propósito del **Projeto Rumo Certo**.

---

