<template>
  <q-page padding class="row justify-center items-start nude-bg">
    <q-card
      class="profile-card text-center"
      style="max-width: 820px; width: 100%; margin-top: 40px"
    >
      <!-- Portada -->
      <q-card-section class="q-pt-xl q-pb-lg">
        <q-avatar size="160px" class="q-mb-md shadow-6">
          <!-- No tienes foto; muestro iniciales -->
          <div class="avatar-initials">{{ iniciales }}</div>
        </q-avatar>

        <div class="text-h4 text-weight-bold ink-900 q-mb-xs">{{ nombre }}</div>
        <div class="text-subtitle1 ink-700 q-mb-xs">{{ titulo }}</div>
        <div class="text-caption ink-700">Universidad ESAN • Lima, Perú</div>
      </q-card-section>

      <q-separator inset />

      <!-- Misión / Resumen -->
      <q-card-section class="q-pa-lg">
        <div class="text-h6 ink-900 q-mb-md">Mi pasión</div>
        <p class="text-body1 ink-700 q-mx-auto" style="max-width: 640px">“{{ resumen }}”</p>
      </q-card-section>

      <q-separator inset />

      <!-- Habilidades -->
      <q-card-section class="q-pa-lg">
        <div class="text-h6 ink-900 q-mb-sm">Habilidades</div>
        <div class="column q-gutter-md" style="max-width: 680px; margin: 0 auto">
          <div v-for="s in habilidades" :key="s.nombre" class="text-left">
            <div class="row items-center justify-between q-mb-xs">
              <div class="text-subtitle2 ink-900">{{ s.nombre }}</div>
              <div class="text-caption ink-700">{{ s.nivel }}%</div>
            </div>
            <q-linear-progress :value="s.nivel / 100" rounded class="nude-meter" />
            <div class="text-caption ink-700 q-mt-xs">{{ s.desc }}</div>
          </div>
        </div>
      </q-card-section>

      <q-separator inset />

      <!-- Intereses -->
      <q-card-section class="q-pa-lg">
        <div class="text-h6 ink-900 q-mb-md">Intereses</div>
        <div class="row q-gutter-sm justify-center">
          <q-chip
            v-for="i in intereses"
            :key="i"
            outline
            color="brown-3"
            text-color="brown-10"
            icon="tag"
          >
            {{ i }}
          </q-chip>
        </div>
        <div class="text-body2 ink-700 q-mt-md" style="max-width: 640px; margin: 0 auto">
          Aprendo ciencia de datos orientada a resolver problemas reales en educación, salud y
          negocios.
        </div>
      </q-card-section>

      <q-separator inset />

      <!-- Meta / Futuro -->
      <q-card-section class="q-pa-lg">
        <div class="text-h6 ink-900 q-mb-sm">Meta profesional</div>
        <p class="text-body1 ink-700 q-mx-auto" style="max-width: 640px">“{{ meta }}”</p>

        <div class="text-caption ink-700 q-mt-md">Hoja de ruta</div>
        <div class="row q-col-gutter-md q-mt-xs justify-center">
          <q-card
            v-for="p in roadmap"
            :key="p.when"
            flat
            bordered
            class="col-12 col-sm-4 q-pa-md nude-card"
          >
            <div class="text-weight-bold ink-900">{{ p.when }}</div>
            <div class="text-body2 ink-700 q-mt-xs">{{ p.what }}</div>
          </q-card>
        </div>
      </q-card-section>

      <q-separator inset />

      <!-- Contacto -->
      <q-card-section class="q-pa-lg">
        <div class="text-h6 ink-900 q-mb-md">Contacto</div>
        <div class="column items-center q-gutter-xs">
          <div class="text-body1 ink-900"><q-icon name="mail" class="q-mr-sm" /> {{ email }}</div>
          <div class="row q-gutter-sm q-mt-sm">
            <q-btn
              round
              flat
              color="brown-8"
              icon="mdi-github"
              type="a"
              :href="github"
              target="_blank"
              size="md"
            />
            <q-btn
              round
              flat
              color="brown-8"
              icon="send"
              type="a"
              :href="`mailto:${email}`"
              target="_blank"
              size="md"
            />
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { computed, ref, defineOptions } from 'vue'
defineOptions({ name: 'PerfilPortfolioPage' })

// Datos de Miriam
const nombre = ref('Miriam Brioso Blas')
const titulo = ref('Interesada en aprender todo lo que se pueda')
const resumen = ref(
  'Soy estudiante de Ingeniería de Sistemas en ESAN. Me apasiona convertir datos en decisiones con SQL y Python, y crear interfaces web claras. Busco aprender rápido, colaborar en proyectos reales y construir una carrera en Data Science.',
)

const habilidades = ref([
  { nombre: 'SQL', nivel: 70, desc: 'Consultas, joins, agregaciones y normalización básica.' },
  {
    nombre: 'Python',
    nivel: 75,
    desc: 'Pandas, notebooks, limpieza de datos y scripts utilitarios.',
  },
  { nombre: 'HTML', nivel: 80, desc: 'Maquetación semántica y componentes básicos.' },
])

const intereses = ref(['Data Science'])

const meta = ref(
  'Convertirme en una destacada data scientist, aportando con proyectos de impacto y crecimiento continuo.',
)

const roadmap = ref([
  { when: '2025', what: 'Fundamentos: estadística, SQL avanzado, Pandas/NumPy y visualización.' },
  { when: '2026', what: 'Portafolio con 3–5 proyectos aplicados y prácticas/pre-profesional.' },
  { when: '2027+', what: 'Rol junior en data science/analytics y especialización en un dominio.' },
])

const email = ref('miriambrioso29@gmail.com')
const github = ref('https://github.com/miriambrioso29')

// Iniciales para el avatar (sin foto)
const iniciales = computed(() =>
  nombre.value
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 3),
)
</script>

<style scoped>
/* Paleta nude suave */
:root {
  --nude-50: #fff8f2;
  --nude-100: #fdeee5;
  --nude-200: #f8e0d1;
  --nude-300: #f0cdb6;
  --nude-400: #e8bda2;
  --ink-700: #5a4d46;
  --ink-900: #2b2522;
}

.nude-bg {
  background: linear-gradient(180deg, var(--nude-50), var(--nude-100));
}

.profile-card {
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08);
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
}

.nude-card {
  background: var(--nude-50);
  border: 1px solid color-mix(in srgb, var(--nude-300) 45%, transparent);
  border-radius: 10px;
}

.nude-meter {
  height: 10px;
  border-radius: 999px;
  background: var(--nude-200);
}
.nude-meter .q-linear-progress__model--determinate {
  background: var(--nude-400);
}

.ink-700 {
  color: var(--ink-700);
}
.ink-900 {
  color: var(--ink-900);
}

.avatar-initials {
  width: 160px;
  height: 160px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 42px;
  color: #fff;
  background: var(--ink-700);
  border: 4px solid var(--nude-300);
}
</style>
