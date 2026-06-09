## Invertir OL Copilot

Aplicación estática en español para analizar inversiones con entrevista obligatoria, scoring de activos, cartera propuesta y escenarios macro.

### Proyecto

- Stack: HTML, CSS y JavaScript sin dependencias.
- Entrada principal: `index.html`.
- Estilos: `styles.css`.
- Lógica de negocio: `app.js`.

### Reglas de trabajo

- Mantener la regla de descubrimiento obligatorio antes de recomendar activos.
- No quitar preguntas del flujo sin reemplazarlas por datos equivalentes.
- Preservar el enfoque crítico para Argentina: no asumir exposición local por defecto.
- Mantener la UI clara, explicativa y apta para usuario no técnico.
- Si se agregan datos de mercado reales, documentar la fuente y la fecha.

### Flujo funcional esperado

1. Entrevista una pregunta por vez.
2. Resume el perfil inversor.
3. Detecta fortalezas, debilidades y riesgos ocultos.
4. Analiza EE. UU., global y Argentina.
5. Puntúa activos con convicción alta, media o baja.
6. Construye cartera, escenarios y recomendaciones ejecutivas.

### Mantenimiento

- Si la lógica de cartera cambia, actualizar también la tabla, los escenarios y el README.
- Si se agrega backend, documentar cómo se persisten entrevistas y resultados.
- Mantener el lenguaje de salida en español salvo que el usuario pida otra cosa.
