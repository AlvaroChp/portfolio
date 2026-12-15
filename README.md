# Portfolio de Álvaro Chillarón Prats

Portfolio personal de desarrollo web full stack, realizado como parte del proyecto intermodular de Desarrollo de Aplicaciones Web (DAW). El sitio reúne proyectos de gestión, juegos para navegador y generación procedural.

[Ver el portfolio en GitHub Pages](https://alvarochp.github.io/portfolio/)

## Proyectos

| Proyecto                     | Qué muestra                                                                               |
| ---------------------------- | ----------------------------------------------------------------------------------------- |
| RealBlack Tattoo             | Aplicación full stack para un estudio de tatuajes, con Angular, Spring Boot y PostgreSQL. |
| AETHERION                    | RPG para navegador con un motor de combate por turnos en Java 21 y Spring Boot.           |
| Atlas de Uralia              | Generación procedural y búsqueda de rutas en mapas dibujados con JavaScript y Canvas.     |
| Gestor de proyectos y tareas | API REST con Spring Boot para gestionar proyectos y tareas.                               |
| Retro-Haven                  | Guía responsive de consolas retro en HTML, CSS y JavaScript.                              |

## Tecnología y estructura

El portfolio utiliza HTML semántico, CSS y JavaScript nativo. No requiere dependencias para ejecutarse ni un paso de compilación.

- `index.html` contiene la página principal en castellano y sus traducciones.
- `css/styles.css` define el diseño y los ajustes responsive.
- `language.js` cambia el idioma y recuerda la preferencia en el navegador.
- `assets/` contiene la ciudad en pixel art, los iconos, las capturas y la imagen para compartir.
- `favicon/` contiene los iconos del sitio.
- `docs/` conserva la documentación del flujo de trabajo y la página del mando retro.
- `.github/workflows/` contiene la integración continua y el despliegue.

Las tarjetas destacadas combinan texto y captura en pantallas amplias y se apilan en pantallas estrechas. La página incluye foco visible, textos alternativos, controles nativos para los detalles técnicos y animaciones que respetan la preferencia de movimiento reducido. La versión en castellano funciona con JavaScript deshabilitado.

## Ejecutar en local

Desde la raíz del repositorio, ejecuta `python -m http.server 8000` y abre [el sitio local](http://localhost:8000/). También puedes abrir `index.html` directamente para consultar el contenido.

## Integración continua y despliegue

El workflow `.github/workflows/ci.yml` se ejecuta en los pull requests y en los pushes a `main`.

- **html-validate 9** valida los archivos HTML según `.htmlvalidate.json`.
- **Prettier 3** comprueba el formato de los archivos HTML, CSS, JSON y Markdown.
- **Lychee** comprueba los enlaces de los documentos HTML.
- **Lighthouse CI** audita el sitio con los umbrales de `lighthouserc.json`. Accesibilidad, buenas prácticas y SEO requieren 95 puntos. Rendimiento genera un aviso por debajo de 85.

El workflow `.github/workflows/static.yml` publica el repositorio en GitHub Pages al recibir un push en `main` y admite ejecución manual.
