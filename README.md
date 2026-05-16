# 🚀 StateFlow v1.2 - Visualizador de Estado en React

**StateFlow** es una herramienta pedagógica diseñada para visualizar cómo fluye la información en una arquitectura de React utilizando **Context API**. El proyecto demuestra el manejo de estados globales, la optimización de renderizado y el uso de micro-interacciones premium para mejorar la experiencia de usuario (UX).

---

## 🛠️ Stack Tecnológico Modernizado

*   **React 19**: Aprovechando las últimas mejoras de rendimiento y estabilidad.
*   **Vite 7**: Herramienta de construcción ultra rápida de última generación.
*   **pnpm 11**: Gestión de paquetes eficiente y segura.
*   **Context API**: Gestión de estado global nativa.
*   **Diseño Premium (Midnight Slate & Emerald)**: Interfaz sofisticada con **Bento Grid**, Glassmorphism y animaciones fluidas (Outfit & Inter fonts).
*   **Seguridad Reforzada**: Implementación de **Content Security Policy (CSP)** para prevenir ataques XSS.

---

## 🎯 Objetivos Técnicos Logrados

### 1. Gestión de Estado con Context API
Implementé una arquitectura de **Provider/Consumer** para evitar el *Prop Drilling*. Esto permite que el componente `Receptor` acceda a los datos directamente desde el "cerebro" de la app, sin pasar por componentes intermedios.

### 2. Optimización de Renderizado
El proyecto incluye un componente "Puente" (`Canal`) que demuestra la eficiencia de React:
*   Al escribir en el `Emisor`, el `Canal` **no se re-renderiza** (comprobado vía logs), optimizando el rendimiento.

### 3. Inmutabilidad y Historial
Manejo de arrays inmutables para registrar los últimos 5 mensajes enviados, garantizando que React detecte los cambios de forma predecible.

---

## 🚀 Instalación y Uso

1.  **Clona el repositorio**:
    ```bash
    git clone https://github.com/tu-usuario/state-flow.git
    ```
2.  **Instala las dependencias con pnpm**:
    ```bash
    pnpm install
    ```
3.  **Inicia el servidor de desarrollo**:
    ```bash
    pnpm dev
    ```

---

## 🛡️ Auditoría y Seguridad
*   **CSP (Content Security Policy)**: Se ha integrado una política de seguridad estricta en el `index.html` para mitigar riesgos de inyección de código.
*   **Dependencias**: Limpias de vulnerabilidades según auditoría de `pnpm audit`.
*   **Escapado de Datos**: Uso de renderizado nativo de React para asegurar que todo input de usuario sea tratado como texto plano, previniendo XSS.

---

## 🧠 Desafíos Superados
Durante la última actualización, migramos el sistema de `npm` a `pnpm` v11, gestionando los permisos de construcción de dependencias críticas como `esbuild`. También rediseñamos la interfaz para cumplir con estándares estéticos de nivel e-commerce, manteniendo la integridad de la lógica original de React.