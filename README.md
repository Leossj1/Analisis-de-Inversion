# Invertir OL Copilot

Aplicación estática en español para analizar inversiones con una entrevista obligatoria, un motor de scoring y una cartera sugerida. La experiencia está pensada para que el usuario entienda exactamente por qué el sistema pregunta, cómo clasifica el perfil y cómo arma la propuesta final.

## Qué hace

- Entrevista una sola pregunta a la vez.
- Bloquea recomendaciones hasta completar los datos mínimos.
- Resume el perfil inversor y detecta riesgos ocultos.
- Califica activos de EE. UU., globales y argentinos.
- Construye una cartera con porcentajes, montos y tesis.
- Explica el razonamiento detrás de cada decisión.

## Cómo usarla

1. Abrí `index.html` en el navegador.
2. Respondé las 15 preguntas obligatorias.
3. Presioná `Analizar` para construir el diagnóstico completo.
4. Revisá el resumen, la tabla de cartera, los escenarios y las recomendaciones ejecutivas.

## Cómo funciona por dentro

La app usa una arquitectura simple, sin backend ni dependencias:

- `index.html` define la estructura visual.
- `styles.css` aporta la estética y el layout responsivo.
- `app.js` contiene el flujo de entrevista, la validación, el scoring y la cartera.

### Motor de decisión

El motor sigue cinco pasos:

1. Recolecta los datos obligatorios uno por uno.
2. Clasifica el perfil según riesgo, horizonte, liquidez y edad.
3. Aplica un snapshot macro editable para EE. UU., global y Argentina.
4. Puntúa activos con reglas heurísticas y filtros por restricción.
5. Asigna pesos proporcionales al score, calcula montos y genera escenarios.

### Importante

- El análisis macro incluido es una base estática y editable.
- Antes de usarla en producción deberías conectar datos en tiempo real.
- La recomendación final es una guía de análisis, no asesoramiento financiero automático.

## Extender la app

Ideas directas de mejora:

- Conectar datos de mercado reales.
- Guardar sesiones en una base de datos.
- Permitir exportar la cartera en CSV o PDF.
- Agregar un motor LLM para explicar cada decisión con mayor profundidad.
- Incorporar simulación de sensibilidad y rebalanceo mensual.

## Estructura esperada

```text
index.html
styles.css
app.js
README.md
.github/copilot-instructions.md
```

## Nota de uso profesional

El prompt base de la app exige descubrimiento obligatorio antes de recomendar activos. Esa regla ya está reflejada en el flujo de pantalla y en la lógica de validación, pero si querés llevarlo a un sistema serio conviene sumar:

- autenticación de usuario,
- persistencia de entrevistas,
- datos de mercado en tiempo real,
- registro de cambios de hipótesis,
- y un historial de rebalanceos.
