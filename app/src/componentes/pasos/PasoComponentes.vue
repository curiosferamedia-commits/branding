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
// Icono de cada campo: dentro o fuera, a la izquierda o a la derecha (ranuras de Vuetify), o sin icono.
const OPCIONES = [['dentro-izquierda', 'Dentro, a la izquierda'], ['dentro-derecha', 'Dentro, a la derecha'], ['fuera-izquierda', 'Fuera, a la izquierda'], ['fuera-derecha', 'Fuera, a la derecha'], ['sin', 'Sin icono']]
const RANURA = { 'dentro-izquierda': 'prepend-inner', 'dentro-derecha': 'append-inner', 'fuera-izquierda': 'prepend', 'fuera-derecha': 'append' }
const pos = id => E.iconosCampos?.[id] || 'dentro-izquierda'
</script>
<template>
  <section class="paso-actual">
    <h1>8. Componentes</h1>
    <p>Así queda tu marca en botones y en un formulario. Con <v-icon icon="lucide:sliders-horizontal" size="18" aria-hidden="true" /> eliges dónde va el icono de cada campo.</p>
    <div class="muestra" :style="{ fontFamily: `'${t.x}', sans-serif` }">
      <div class="d-flex flex-wrap ga-2 mb-4">
        <v-btn variant="flat" :color="p" rounded="lg" width="168" :style="{ color: texto(p) + ' !important' }">Acción primaria</v-btn>
        <v-btn variant="outlined" :color="p" rounded="lg" width="136">Secundaria</v-btn>
      </div>
      <v-form @submit.prevent="estado = 'Formulario de muestra enviado (no se guarda nada).'">
        <h2 :style="{ fontFamily: `'${t.t}', sans-serif` }">Formulario de muestra</h2>
        <v-theme-provider theme="brandisferaClaro"><div class="campos-v">
          <div v-for="c in campos" :key="c.id" class="d-flex align-start ga-2">
            <component :is="c.comp" :label="c.label" :type="c.tipo" :autocomplete="c.auto" :items="c.items" :model-value="c.valor"
              :color="p" base-color="#767676" variant="outlined" rounded="lg" bg-color="#FFFFFF" class="flex-grow-1">
              <template v-if="pos(c.id) !== 'sin'" #[RANURA[pos(c.id)]]><component :is="c.icono" :size="20" :stroke-width="1.75" :style="{ color: pos(c.id).startsWith('fuera') ? p : '#5B5651' }" aria-hidden="true" /></template>
            </component>
            <!-- Opciones del icono de este campo -->
            <v-menu location="bottom end">
              <template #activator="{ props }">
                <v-btn v-bind="props" icon="lucide:sliders-horizontal" variant="text" size="48" color="#5B5651" class="opciones-icono" :aria-label="'Icono del campo ' + c.label" />
              </template>
              <v-list density="comfortable" rounded="lg" :aria-label="'Icono del campo ' + c.label">
                <v-list-item v-for="[v, txt] in OPCIONES" :key="v" :title="txt" :active="pos(c.id) === v" color="primary"
                  :prepend-icon="pos(c.id) === v ? '$radioOn' : '$radioOff'" @click="E.iconosCampos[c.id] = v" />
              </v-list>
            </v-menu>
          </div>
          <v-checkbox label="Acepto las condiciones" :color="p" />
        </div></v-theme-provider>
        <v-alert variant="text" density="compact" icon="$error" class="pa-0 mb-2" :style="{ color: variante(E.colores.error, FONDO_CLARO) }">Mensaje de error de ejemplo, con icono y texto.</v-alert>
        <v-alert variant="text" density="compact" icon="$success" class="pa-0 mb-4" :style="{ color: variante(E.colores.exito, FONDO_CLARO) }">Mensaje de éxito de ejemplo.</v-alert>
        <v-btn type="submit" variant="flat" :color="p" rounded="lg" :style="{ color: texto(p) + ' !important' }">Enviar</v-btn>
        <p role="status" class="mt-2">{{ estado }}</p>
      </v-form>
    </div>
  </section>
</template>
<style scoped>
.muestra { background: #fff; color: #111; border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity)); border-radius: 8px; padding: 16px; }
.muestra .v-btn { font-family: inherit; }
.muestra :deep(.v-field), .muestra :deep(.v-label), .muestra :deep(input), .muestra :deep(.v-select__selection-text) { font-family: inherit; }
.campos-v { display: flex; flex-direction: column; gap: 24px; margin-bottom: 16px; }
</style>
