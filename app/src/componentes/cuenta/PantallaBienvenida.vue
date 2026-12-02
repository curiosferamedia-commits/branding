<script setup>
import { ref, computed } from 'vue'
import { cuenta } from '../../cuenta'
import { ia } from '../../estado'
import SelectorFoto from '../atomos/SelectorFoto.vue'
import TarjetaOpcion from '../atomos/TarjetaOpcion.vue'
// Bienvenida de un perfil nuevo: una pregunta por pantalla, rápida y sin un mar de opciones.
const PREGUNTAS = ['nombre', 'foto', 'ia', 'tema']
const i = ref(0), P = cuenta.perfil
const pregunta = computed(() => PREGUNTAS[i.value])
const puedeSeguir = computed(() => pregunta.value !== 'nombre' || P.nombre.trim().length > 0)
function seguir() { if (!puedeSeguir.value) return; if (i.value < PREGUNTAS.length - 1) i.value++; else { P.completo = true; cuenta.vista = 'app' } }
</script>
<template>
  <section class="paso-actual bienvenida">
    <p class="paso-texto mt-3 mb-1" aria-live="polite">Pregunta {{ i + 1 }} de {{ PREGUNTAS.length }}</p>
    <v-progress-linear :model-value="(i + 1) / PREGUNTAS.length * 100" aria-label="Progreso de la bienvenida" />
    <v-window v-model="i" class="mt-2">
      <v-window-item :value="0">
        <h1>¿Cómo te llamamos?</h1>
        <p>Así te saludaré en el chat.</p>
        <v-form @submit.prevent="seguir"><v-text-field v-model="P.nombre" label="Tu nombre" autocomplete="given-name" autofocus /></v-form>
      </v-window-item>
      <v-window-item :value="1">
        <h1>¿Pones una foto?</h1>
        <p>Saldrá arriba a la derecha. Es opcional.</p>
        <SelectorFoto />
      </v-window-item>
      <v-window-item :value="2">
        <h1>¿Uso inteligencia artificial?</h1>
        <p>Puedes cambiarlo cuando quieras en tu perfil.</p>
        <v-item-group v-model="P.usarIA" mandatory class="d-flex flex-column ga-2" role="radiogroup" aria-label="Uso de IA">
          <TarjetaOpcion :valor="true"><b>Sí, con IA</b> (recomendado)<br><span class="text-body-2 text-medium-emphasis">Te propone nombres, colores y textos a partir de tu idea.{{ ia.disponible ? '' : ' Ahora no está conectada: usaré mis reglas hasta que lo esté.' }}</span></TarjetaOpcion>
          <TarjetaOpcion :valor="false"><b>No, sin IA</b><br><span class="text-body-2 text-medium-emphasis">Uso mis propias reglas. Tu nombre destacará un elemento químico entre corchetes, como [Br]andisfera.</span></TarjetaOpcion>
        </v-item-group>
      </v-window-item>
      <v-window-item :value="3">
        <h1>¿Claro u oscuro?</h1>
        <p>El aspecto de la app.</p>
        <v-item-group v-model="P.tema" mandatory class="d-flex flex-column ga-2" role="radiogroup" aria-label="Tema">
          <TarjetaOpcion valor="sistema"><v-icon icon="lucide:monitor" class="mr-2" />Como mi dispositivo</TarjetaOpcion>
          <TarjetaOpcion valor="claro"><v-icon icon="lucide:sun" class="mr-2" />Claro</TarjetaOpcion>
          <TarjetaOpcion valor="oscuro"><v-icon icon="lucide:moon" class="mr-2" />Oscuro</TarjetaOpcion>
        </v-item-group>
      </v-window-item>
    </v-window>
    <div class="d-flex align-center ga-2 mt-8">
      <v-btn v-if="i > 0" width="120" prepend-icon="lucide:arrow-left" @click="i--">Atrás</v-btn>
      <v-btn variant="flat" color="primary" width="176" class="seguir ml-auto" append-icon="lucide:arrow-right" :disabled="!puedeSeguir" @click="seguir">{{ i === PREGUNTAS.length - 1 ? 'Empezar' : pregunta === 'foto' && !P.foto ? 'Saltar' : 'Seguir' }}</v-btn>
    </div>
  </section>
</template>
<style scoped>

.paso-texto { font-size: 14px; line-height: 20px; color: rgb(var(--v-theme-on-surface-variant)); font-weight: 700; }
</style>
