# Raíz Psicología · web de prueba

Landing de prueba para una consulta de psicología, hecha a partir de la plantilla
Overstory Studio Landing (React + GSAP) y adaptada al español.

Todo el contenido (nombre, psicólogas, precios, testimonios, correo) es inventado.

## Arrancar

```bash
npm install
npm run dev -- --port 5180
```

Para generar la versión publicable: `npm run build` (sale en `dist/`).

## Dónde se cambia cada cosa

- **Textos, precios, terapias, preguntas:** `src/App.tsx`.
- **Fotos:** `public/fotos/`. Instrucciones en `public/fotos/LEEME.md`.
- **Diseño y animaciones:** `src/components/ui/overstory-studio-landing.tsx`
  (estilos en el bloque `OVS_CSS` al final del archivo).

## Secciones

Hero con foto · Sobre nosotras · Terapias · Proceso · Tu primera sesión ·
Testimonios · Tarifas · Preguntas · Pide tu primera cita (formulario) · Cierre · Pie.

## Pendiente antes de publicar

- Conectar el formulario de cita a un servicio de envío (`onSubmit` en `src/App.tsx`).
  Mientras tanto el envío se simula.
- Poner fotos reales del equipo y de la consulta.
- Página de política de privacidad y aviso legal.
- Revisar la licencia de la foto del bosque (Adobe Stock) y de `public/fotos/hero.webp`.
