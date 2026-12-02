import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { iconos } from './iconos'

// Paleta «Sol de taller» (fase 3). Colores AA calculados para texto sobre fondo y sobre su «on».
const comunes = { 'on-primary': '#FFFFFF', 'on-secondary': '#FFFFFF', 'on-tertiary': '#FFFFFF' }
export const temas = {
  brandisferaClaro: {
    dark: false,
    colors: {
      background: '#FFFBF6', surface: '#FFFFFF', 'surface-variant': '#EFEAE6', 'on-surface-variant': '#504C49',
      primary: '#C34E00', 'primary-darken-1': '#9E3F00', secondary: '#008081', 'secondary-darken-1': '#00676A', tertiary: '#6F69BE',
      success: '#2C8240', error: '#CA4442', warning: '#A36500', info: '#2677B2', ...comunes,
      'on-background': '#191512', 'on-surface': '#191512', 'tinte-primario': '#FBE9DD',
    },
    variables: { 'border-color': '#504C49', 'border-opacity': 0.2, 'medium-emphasis-opacity': 0.78 },
  },
  brandisferaOscuro: {
    dark: true,
    colors: {
      background: '#1A1714', surface: '#221E1A', 'surface-variant': '#2A2521', 'on-surface-variant': '#BDB5A6',
      primary: '#CA672C', 'primary-darken-1': '#E08A55', secondary: '#229090', 'secondary-darken-1': '#4FB0AE', tertiary: '#7E7AC4',
      success: '#4C9158', error: '#D15F5A', warning: '#AC771D', info: '#4887BB',
      'on-primary': '#1A1714', 'on-secondary': '#1A1714', 'on-tertiary': '#1A1714',
      'on-background': '#EFEAE6', 'on-surface': '#EFEAE6', 'tinte-primario': '#3A2618',
    },
    variables: { 'border-color': '#EFEAE6', 'border-opacity': 0.18, 'medium-emphasis-opacity': 0.78 },
  },
}

const oscuro = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches

export default createVuetify({
  theme: { defaultTheme: oscuro ? 'brandisferaOscuro' : 'brandisferaClaro', themes: temas },
  icons: iconos,
  // Valores por defecto: así cada componente ya sale con la marca y los atómicos solo componen.
  defaults: {
    global: { ripple: true },
    VBtn: { rounded: 'pill', variant: 'outlined', color: 'secondary', class: 'text-body-1' },
    VCard: { rounded: 'lg', variant: 'flat', border: true },
    VTextField: { variant: 'outlined', rounded: 'lg', color: 'secondary', hideDetails: 'auto' },
    VTextarea: { variant: 'outlined', rounded: 'lg', color: 'secondary', hideDetails: 'auto' },
    VSelect: { variant: 'outlined', rounded: 'lg', color: 'secondary', hideDetails: 'auto' },
    VCheckbox: { color: 'primary', hideDetails: true, density: 'comfortable' },
    VRadioGroup: { color: 'primary', hideDetails: true },
    VRadio: { color: 'primary', density: 'comfortable' },
    VProgressLinear: { color: 'primary', rounded: true, height: 8, bgColor: 'surface-variant', bgOpacity: 1 },
    VSnackbar: { location: 'bottom', rounded: 'lg', timeout: 6000 },
    VChip: { rounded: 'pill' },
  },
})
