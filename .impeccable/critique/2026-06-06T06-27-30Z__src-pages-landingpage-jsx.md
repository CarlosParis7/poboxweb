---
target: landing principal BoxExpress
total_score: 27
p0_count: 0
p1_count: 3
timestamp: 2026-06-06T06-27-30Z
slug: src-pages-landingpage-jsx
---
# Critique — Landing principal BoxExpress (`/`)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Tracking/Contact dan feedback; nav activo bien. Botón "Elegir Tarifa" no hace nada. |
| 2 | Match System / Real World | 3 | Español PA natural; metáfora "ticket" de pricing legible. |
| 3 | User Control and Freedom | 3 | Modales con cierre; sin undo, normal en landing. |
| 4 | Consistency and Standards | 2 | Botones con 4 formas (rounded-full / rounded-xl / rounded-2xl) y 3 paddings distintos por sección. |
| 5 | Error Prevention | 3 | Forms con required + validación de tipo. |
| 6 | Recognition Rather Than Recall | 3 | Nav clara, copy explícito. |
| 7 | Flexibility and Efficiency | 3 | Smooth-scroll, sticky CTA mobile ausente (comentado). |
| 8 | Aesthetic and Minimalist | 2 | CTA "Abrir casillero gratis" repetido 6 veces; dos H2 casi idénticos (Hero benefits vs Services). |
| 9 | Error Recovery | 3 | Tracking "no encontrada" claro. |
| 10 | Help and Documentation | 2 | WhatsApp con número placeholder `5070000000`; email genérico. |
| **Total** | | **27/40** | **Aceptable — buen hueso, varios detalles que delatan borrador** |

## Anti-Patterns Verdict

**LLM**: No grita "AI hizo esto" — la paleta azul+ámbar sobre `#07080d` está bien pensada y rompe el monótono azul-sobre-negro que el propio PRODUCT.md quería evitar. Pero hay tells de borrador: grid de 6 cards idénticas en Services (icono+título+texto+"Ver detalles →"), y el CTA único repetido en cada sección.

**Deterministic scan**: detector limpio (0 hallazgos) en los 11 componentes de la landing. Las advertencias del repo (gradient-text, side-stripe, purple gradient) están en el panel admin, NO en la landing.

**Visual overlays**: no disponible — el entorno no tiene Playwright ni navegador automatizable, así que no hay overlay en vivo. Revisión por código + dev server en http://localhost:5173/.

## Overall Impression
La landing tiene buena estructura de conversión y un sistema de color con intención. El problema no es estética, es **acabado**: clases de Tailwind muertas que rompen tamaños/colores reales, CTAs que no llevan a ninguna parte, y placeholders sin reemplazar que matan la confianza en una página que vende logística con dinero de por medio. La mayor oportunidad: cerrar el bucle de acción (que cada botón haga algo) y limpiar las clases inexistentes.

## What's Working
1. **Paleta con función** — azul=confianza, ámbar=acción. Cumple el Design Principle 2 de PRODUCT.md y evita el SaaS azul indistinguible.
2. **Pricing como "ticket"** — la metáfora de boleto perforado es memorable sin ser gimmick; legible en 3 tiers (≤3, respeta working memory).
3. **MiamiAddressCard** — el componente estrella: copy-to-clipboard con feedback, ejemplo de dirección real. Comunica el producto al instante.

## Priority Issues

- **[P1] Clases Tailwind inexistentes rompen render real**: `text-beta` (Hero.jsx:36, subtítulo del hero) y `text-primary-light` (MiamiAddressCard.jsx:114) no están en `tailwind.config.js`. El subtítulo del hero queda a tamaño base sin escala; la línea de dirección resaltada no recibe color. **Fix**: cambiar `text-beta` → `text-lg`; `text-primary-light` → `text-primary`. Suggested command: `/impeccable polish`
- **[P1] CTAs y enlaces que no llevan a ningún lado**: botón "Elegir Tarifa" (Pricing) sin onClick; "Ver detalles →" (Services x6) apunta a `#detalles` que no existe; WhatsApp con `wa.me/5070000000` placeholder. En una landing de conversión, un CTA muerto es fuga directa. **Fix**: conectar "Elegir Tarifa" a onOpenModal, quitar o enrutar "Ver detalles", poner el número real. Suggested command: `/impeccable clarify`
- **[P1] CTA repetido sin variación = ceguera**: "Abrir casillero gratis" aparece idéntico en Header, Hero, HowItWorks, Services, CallToAction (6x). Pierde fuerza por repetición. **Fix**: variar el verbo/contexto por sección (ej. "Empieza gratis", "Crea tu casillero", "Pruébalo hoy") manteniendo destino. Suggested command: `/impeccable clarify`
- **[P2] Inconsistencia de componentes-botón**: mismo botón primario en 4 radios (`rounded-full`, `rounded-xl`, `rounded-2xl`) y 3 paddings distintos según sección. Rompe Consistency (heurística 4). **Fix**: extraer un `<Button>` con variantes primary/secondary y un solo radio. Suggested command: `/impeccable extract`
- **[P2] Dos secciones compiten por el mismo mensaje**: el subtítulo de benefits del Hero ("Todo lo que necesitas para traer tus compras sin estrés") y el H2 de Services ("Todo lo que necesitas para importar sin complicaciones") son casi idénticos. Redundancia. **Fix**: diferenciar — Hero = beneficios rápidos, Services = capacidades operativas. Suggested command: `/impeccable clarify`

## Persona Red Flags

**Jordan (Primera vez)**: "Ver detalles →" promete info que no llega (ancla rota) — se siente roto. El ejemplo de dirección Miami tiene datos placeholder ("Tu Nombre + BYT123", "Mia 12345") que pueden confundir sobre qué es real.

**Casey (Mobile, una mano)**: No hay sticky CTA mobile (está comentado en LandingPage.jsx:32). El Spline 3D del hero pesa 450-700px de alto en móvil empujando el CTA y los benefits muy abajo. El texto de benefits (`.text` de cada item) está oculto en mobile (`hidden sm:block`) — solo quedan títulos.

**Riley (Edge cases)**: El input de tracking acepta cualquier cosa; con el mock solo 2 guías existen, todo lo demás → "no encontrada" (esperable en demo). WhatsApp con número falso es un dead-end real en producción.

## Minor Observations
- Spline carga una escena remota (`prod.spline.design`) — riesgo de TBT y dependencia externa en el hero; el clip-path para tapar la marca de agua es frágil.
- `secondary` (teal) se usa en el eyebrow del hero (Hero.jsx:78) — introduce un 3er color sin función clara; PRODUCT.md dice "color significa algo".
- `<br className="hidden sm:block">` forzado en h1 — con `text-balance` ya activo, el break manual puede pelear con el balanceo.
- Texto de benefits oculto en mobile pierde el "por qué" de cada beneficio justo donde más se necesita claridad.

## Questions to Consider
- ¿Necesita el hero un Spline 3D remoto, o un visual estático/más liviano convierte igual sin el costo de carga?
- ¿Qué pasa si "Elegir Tarifa" abre directo el flujo de registro con el plan preseleccionado, en vez de un CTA genérico más?
- ¿El teal aporta algo o es ruido de un 3er color en un sistema azul+ámbar ya definido?
