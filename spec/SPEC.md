# ESPECIFICACIÓN DE SOFTWARE — Pomodoro Timer (03_SSD)

**Versión:** 1.0 (aprobada)
**Estado:** Fuente principal de verdad del proyecto
**Metodología:** Spec-Driven Development — la implementación se deriva de este documento; cualquier cambio requiere aprobación explícita antes de modificarlo.

## 1. Alcance

Aplicación web estática de gestión de tiempo según la técnica Pomodoro. Ejecutable directamente en navegador vía `file://`, sin backend, sin base de datos, sin cuentas, sin configuraciones adicionales, sin frameworks ni librerías externas (solo HTML5, CSS3 y JavaScript Vanilla).

## 2. Requisitos funcionales

| ID | Requisito |
|----|-----------|
| RF-1 | Temporizador de trabajo de 25 minutos |
| RF-2 | Temporizador de descanso corto de 5 minutos |
| RF-3 | Controles: iniciar, pausar, reiniciar |
| RF-4 | Notificación sonora y/o visual al finalizar cada ciclo |
| RF-5 | Contador de pomodoros completados |
| RF-6 | Interfaz responsive, limpia y accesible |

## 3. Estados y transiciones

Modos: `work` / `break`. Estado del timer: `idle` / `running` / `paused`.

| Desde | Evento | Hacia | Efectos |
|-------|--------|-------|---------|
| work·idle o work·paused | Iniciar | work·running | conteo activo |
| running | Pausar | paused | conserva valor |
| cualquiera | Reiniciar | idle del modo actual | duración completa restaurada |
| work·running llega a 00:00 | interno | break·idle | notificación + contador +1 |
| break·running llega a 00:00 | interno | work·idle | notificación (contador intacto) |

## 4. Reglas de negocio

| ID | Regla |
|----|-------|
| RB-1 | Máximo un intervalo activo simultáneo |
| RB-2 | El contador solo incrementa cuando Work llega naturalmente a 00:00 |
| RB-3 | Reiniciar nunca modifica el contador |
| RB-4 | Controles idempotentes: Iniciar en running = sin efecto; Pausar sin running = sin efecto; Reiniciar siempre permitido |
| RB-5 | Sin persistencia: recargar restablece a estado inicial |

## 5. Definiciones deterministas

### Temporizador (T)

| ID | Definición |
|----|------------|
| T-1 | Inicial: modo work, 25:00, idle |
| T-2 | Duraciones fijas: 1500 s / 300 s |
| T-3 | Iniciar: decrecimiento de 1/s hasta 0 |
| T-4 | Pausar: congela valor exacto; reanudar continúa desde él |
| T-5 | Reiniciar: duración completa del modo actual, idle |
| T-6 | Work→00:00: notificación + contador+1 + transición a break·idle (05:00, sin auto-start) |
| T-7 | Break→00:00: notificación + transición a work·idle (25:00), contador sin cambios |
| T-8 | Medición por marca absoluta (`Date.now()`), inmune al throttling de segundo plano |
| T-9 | Ninguna secuencia de pulsaciones duplica intervalos ni corrompe el estado |

### Contador (C)

C-1 inicial `0` · C-2 incrementa +1 solo en T-6 · C-3 nunca en reset/pausa/descansos/recarga/clics repetidos · C-4 visible con etiqueta textual · C-5 "pomodoro completado" ≡ trabajo finalizado por conteo natural.

### Notificaciones (N)

N-1 solo en T-6/T-7 · N-2 sonido: secuencia audible ≈1 s por osciladores Web Audio API sin archivos · N-3 visual: parpadeo perceptible (~2 s) + cambio de color de acento del nuevo modo · N-4 título del documento = `MM:SS · Modo | Pomodoro` siempre · N-5 si el audio falla, N-3/N-4 ocurren igualmente y sin errores.

### Interfaz mínima

Indicador textual del modo · display MM:SS tipografía tabular dominante · 3 `<button>` nativos (Iniciar/Pausar/Reiniciar) con `disabled` coherente al estado · contador numérico + etiqueta · acento distinto por modo **siempre acompañado de texto**.

### Accesibilidad verificable (ACC)

ACC-1 HTML semántico (`main/header/footer/button`, `h1` única) · ACC-2 operable 100 % por teclado en orden lógico · ACC-3 foco visible ≥2 px · ACC-4 contraste texto ≥ 4.5:1 en tema claro · ACC-5 anuncio `aria-live="polite"` en cada fin de ciclo · ACC-6 modo identificable por texto, no solo color · ACC-7 decoración `aria-hidden`; nada cortado al 200 % zoom.

### Responsive (RSP)

Móvil <480 px: columna única, legible sin zoom, áreas táctiles ≥44 px, sin scroll horizontal · Tablet 480–1024: misma columna con márgenes crecientes · Escritorio >1024: tarjeta centrada, ancho máximo ~24 rem · Todos: breakpoints solo CSS, reflow sin JS.

## 6. Fuera de alcance

Descanso largo · ajustes de duración · persistencia · atajos de teclado personalizados · saltar ciclos · estadísticas · backend/cuentas · librerías externas.

## 7. Criterios de aceptación

| ID | Dado que… / Cuando… / Entonces… |
|----|--------------------------------|
| AC-1 | Abro `index.html` sin interactuar → veo 25:00, "Sesión de trabajo", contador 0, Iniciar habilitado, Pausar deshabilitado |
| AC-2 | S1, activo Iniciar una vez → tras 3 s marca 24:57 y Pausar habilita |
| AC-3 | Running, activo Pausar → display congelado estable ≥5 s |
| AC-4 | Paused en 12:34, activo Iniciar → continúa desde 12:33, nunca desde 25:00 |
| AC-5 | Running o Paused, Reiniciar → 25:00, Idle, contador intacto |
| AC-6 | Running, activo Iniciar 5 veces más → ritmo inalterado, un solo intervalo |
| AC-7 | Work Running llega a 00:00 → alarma ≤1 s, parpadeo, contador=1, modo "Descanso corto", display 05:00, sin auto-start |
| AC-8 | Break Running llega a 00:00 → notificación, vuelta a "Sesión de trabajo" 25:00, contador conservado |
| AC-9 | Cualquier estado → título pestaña coincide con `MM:SS · Modo \| Pomodoro` |
| AC-10 | Solo Tab → recorro exactamente Iniciar→Pausar→Reiniciar con foco visible; Espacio/Enter activan |
| AC-11 | Lector de pantalla activo, Work llega a 00:00 → se anuncia "Ciclo completado…descanso de 5 minutos" |
| AC-12 | Audio bloqueado, fin de ciclo → parpadeo, transición y anuncio ocurren igual, sin errores visibles |
| AC-13 | Viewport 320 px → todo visible y operable, sin scroll horizontal |
| AC-14 | Redimensiono 320–1920 px → reflow solo CSS, sin solapamientos |
| AC-15 | Sin conexión → funcionalidad idéntica (cero recursos externos) |
| AC-16 | Comparo Work vs Break → además del color cambia el texto del modo |

**Trazabilidad:** RF-1→AC-1/2/5 · RF-2→AC-7 · RF-3→AC-2/3/4/5/6 · RF-4→AC-7/8/11/12 · RF-5→AC-1/5/7/8 · RF-6→AC-10/13/14/16 · RNF→AC-15.

## 8. Registro de decisiones (ambigüedades resueltas y aprobadas)

| ID | Decisión aprobada |
|----|-------------------|
| A1 | Transición automática de modo sin auto-start |
| A2 | Pomodoro completado ≡ Work llega a 00:00 por conteo natural |
| A3 | Idempotencia estricta de controles |
| A4 | Reiniciar restaura el modo actual (no vuelve a Work) |
| A5 | Notificación sonora Y visual simultáneas |
| A6 | AudioContext tras primer gesto; fallback visual obligatorio |
| A7 | Recargar = estado inicial documentado |
| A8 | Título de pestaña refleja conteo y modo |
| A9 | Formato fijo MM:SS |
| A10 | Sin botón de salto (no solicitado) |

## 9. Historial de cambios

| Versión | Fecha | Cambio | Aprobación |
|---------|-------|--------|------------|
| 1.0 | 2026-08-25 | Especificación inicial aprobada (A1–A10, AC-1–AC-16) | Usuario |
