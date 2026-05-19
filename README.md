# Rick and Morty Web App - Frontend SPA

Single Page Application (SPA) responsiva y moderna construida en **React** con **Vite** y **Tailwind CSS**. La aplicación consume la API pública de Rick and Morty, permitiendo listar, buscar, filtrar por especie, ver el detalle de los personajes y navegar dinámicamente mediante rutas virtuales.

---

## Enlace del Proyecto en Producción

Acede a la aplicación web desplegada en vivo a través del siguiente enlace:
👉 **[https://rickandmortyweb.duckdns.org/](https://rickandmortyweb.duckdns.org/)**

---

## Stack Tecnológico y Dependencias

- **Framework Core:** React JS (v18+)
- **Herramienta de Construcción:** React
- **Enrutamiento Dinámico:** React Router Dom (v6)
- **Estilos:** Tailwind CSS & PostCSS (Diseño Responsivo)
- **Consumo de API:** Fetch API nativo con manejo asíncrono (`async/await`)

---

## Arquitectura y Estructura del Proyecto

Basado en buenas prácticas de componentización, la carpeta `./src` está organizada de la siguiente manera:

```text
src/
├── assets/                  # Recursos estáticos (Logos e íconos)
├── Componentes/             # Componentes de interfaz reutilizables
│   ├── CharacterCard/
│   │   └── CharacterCard.jsx# Tarjeta individual con la data obligatoria del personaje
│   └── NavBar/
│       ├── FilterSelect.jsx # Componente selector de filtro por especie
│       ├── NavBar.jsx       # Barra de navegación global responsiva (donde esta los filtros de busqueda)
│       └── SearchInput.jsx  # Input dinámico para búsquedas por nombre
├── pages/                   # Vistas principales vinculadas al Router
│   ├── CharacterDetail.jsx  # Vista detallada de un personaje individual
│   └── Home.jsx             # Grid principal con buscador, filtros y paginación
├── App.jsx                  # Orquestador de estados globales y definición de rutas
├── index.css                # Directivas globales de Tailwind CSS
└── main.jsx                 # Punto de entrada de la aplicación
```

---

## Funcionalidades Implementadas (Cumplimiento de Requerimientos)

### Requerimientos Funcionales y No Funcionales Obligatorios:

- **RF01 - Visualización de personajes:** Tarjetas dinámicas que muestran de forma obligatoria: _Imagen, Nombre, Especie, Estado y Género_.
- **RF02 - Navegación (React Router):** Enrutamiento fluido que permite cambiar de vistas sin recargar la página.
- **RF03 - Filtrado por Especie:** Selector integrado en el Navbar compatible con las especies solicitadas (_Human, Alien, Mythological Creature, etc._).
- **RF04 - Consumo de API REST:** Peticiones asíncronas estructuradas a los endpoints oficiales controlando estados de carga (`loading`) y casos donde no hay resultados.
- **RF05 & RNF03 - Diseño Responsivo y Buenas Prácticas:** Maquetación adaptativa mediante Grid de Tailwind CSS optimizada para Móviles, Tablets y Escritorio. Código modular, limpio y semántico.

### Requerimientos Opcionales e Infraestructura (Puntos Extra):

- **Paginación Interactiva:** Controladores de avance/retroceso y salto numérico directo por input con validación de límites de páginas máximas.
- **Buscador por Nombre:** Filtro predictivo por texto que actualiza el estado del Grid en tiempo real de forma combinada con la especie.
- **Detalle Individual:** Vista extendida (`/character/:id`) para profundizar en la información del personaje seleccionado.

---

## ☁️ Arquitectura de Despliegue en Producción (DevOps)

Para la puesta en producción no se utilizaron plataformas automatizadas tradicionales; en su lugar, se configuró una arquitectura robusta de nivel empresarial en la nube:

1. **Servidor Virtual (VPS):** Instancia corriendo en **AWS EC2** (Amazon Web Services).
2. **Contenedores (Docker):** Aislamiento completo de la aplicación para garantizar portabilidad y consistencia en el entorno de ejecución.
3. **Servidor Web Interno:** Servidor **Apache** sirviendo los archivos estáticos optimizados del build de producción.
4. **Proxy Inverso:** Servidor **Nginx** actuando como frontera para recibir el tráfico web, optimizar la carga y redirigir las peticiones hacia el contenedor de la app.
5. **Seguridad SSL:** Certificado criptográfico válido provisto por **Let's Encrypt** automatizado en el proxy.
6. **Sistema de Nombres de Dominio (DNS):** Enlace dinámico configurado por medio de `duckdns.org`.

---

## Instalación Local y Desarrollo

Si deseas ejecutar este proyecto de forma local, sigue estos pasos:

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/Chaguala7/rick-and-morty-PFinal.git
   cd EntregableFinal
   ```

2. **Instalar dependencias:**

   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo local:**

   ```bash
   npm run dev
   ```

4. **Acceder a la aplicación:**
   Abre tu navegador en la dirección indicada por la consola (usualmente `http://localhost:5173`).
