# 🐉 Dragon Ball Explorer

Aplicación React desarrollada con Vite para explorar personajes del universo Dragon Ball consumiendo la API pública de [Dragon Ball API](https://www.dragonball-api.com/api).

## 📋 Descripción

Dragon Ball Explorer es una aplicación web que permite visualizar y explorar información sobre personajes del universo Dragon Ball. La aplicación cuenta con dos rutas principales:

- **Home (`/`)**: Muestra un hero con el nombre del proyecto, una breve descripción y un listado de personajes destacados.
- **Entidades (`/entities`)**: Muestra un listado completo de todas las entidades con información detallada incluyendo nombre, ID, Ki, raza, género y descripción.

## 🛠️ Tecnologías Usadas

- **React 19.1.1**: Librería para construir interfaces de usuario
- **Vite 7.1.7**: Herramienta de construcción y desarrollo
- **React Router DOM 7.9.5**: Enrutamiento para aplicaciones React
- **TailwindCSS 4.1.16**: Framework de CSS utility-first para estilos
- **PostCSS & Autoprefixer**: Procesamiento de CSS

## 🚀 Pasos para Ejecutar el Servidor

### Prerrequisitos

- Node.js (versión 18 o superior)
- npm o yarn

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/jhonnBoza/Exam3chamchi.git
cd Exam3chamchi
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en la URL que se muestra en la terminal (generalmente `http://localhost:5173`)

### Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run preview`: Previsualiza la build de producción
- `npm run lint`: Ejecuta el linter para verificar el código

## 📁 Estructura del Proyecto

```
apidbz/
├── public/              # Archivos estáticos
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── Navbar.jsx   # Barra de navegación
│   │   └── CharacterCard.jsx  # Tarjeta de personaje
│   ├── pages/           # Componentes de página
│   │   ├── Home.jsx     # Página principal
│   │   └── Entities.jsx # Página de entidades
│   ├── services/        # Servicios API
│   │   └── api.js       # Funciones para consumir la API
│   ├── App.jsx          # Componente principal con rutas
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales con Tailwind
├── index.html           # HTML principal
├── package.json         # Dependencias del proyecto
├── tailwind.config.js   # Configuración de TailwindCSS
├── postcss.config.js    # Configuración de PostCSS
└── vite.config.js       # Configuración de Vite
```

## 🌐 Deploy

El proyecto está desplegado en: **[Enlace de Deploy - Agregar aquí]**

## 🎥 Video Demostrativo

Video de demostración disponible en: **[Enlace de YouTube - Agregar aquí]**

## 📝 Funcionalidades

- ✅ Consumo de API pública de Dragon Ball
- ✅ Navegación entre rutas con React Router
- ✅ Visualización de personajes en Home
- ✅ Listado completo de entidades en tabla
- ✅ Diseño responsivo con TailwindCSS
- ✅ Manejo de estados de carga y errores
- ✅ Interfaz moderna y atractiva

## 👨‍💻 Autor

Desarrollado por Jhonn Boza

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.
