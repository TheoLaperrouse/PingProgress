<template>
  <div class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-3xl font-bold text-brand-light mb-2">Kiné & Renforcement</h1>
    <p class="text-brand-muted mb-8">Clique sur une zone du corps pour voir les exercices associés.</p>

    <div class="flex flex-col lg:flex-row gap-8 items-start">
      <div class="relative mx-auto lg:mx-0 flex-shrink-0">
        <svg viewBox="0 0 300 580" class="w-72 h-auto" xmlns="http://www.w3.org/2000/svg">
          <!-- Tête -->
          <path
            d="M150,12 C165,12 178,26 178,44 C178,62 165,76 150,76 C135,76 122,62 122,44 C122,26 135,12 150,12 Z"
            fill="#2a2a2a" stroke="#555" stroke-width="1"
          />

          <!-- Cou -->
          <path
            d="M140,74 L140,90 Q140,95 142,95 L158,95 Q160,95 160,90 L160,74"
            fill="#2a2a2a" stroke="#555" stroke-width="1"
          />

          <!-- Épaules (gauche) -->
          <path
            d="M115,95 Q95,95 82,102 Q68,110 65,125 Q63,132 68,132 L90,128 Q100,126 108,118 L115,110 Z"
            :class="zoneClass('epaule')"
            @click="selectMuscle('epaule')"
            @mouseenter="hover = 'epaule'"
            @mouseleave="hover = null"
          />
          <!-- Épaules (droite) -->
          <path
            d="M185,95 Q205,95 218,102 Q232,110 235,125 Q237,132 232,132 L210,128 Q200,126 192,118 L185,110 Z"
            :class="zoneClass('epaule')"
            @click="selectMuscle('epaule')"
            @mouseenter="hover = 'epaule'"
            @mouseleave="hover = null"
          />

          <!-- Tronc / Poitrine + Abdos -->
          <path
            d="M115,95 L115,110 Q114,140 118,165 Q120,178 125,190 L125,210
               Q130,215 150,218 Q170,215 175,210
               L175,190 Q180,178 182,165 Q186,140 185,110 L185,95
               Q170,92 150,92 Q130,92 115,95 Z"
            :class="zoneClass('tronc')"
            @click="selectMuscle('tronc')"
            @mouseenter="hover = 'tronc'"
            @mouseleave="hover = null"
          />

          <!-- Lombaires -->
          <path
            d="M125,210 Q130,215 150,218 Q170,215 175,210
               L178,240 Q170,245 150,248 Q130,245 122,240 Z"
            :class="zoneClass('lombaires')"
            @click="selectMuscle('lombaires')"
            @mouseenter="hover = 'lombaires'"
            @mouseleave="hover = null"
          />

          <!-- Bras gauche -->
          <path
            d="M68,130 Q60,134 56,145 L52,164 Q50,172 54,175 L68,172 Q73,162 76,150 L86,132 Z"
            :class="zoneClass('avant-bras')"
            @click="selectMuscle('avant-bras')"
            @mouseenter="hover = 'avant-bras'"
            @mouseleave="hover = null"
          />
          <!-- Avant-bras gauche -->
          <path
            d="M52,175 Q48,184 46,196 L44,210 Q42,218 46,220 L58,217 Q62,208 63,198 L64,184 Z"
            :class="zoneClass('avant-bras')"
            @click="selectMuscle('avant-bras')"
            @mouseenter="hover = 'avant-bras'"
            @mouseleave="hover = null"
          />
          <!-- Bras droit -->
          <path
            d="M232,130 Q240,134 244,145 L248,164 Q250,172 246,175 L232,172 Q227,162 224,150 L214,132 Z"
            :class="zoneClass('avant-bras')"
            @click="selectMuscle('avant-bras')"
            @mouseenter="hover = 'avant-bras'"
            @mouseleave="hover = null"
          />
          <!-- Avant-bras droit -->
          <path
            d="M248,175 Q252,184 254,196 L256,210 Q258,218 254,220 L242,217 Q238,208 237,198 L236,184 Z"
            :class="zoneClass('avant-bras')"
            @click="selectMuscle('avant-bras')"
            @mouseenter="hover = 'avant-bras'"
            @mouseleave="hover = null"
          />

          <!-- Poignet gauche -->
          <path
            d="M44,220 Q40,226 38,232 Q36,238 40,240 L52,238 Q54,232 52,224 Z"
            :class="zoneClass('poignet')"
            @click="selectMuscle('poignet')"
            @mouseenter="hover = 'poignet'"
            @mouseleave="hover = null"
          />
          <!-- Poignet droit -->
          <path
            d="M256,220 Q260,226 262,232 Q264,238 260,240 L248,238 Q246,232 248,224 Z"
            :class="zoneClass('poignet')"
            @click="selectMuscle('poignet')"
            @mouseenter="hover = 'poignet'"
            @mouseleave="hover = null"
          />

          <!-- Main gauche -->
          <path
            d="M38,240 Q34,248 32,254 Q30,260 34,262 Q40,264 48,256 L52,244 Z"
            fill="#2a2a2a" stroke="#555" stroke-width="1"
          />
          <!-- Main droite -->
          <path
            d="M262,240 Q266,248 268,254 Q270,260 266,262 Q260,264 252,256 L248,244 Z"
            fill="#2a2a2a" stroke="#555" stroke-width="1"
          />

          <!-- Quadriceps gauche -->
          <path
            d="M125,238 Q118,242 115,252 L108,295 Q106,315 108,328 Q110,338 118,340
               L134,340 Q140,338 142,328 Q144,315 142,295 L138,252 Q136,242 132,238 Z"
            :class="zoneClass('quadriceps')"
            @click="selectMuscle('quadriceps')"
            @mouseenter="hover = 'quadriceps'"
            @mouseleave="hover = null"
          />
          <!-- Quadriceps droit -->
          <path
            d="M168,238 Q162,242 160,252 L158,295 Q156,315 158,328 Q160,338 166,340
               L182,340 Q190,338 192,328 Q194,315 192,295 L186,252 Q184,242 178,238 Z"
            :class="zoneClass('quadriceps')"
            @click="selectMuscle('quadriceps')"
            @mouseenter="hover = 'quadriceps'"
            @mouseleave="hover = null"
          />

          <!-- Ischio-jambiers gauche -->
          <path
            d="M108,295 Q103,308 102,322 Q101,332 106,338 L118,340
               Q110,338 108,328 Q106,315 108,295 Z"
            :class="zoneClass('ischio-jambiers')"
            @click="selectMuscle('ischio-jambiers')"
            @mouseenter="hover = 'ischio-jambiers'"
            @mouseleave="hover = null"
          />
          <!-- Ischio-jambiers droit -->
          <path
            d="M192,295 Q197,308 198,322 Q199,332 194,338 L182,340
               Q190,338 192,328 Q194,315 192,295 Z"
            :class="zoneClass('ischio-jambiers')"
            @click="selectMuscle('ischio-jambiers')"
            @mouseenter="hover = 'ischio-jambiers'"
            @mouseleave="hover = null"
          />

          <!-- Genou gauche -->
          <path
            d="M114,338 Q110,346 110,354 Q110,362 116,366 L136,366 Q142,362 142,354 Q142,346 138,338 Z"
            :class="zoneClass('genou')"
            @click="selectMuscle('genou')"
            @mouseenter="hover = 'genou'"
            @mouseleave="hover = null"
          />
          <!-- Genou droit -->
          <path
            d="M162,338 Q158,346 158,354 Q158,362 164,366 L184,366 Q190,362 190,354 Q190,346 186,338 Z"
            :class="zoneClass('genou')"
            @click="selectMuscle('genou')"
            @mouseenter="hover = 'genou'"
            @mouseleave="hover = null"
          />

          <!-- Mollet gauche -->
          <path
            d="M116,366 Q112,376 110,393 Q108,413 112,433 Q114,443 118,446
               L134,446 Q138,443 140,433 Q144,413 142,393 Q140,376 136,366 Z"
            :class="zoneClass('mollet')"
            @click="selectMuscle('mollet')"
            @mouseenter="hover = 'mollet'"
            @mouseleave="hover = null"
          />
          <!-- Mollet droit -->
          <path
            d="M164,366 Q160,376 158,393 Q156,413 160,433 Q162,443 166,446
               L182,446 Q186,443 188,433 Q192,413 190,393 Q188,376 184,366 Z"
            :class="zoneClass('mollet')"
            @click="selectMuscle('mollet')"
            @mouseenter="hover = 'mollet'"
            @mouseleave="hover = null"
          />

          <!-- Cheville gauche -->
          <path
            d="M118,446 Q116,453 115,460 Q114,468 118,472 L134,472 Q138,468 137,460 Q136,453 134,446 Z"
            :class="zoneClass('cheville')"
            @click="selectMuscle('cheville')"
            @mouseenter="hover = 'cheville'"
            @mouseleave="hover = null"
          />
          <!-- Cheville droite -->
          <path
            d="M166,446 Q164,453 163,460 Q162,468 166,472 L182,472 Q186,468 185,460 Q184,453 182,446 Z"
            :class="zoneClass('cheville')"
            @click="selectMuscle('cheville')"
            @mouseenter="hover = 'cheville'"
            @mouseleave="hover = null"
          />

          <!-- Pied gauche -->
          <path
            d="M116,472 Q110,476 106,482 Q102,488 106,492 Q110,496 140,496 Q144,494 142,488 Q140,480 136,472 Z"
            fill="#2a2a2a" stroke="#555" stroke-width="1"
          />
          <!-- Pied droit -->
          <path
            d="M164,472 Q158,476 156,482 Q154,488 158,492 Q162,496 192,496 Q196,494 194,488 Q192,480 186,472 Z"
            fill="#2a2a2a" stroke="#555" stroke-width="1"
          />

          <!-- Label au survol -->
          <text
            v-if="hover"
            x="150" y="540"
            text-anchor="middle"
            class="fill-brand-light text-sm font-semibold"
            font-size="14"
          >
            {{ getMuscleLabel(hover) }}
          </text>
        </svg>
      </div>

      <div class="flex-1 min-w-0">
        <div v-if="!selected">
          <h2 class="text-xl font-semibold text-brand-light mb-4">Groupes musculaires</h2>
          <div class="grid gap-3">
            <button
              v-for="mg in muscleGroups"
              :key="mg.id"
              class="card flex items-center gap-4 text-left hover:border-brand-red transition-colors cursor-pointer"
              @click="selectMuscle(mg.id)"
            >
              <span class="text-2xl">{{ mg.icon }}</span>
              <div>
                <div class="text-brand-light font-semibold">{{ mg.label }}</div>
                <div class="text-brand-muted text-sm">{{ mg.description }}</div>
                <div class="text-brand-red text-xs mt-1">{{ countExercises(mg.id) }} exercice(s)</div>
              </div>
            </button>
          </div>
        </div>

        <div v-else>
          <button
            class="text-brand-muted hover:text-brand-light text-sm mb-4 flex items-center gap-1"
            @click="selected = null"
          >
            &larr; Retour aux groupes musculaires
          </button>
          <h2 class="text-xl font-semibold text-brand-light mb-1">
            {{ getMuscleLabel(selected) }}
          </h2>
          <p class="text-brand-muted text-sm mb-4">{{ getMuscleDescription(selected) }}</p>

          <div v-if="filteredExercises.length === 0" class="text-brand-muted">
            Aucun exercice pour ce groupe musculaire.
          </div>

          <div class="grid gap-4">
            <router-link
              v-for="ex in filteredExercises"
              :key="ex.id"
              :to="`/exercise/${ex.id}`"
              class="card hover:border-brand-red transition-colors block"
            >
              <div class="flex items-center justify-between mb-2">
                <span class="text-brand-light font-semibold">{{ ex.title }}</span>
                <span
                  class="badge text-xs"
                  :style="{ backgroundColor: getLevelColor(ex.level), color: '#fff' }"
                >
                  {{ getLevelLabel(ex.level) }}
                </span>
              </div>
              <p class="text-brand-muted text-sm">{{ ex.description }}</p>
              <div class="flex items-center gap-3 mt-2 text-xs text-brand-muted">
                <span>{{ ex.duration }} min</span>
                <span>{{ ex.sets }}</span>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { exercises, levels } from '../data/exercises.js'
import { muscleGroups } from '../data/muscleGroups.js'

const selected = ref(null)
const hover = ref(null)

const selectMuscle = (id) => {
  selected.value = id
}

const getMuscleLabel = (id) => {
  return muscleGroups.find(m => m.id === id)?.label || id
}

const getMuscleDescription = (id) => {
  return muscleGroups.find(m => m.id === id)?.description || ''
}

const getLevelColor = (levelId) => {
  return levels.find(l => l.id === levelId)?.color || '#888'
}

const getLevelLabel = (levelId) => {
  return levels.find(l => l.id === levelId)?.label || levelId
}

const countExercises = (muscleId) => {
  return exercises.filter(e => e.muscleGroups?.includes(muscleId)).length
}

const filteredExercises = computed(() => {
  if (!selected.value) return []
  return exercises.filter(e => e.muscleGroups?.includes(selected.value))
})

const zoneClass = (muscleId) => {
  const isSelected = selected.value === muscleId
  const isHovered = hover.value === muscleId
  const hasExercises = countExercises(muscleId) > 0

  if (!hasExercises) return 'fill-gray-700 stroke-gray-600 stroke-1 cursor-not-allowed opacity-40'
  if (isSelected) return 'fill-brand-red stroke-red-400 stroke-2 cursor-pointer drop-shadow-lg'
  if (isHovered) return 'fill-red-500/60 stroke-red-400 stroke-2 cursor-pointer'
  return 'fill-cyan-700/50 stroke-cyan-500/60 stroke-1 cursor-pointer hover:fill-red-500/40 transition-all'
}
</script>

<style scoped>
svg path {
  transition: fill 0.2s, stroke 0.2s;
}
.fill-brand-red {
  fill: #E63946;
}
</style>
