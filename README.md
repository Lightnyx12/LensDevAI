<div align="center">

# 🔍 LensDevAI

**Análisis inteligente de repositorios de GitHub con IA integrada.**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=black)](https://tailwindcss.com/)
[![OpenRouter](https://img.shields.io/badge/OpenRouter-IA-000000?style=for-the-badge&logo=openai&logoColor=white)](https://openrouter.ai/)

[▶️ Empezar](#-instalación-rápida) · [🛠️ Uso](#-cómo-usarlo) · [📁 Estructura](#-arquitectura-del-proyecto)

</div>

---

## ✨ Características

| Funcionalidad | Descripción |
| :--- | :--- |
| 🧠 **Análisis por URL** | Ingresa la URL de un repo y extrae sus metadatos al instante. |
| 🌳 **Árbol visual** | Explora la estructura de carpetas y archivos de forma interactiva. |
| 📊 **Detección de Stack** | Identifica automáticamente los lenguajes y tecnologías utilizadas. |
| 💬 **Chat contextual** | Un asistente de IA que responde preguntas basándose en el código del repositorio. |
| 🎨 **UI Moderna** | Interfaz limpia, rápida y responsiva construida con Tailwind CSS. |

---

## ⚙️ Cómo funciona

El flujo de datos de la aplicación sigue una arquitectura clara y escalable:

1. **`app/page.tsx`** 🖥️ → Controla el estado de la UI, la lógica de análisis y el renderizado.
2. **`app/api/analyze/route.ts`** 🔍 → Recibe la URL y orquesta la extracción de datos.
3. **`lib/github.ts`** 🐙 → Utiliza `octokit` para obtener metadata, lenguajes, el árbol de archivos y el README.
4. **`app/api/chat/route.ts`** 🤖 → Envía el contexto del repositorio junto con tu consulta a **OpenRouter**.

---

## 🚀 Instalación rápida

### 📋 Requisitos previos
* ⚙️ Node.js 20+
* 📦 npm
* 🔑 Clave de API de [OpenRouter](https://openrouter.ai/)

### ⬇️ Pasos

1. **Clona e instala dependencias:**
   ```bash
   git clone <tu-url-del-repo>
   cd lensdevai
   npm install
