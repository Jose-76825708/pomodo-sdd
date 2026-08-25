# 🍅 Pomodoro Timer — Spec-Driven Development (SSD)

Aplicación web de gestión de tiempo basada en la técnica **Pomodoro**, desarrollada bajo la metodología **Spec-Driven Development**: una especificación formal, precisa y verificable fue elaborada, revisada y **aprobada antes de escribir código**, y constituye la **fuente principal de verdad** del proyecto.

> Proyecto académico — Ingeniería Web, Octavo Ciclo.
> Stack: **HTML5 + CSS3 + JavaScript Vanilla**. Sin frameworks, sin librerías, sin build.

---

## 📖 Descripción general

Temporizador Pomodoro con ciclos fijos de **25 minutos de trabajo** y **5 minutos de descanso corto**, controles iniciar/pausar/reiniciar, notificación sonora y visual al finalizar cada ciclo, contador de pomodoros e interfaz responsive y accesible. El comportamiento está definido de forma determinista en `spec/SPEC.md`: otra persona podría reimplementar la app desde ese documento sin adivinar nada.

## 📐 Especificación como fuente de verdad

El documento [`spec/SPEC.md`](spec/SPEC.md) define:

| Sección | Contenido |
|---------|-----------|
| Estados y transiciones | Máquina de estados `modo × {idle, running, paused}` con efectos exactos |
| Reglas de negocio | RB-1…RB-5 (idempotencia de controles, cuándo suma el contador, etc.) |
| Definiciones T/C/N | Comportamiento determinista de temporizador, contador y notificaciones |
| ACC / RSP | Criterios verificables de accesibilidad y responsive |
| AC-1…AC-16 | Criterios de aceptación en formato *Dado/Cuando/Entonces* con trazabilidad a RF/RNF |
| A1–A10 | Ambigüedades detectadas y decisiones aprobadas por el usuario |
| Historial de cambios | Control formal de versiones de la especificación |

**Gestión de cambios:** ninguna desviación se implementa sin: conflicto identificado → sección afectada → propuesta → aprobación del usuario → actualización del spec → implementación. Durante el desarrollo no surgió ningún conflicto: la especificación permaneció en **v1.0**.

## ⌨️ Uso

Abre `index.html` en cualquier navegador moderno (funciona offline vía `file://`). No requiere instalación ni servidor.

| Control | Acción |
|---------|--------|
| **Iniciar** | Comienza o reanuda el conteo desde el valor actual |
| **Pausar** | Congela el conteo conservando los segundos restantes |
| **Reiniciar** | Restaura el modo actual a su duración completa |

Al completarse un ciclo de trabajo: suena la alarma, parpadea la tarjeta, el contador suma 1 y pasa automáticamente al descanso corto (detenido, esperando "Iniciar"). Al completarse el descanso, vuelve al trabajo.

## 🗂️ Estructura del proyecto

```
03_SSD/
├── spec/
│   └── SPEC.md      Especificación formal v1.0 (fuente de verdad)
├── index.html       Estructura semántica accesible
├── css/
│   └── styles.css   Presentación, temas por modo, contraste AA
└── js/
    └── app.js       Estado, temporizador de precisión, sonido, render
```

## ✅ Verificación (Fase 8)

La implementación se verificó contra los 16 criterios de aceptación de la especificación: los criterios estructurales por inspección de código y los dinámicos mediante protocolo manual de pruebas (P1–P8), incluyendo operación solo con teclado (AC-10), anuncios para lectores de pantalla (AC-11), degradación sin audio (AC-12) y funcionamiento offline total (AC-15). Resultado: **conforme a la especificación**.

## 🔍 Decisiones técnicas derivadas del spec

- **Precisión:** marca absoluta `Date.now()` frente a deriva y throttling de pestañas en segundo plano (T-8).
- **Idempotencia:** guardas por estado impiden intervalos duplicados ante clics repetidos (T-9/RB-4).
- **Sonido sin archivos:** osciladores Web Audio API creados tras primer gesto del usuario; la notificación visual es obligatoria y suficiente si el audio falla (N-2/N-5/A6).
- **Información nunca solo por color:** el modo cambia de acento pero siempre con texto visible (SPEC-4/ACC-6/AC-16).
- **Áreas táctiles ≥ 44 px** y columna única fluida desde 320 px (RSP).

## 📜 Bitácora de prompts (historial del proyecto)

Historial de los prompts clave utilizados durante la generación del proyecto mediante conversación con IA:

| # | Prompt clave | Resultado obtenido |
|---|--------------|--------------------|
| 1 | Consigna completa de **Spec-Driven Development**: mismos requisitos base de la app Pomodoro (25/5 min, controles, notificación sonora/visual, contador, UI responsive y accesible, stack puro HTML5/CSS3/JS). Exigió transformar los requisitos generales en una **especificación formal y verificable antes de implementar**, con fases obligatorias: análisis → ambigüedades con decisiones propuestas (sin resolverlas en silencio) → especificación determinista → criterios de aceptación tipo *Dado/Cuando/Entonces* → revisión → **esperar aprobación** → implementación → verificación contra cada criterio. Estableció gestión de cambios formal (la spec como fuente de verdad, prohibido modificar requisitos silenciosamente) y restricciones estrictas de alcance (sin backend, sin configuraciones adicionales, sin librerías). | Inspección de la carpeta (vacía) y entrega de las Fases 1–4 en un único documento: análisis RF/RNF, reglas de negocio RB-1…RB-5, máquina de estados de 6 estados, tabla de 10 ambigüedades (A1–A10) con decisión propuesta para cada una, propuesta de especificación SPEC v0.1 por módulos (T/C/N/ACC/RSP) y 16 criterios de aceptación AC-1…AC-16 con matriz de trazabilidad. Sin tocar código. |
| 2 | «me parece perfecto pasemos a las fase 7» | Aprobación de la especificación y de las decisiones A1–A10. Ejecución de la Fase 7: persistencia de la especificación aprobada como `spec/SPEC.md` (v1.0 con registro de cambios) e implementación estricta de los tres archivos derivándolos línea a línea del spec — sin saltar ciclos, sin atajos, sin ajustes, sin persistencia (todo ello fuera de alcance). Seguido de la Fase 8: verificación de los AC-1…AC-16 por inspección de código más protocolo manual P1–P8, sin encontrar desviaciones. |
| 3 | «añade ya el promt de una vez» | Creación de este README con la documentación del enfoque SDD y esta bitácora de prompts. |

---

*Documento generado como parte del ejercicio académico de comparación de metodologías: Vibe Coding (`01_vibe_coding`) · Modo Plan (`02_modo_plan`) · Spec-Driven Development (`03_SSD`).*
