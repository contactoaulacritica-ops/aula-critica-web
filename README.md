# Aula Crítica — Sitio Web & Esquema de Plataforma Docente

Proyecto web profesional y prototipo interactivo de plataforma de clases/estudio para **Aula Crítica** (asesorías técnico-pedagógicas por videollamada, Portafolio Docente, planificaciones y perfeccionamiento online para docentes de todo Chile).

## Estructura del Proyecto (`04_Aula_Critica`)

```text
04_Aula_Critica/
├── 01_Web/                         # Sitio web + Prototipo Campus listo para desplegar
│   ├── index.html                  # Landing principal + Campus interactivo + Modales de reserva y reseñas
│   ├── css/
│   │   └── styles.css              # Sistema visual editorial con paleta oficial Aula Crítica
│   ├── js/
│   │   └── app.js                  # Filtro de planes, reserva inmediata, demo Campus (Docente/Admin) y muro de reseñas
│   └── assets/
│       └── images/                 # Logo recortado transparente, isotipo, favicon y fotografías editoriales
└── 02_Branding/                    # Respaldo de activos originales y guía de identidad
    ├── BRANDING.md
    ├── logo_original_aula_critica.png
    └── paleta_colores_aula_critica.png
```

## Paleta Oficial Aplicada
- **Rojo Coral:** `#D2615D`
- **Amarillo Dorado:** `#E8B25C`
- **Verde Hoja:** `#507D66`
- **Azul Carbón:** `#222931`
- **Negro:** `#020203`
- **Blanco:** `#FEFEFE`

## Despliegue Rápido (Cloudflare Pages / GitHub Pages)
1. Subir el contenido de `01_Web` a un repositorio GitHub (sin comando de build necesario, directorio raíz `/`).
2. Conectar a **Cloudflare Pages** o activar **GitHub Pages** en la rama `main`.
