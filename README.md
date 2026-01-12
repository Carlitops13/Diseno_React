# Firebase React - ASOESFOT

Proyecto web para la Asociación de Estudiantes de ESFOT, desarrollado con React y Vite.

## 🏗️ Estructura del Proyecto

```
firebase-react/
├── public/                 # Archivos estáticos
├── src/
│   ├── assets/            # Recursos del proyecto
│   │   ├── images/        # Imágenes
│   │   └── styles/        # Estilos globales
│   │       └── global.css
│   ├── components/        # Componentes reutilizables
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/             # Páginas de la aplicación
│   │   ├── Landing.jsx
│   │   ├── Landing.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Services.jsx
│   │   ├── Services.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── Register.jsx
│   │   ├── Register.css
│   │   ├── Dashboard.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx            # Componente principal
│   ├── App.css
│   ├── main.jsx           # Punto de entrada
│   └── index.css
├── package.json
└── vite.config.js
```

## Pasos Completados

### ✅ Paso 1: Configuración del Proyecto React
- Proyecto creado con Vite
- Framework: React
- Variant: JavaScript
- Dependencias instaladas

### ✅ Paso 2: Estructura de Páginas
Todas las páginas creadas en `src/pages/`:
- Landing.jsx (con Header, Main, Careers, Events, Footer)
- About.jsx (Directiva)
- Contact.jsx (Contactos)
- Services.jsx (Characters component)
- Login.jsx (Inicio de sesión - simulado)
- Register.jsx (Registro - simulado)
- Dashboard.jsx (Panel admin)
- NotFound.jsx (Error 404)

### ✅ Paso 3: Enrutamiento (Routing)
Configurado en App.jsx con react-router-dom:
- `/` - Landing
- `/about` - About
- `/contact` - Contact
- `/service` - Services
- `/login` - Login
- `/register` - Register
- `/dashboard` - Dashboard
- `*` - NotFound (ruta por defecto)

### ✅ Paso 4: Animaciones (AOS)
- AOS instalado y configurado
- Inicializado en App.jsx con useEffect
- Configuración: duration 1000ms, once: false
- Atributos data-aos aplicados en todas las páginas

### ✅ Paso 5: Estilos Profesionales
- Diseño moderno con gradientes negro y rojo (colores ESFOT)
- Componentes reutilizables (Header, Footer)
- Responsive design para mobile y desktop
- Animaciones y transiciones suaves

### ✅ Paso 6: Arquitectura Organizada
- Componentes reutilizables en `/components`
- Estilos globales en `/assets/styles`
- Separación clara de responsabilidades

## 🎨 Características

- ✅ **Diseño Moderno**: Interfaz profesional con gradientes negro y rojo
- ✅ **Componentes Reutilizables**: Header y Footer compartidos
- ✅ **Animaciones AOS**: Efectos de scroll suaves
- ✅ **Responsive Design**: Adaptado para todos los dispositivos
- ✅ **Arquitectura Organizada**: Estructura clara y mantenible

## 📦 Tecnologías

- **React 19.2.0** - Biblioteca principal
- **Vite 7.2.5** - Build tool y dev server
- **React Router DOM** - Enrutamiento
- **AOS (Animate On Scroll)** - Animaciones

## 🎨 Paleta de Colores ESFOT

```css
/* Negro */
#000000 - Negro principal
#1a1a1a - Negro secundario

/* Rojo */
#dc2626 - Rojo principal
#b91c1c - Rojo oscuro
```

## Cómo Usar

### Ejecutar el proyecto
```bash
npm run dev
```

El proyecto estará disponible en `http://localhost:5173/`

## Dependencias Instaladas

- react
- react-dom
- react-router-dom (para enrutamiento)
- aos (para animaciones)

## Características

- **Enrutamiento**: Navegación entre múltiples páginas
- **Animaciones**: Efectos visuales con AOS
- **Formularios**: Login y Register con validación básica
- **Responsive**: Diseño adaptable (agregar estilos CSS según necesidad)

¡El proyecto frontend está listo para usar!

