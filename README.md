# 🏗️ Tutorial de Desarrollo en Hive Blockchain

¡Bienvenido/a a este tutorial de desarrollo en Hive Blockchain! Este proyecto está diseñado para ayudarte a dar tus primeros pasos en el desarrollo de aplicaciones descentralizadas (dApps) en la blockchain de Hive.

## 📋 Contenido

1. [¿Qué es Hive?](#-qué-es-hive)
2. [Requisitos Previos](#-requisitos-previos)
3. [Estructura del Proyecto](#-estructura-del-proyecto)
4. [Archivos Principales](#-archivos-principales)
5. [Comandos Básicos](#-comandos-básicos)
6. [Primeros Pasos](#-primeros-pasos)
7. [Recursos de Aprendizaje](#-recursos-de-aprendizaje)

## 🌐 ¿Qué es Hive?

Hive es una blockchain de código abierto y una red social descentralizada que permite a los desarrolladores crear aplicaciones escalables y rápidas. Es conocida por su comunidad activa y su enfoque en la libertad de expresión y la propiedad de datos.

## 🛠️ Requisitos Previos

Antes de comenzar, necesitarás tener instalado:

- [Node.js](https://nodejs.org/) (versión 14 o superior)
- [npm](https://www.npmjs.com/) (viene con Node.js)
- Un editor de código como [VS Code](https://code.visualstudio.com/)

## 📁 Estructura del Proyecto

```
mi-proyecto-hive/
├── node_modules/    # Dependencias del proyecto
├── .env             # Variables de entorno (crear manualmente)
├── package.json     # Configuración del proyecto y dependencias
├── package-lock.json# Versiones exactas de dependencias
└── *.js             # Archivos de ejemplo para interactuar con Hive
```

## 📄 Archivos Principales

- `broadcast-post.js`: Ejemplo de cómo publicar contenido en Hive
- `broadcast-vote.js`: Ejemplo de cómo votar publicaciones
- `broadcast-customjson.js`: Ejemplo de transacción personalizada
- `broadcast-attendance.js`: Ejemplo de asistencia en la blockchain
- `.env`: Archivo para guardar claves privadas (¡nunca lo subas a GitHub!)

## 💻 Comandos Básicos

Instalar dependencias:
```bash
npm install
```

Ejecutar un script de ejemplo:
```bash
node broadcast-post.js
```

## 🚀 Primeros Pasos

1. Clona este repositorio
2. Instala las dependencias con `npm install`
3. Crea un archivo `.env` con tus credenciales:
   ```
   USERNAME=tu_usuario
   POSTING_KEY=tu_clave_privada_posting
   ACTIVE_KEY=tu_clave_privada_active
   ```
4. Explora los archivos de ejemplo
5. Modifica los ejemplos para crear tu propia aplicación

## 📚 Recursos de Aprendizaje

- [Documentación de Hive](https://developers.hive.io/)
- [Tutoriales de Hive](https://hive.blog/trending/spanish)
- [Comunidad de Desarrolladores](https://peakd.com/created/hive-169321)

## ⚠️ Importante

Nunca compartas tus claves privadas. El archivo `.env` debe estar en tu `.gitignore`.

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Siéntete libre de hacer un fork y enviar un pull request.

## 📜 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

¡Feliz desarrollo en Hive! 🚀
