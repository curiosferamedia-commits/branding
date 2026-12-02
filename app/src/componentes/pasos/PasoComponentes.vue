<script setup>
import { ref, computed } from 'vue'
import { User, Mail, Briefcase } from 'lucide-vue-next'
import { VTextField, VSelect } from 'vuetify/components'
import { variante, texto, FONDO_CLARO, tipoActual } from '../../logica/marca'
import { E } from '../../estado'
// Vista previa con la marca DEL USUARIO (no la de [Br]andisfera): por eso usa estilos en línea calculados.
const estado = ref('')
const t = computed(() => tipoActual())
const p = computed(() => variante(E.colores.primario, FONDO_CLARO))
const campos = [
  { id: 'f1', comp: VTextField, label: 'Nombre', tipo: 'text', auto: 'name', icono: User },
  { id: 'f2', comp: VTextField, label: 'Correo', tipo: 'email', auto: 'email', icono: Mail },
  { id: 'f3', comp: VSelect, label: 'Tipo de cliente', items: ['Particular', 'Empresa'], valor: 'Particular', icono: Briefcase },
]
// Iconos dentro o fuera del campo, a la izquierda o a la derecha: ranuras de Vuetify.
const ranura = computed(() => ({ dentro: { izquierda: 'prepend-inner', derecha: 'append-inner' }, fuera: { izquierda: 'prepend', derecha: 'append' } })[E.campos.posicion][E.campos.lado])
</script>
<template>
  <section class="paso-actual">
    <h1>8. Componentes</h1>
    <p>Así queda tu marca en botones y en un formulario.</p>
    <v-card class="pa-4 mb-4">
      <h2 class="mt-0">Iconos en los campos</h2>
      <v-switch v-model="E.campos.iconos" color="primary" label="Mostrar iconos en los campos" hide-details inset />
      <template v-if="E.campos.iconos">
        <v-radio-group v-model="E.campos.posicion" label="¿Dónde?" inline class="mt-2">
          <v-radio value="dentro" label="Dentro del campo" /><v-radio value="fuera" label="Fuera del campo" />
        </v-radio-group>
        <v-radio-group v-model="E.campos.lado" label="¿A qué lado?" inline class="mt-2">
          <v-radio value="izquierda" label="Izquierda" /><v-radio value="derecha" label="Derecha" />
        </v-radio-group>
      </template>
    </v-card>
    <div class="muestra" :style="{ fontFamily: `'${t.x}', sans-serif` }">
      <div class="d-flex flex-wrap ga-2 mb-4">
        <v-btn variant="flat" :color="p" rounded="lg" width="168" :style="{ color: texto(p) + ' !important' }">Acción primaria</v-btn>
        <v-btn variant="outlined" :color="p" rounded="lg" width="136">Secundaria</v-btn>
      </div>
      <v-form @submit.prevent="estado = 'Formulario de muestra enviado (no se guarda nada).'">
        <h2 :style="{ fontFamily: `'${t.t}', sans-serif` }">Formulario de muestra</h2>
        <v-theme-provider theme="brandisferaClaro" class="campos-v">
          <component :is="c.comp" v-for="c in campos" :key="c.id" :label="c.label" :type="c.tipo" :autocomplete="c.auto" :items="c.items" :model-value="c.valor"
            :color="p" base-color="#767676" variant="outlined" rounded="lg" bg-color="#FFFFFF">
            <template v-if="E.campos.iconos" #[ranura]><component :is="c.icono" :size="20" :stroke-width="1.75" :style="{ color: E.campos.posicion === 'fuera' ? p : '#5B5651' }" aria-hidden="true" /></template>
          </component>
          <v-checkbox label="Acepto las condiciones" :color="p" />
        </v-theme-provider>
        <v-alert variant="text" density="compact" icon="$error" class="pa-0 mb-2" :style="{ color: variante(E.colores.error, FONDO_CLARO) }">Mensaje de error de ejemplo, con icono y texto.</v-alert>
        <v-alert variant="text" density="compact" icon="$success" class="pa-0 mb-4" :style="{ color: variante(E.colores.exito, FONDO_CLARO) }">Mensaje de éxito de ejemplo.</v-alert>
        <v-btn type="submit" variant="flat" :color="p" rounded="lg" :style="{ color: texto(p) + ' !important' }">Enviar</v-btn>
        <p role="status" class="mt-2">{{ estado }}</p>
      </v-form>
    </div>
  </section>
</template>
<style scoped>
.muestra { background: #fff; color: #111; border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity)); border-radius: 20px; padding: 16px; }
.muestra .v-btn { font-family: inherit; }
.muestra :deep(.v-field), .muestra :deep(.v-label), .muestra :deep(input), .muestra :deep(.v-select__selection-text) { font-family: inherit; }
.campos-v { display: grid; gap: 16px; background: transparent !important; margin-bottom: 8px; }
</style>
