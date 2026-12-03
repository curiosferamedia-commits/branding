# Branding

Herramienta web, gratuita y para móvil primero, que convierte la idea de una aplicación en un paquete de marca listo para programar: nombre, valores, colores con WCAG AA, tipografía, iconos, logotipo SVG, componentes y exportación (tokens, CSS, tema de Vuetify y PDF).

Pertenece al sistema solar **Art[He]lio** (apps para profesionales) dentro de **Quantiverso**.

Se desarrolla con la skill de I+D, fase a fase:

| Fase | Estado | Dónde |
|---|---|---|
| 1. Investigación funcional | Aprobada (2026-12-02) | [Alcance funcional](https://claude.ai/artifact/Csa1S1Cz852b9uwmoJQvrs) |
| 1B. Brainstorming de branding | Cerrada (visto bueno de Moli, 2026-12-02) | [Ficha](docs/ficha-brainstorming.md) |
| 2. Prototipo funcional + QA | Cerrada (QA liberada + visto bueno de Moli, 2026-12-02) | `prototipos/fase2/` · [QA](docs/qa-fase2.md) |
| 3. Identidad de marca | Cerrada (QA liberada + visto bueno de Moli, 2026-12-02) | [Br]andisfera: logo, paleta Sol de taller, Nunito + Atkinson, Lucide. Prototipo: prototipos/fase3/ |
| 4. Vue + Vuetify | En curso: QA liberada, cambios de Moli aplicados | [prototipos/fase4](prototipos/fase4/) · código en [app/](app/) · [QA](docs/qa-fase4.md) |
| 5. Experiencia de usuario | Pendiente | |
| 6. Prototipo final | Pendiente | |

## Entornos (skill Desarrollo)

| Rama | Entorno | URL |
|---|---|---|
| `desarrollo` | Desarrolladores | `desarrollo.brandisfera.pages.dev` |
| `staging` | QA humano y usuarios reales | `staging.brandisfera.pages.dev` |
| `main` | Producción | `brandisfera.pages.dev` (sin dominio propio de momento, decisión de Moli 2026-12-03) |

Cada cambio va en una rama corta desde `desarrollo` y entra por PR con los checks `unit` (Vitest) y `e2e` (Playwright) en verde. El despliegue en Cloudflare Pages lo hace `.github/workflows/desplegar.yml` solo si los dos pasan. Versionado SemVer por lotes: ver [CHANGELOG.md](CHANGELOG.md).

Arrancar en local: `cd app && npm ci && npm run dev`. Variables en `app/.env.example`.

## Probar el prototipo
Abrir `prototipos/fase2/index.html` en el navegador. No necesita servidor ni instalación. Sin servidor de IA funciona con reglas propias (IA opcional).
