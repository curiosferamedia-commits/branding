# QA · fase 3 (identidad de marca aplicada)

Prototipo: `prototipos/fase3/index.html`. Comprobado con Playwright a 390 px (claro) y 1440 px (oscuro).

| Área | Resultado |
|---|---|
| Funcionalidad | ✅ Flujo completo de los 10 pasos, validaciones, candado, «Otra propuesta» + deshacer, descargas (tokens, CSS, Vuetify). Sin errores de consola. |
| Marca | ✅ Nombre [Br]andisfera, logotipo validado (hexágono + aguja), paleta Sol de taller, Nunito + Atkinson Hyperlegible, iconos Lucide 1,75 px. |
| Carga | ✅ Pantalla de carga Quantiverso en versión app: partículas en el aire atraídas por el logotipo, sin pegarse (rechazo suave cerca), y la aguja que busca el norte (2 s). Con «reducir movimiento», sin partículas, estática y 0,4 s. |
| Accesibilidad | ✅ Contrastes AA en claro y oscuro (texto ≥ 4,5:1, gráficos ≥ 3:1), foco visible, zonas táctiles ≥ 44 px, sin scroll horizontal. |
| Usabilidad | ✅ Una acción primaria por pantalla. «Enviar» es solo icono (48 px, con aria-label) para dar ancho al campo de texto. |
| Pixel perfect | ✅ Medidas enteras en rejilla de 4/8 px, radios 12/16/22 px, iconos a 20 px con trazo constante. |

Sin probar: la IA real (no hay servidor conectado en el prototipo estático).

**Veredicto: liberada.** Falta el visto bueno de Moli para cerrar la fase.
