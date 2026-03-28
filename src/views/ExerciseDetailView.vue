<template>
  <div class="max-w-3xl mx-auto px-4 py-12" v-if="exercise">
    <!-- Retour -->
    <router-link to="/exercises" class="flex items-center gap-2 text-brand-muted hover:text-brand-light mb-8 transition-colors text-sm">
      ← Retour aux exercices
    </router-link>

    <!-- Header -->
    <div class="card mb-6 relative overflow-hidden">
      <div class="absolute top-0 right-0 w-48 h-48 opacity-5 rounded-full -translate-y-1/4 translate-x-1/4 pointer-events-none"
           :style="{ backgroundColor: categoryColor }" />
      <div class="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div class="flex items-center gap-3 mb-3">
            <span class="text-4xl">{{ categoryIcon }}</span>
            <span class="text-brand-muted text-sm">{{ categoryLabel }}</span>
          </div>
          <h1 class="text-3xl font-extrabold text-brand-light mb-2">{{ exercise.title }}</h1>
          <p class="text-brand-muted">{{ exercise.description }}</p>
        </div>
        <div class="flex flex-col gap-2 items-end">
          <span class="badge bg-brand-surface text-brand-light text-sm">⏱ {{ exercise.duration }} min</span>
          <span class="badge text-sm" :style="{ backgroundColor: levelColor + '22', color: levelColor }">
            {{ levelLabel }}
          </span>
        </div>
      </div>
    </div>

    <!-- Timer -->
    <div class="card mb-6 text-center">
      <p class="text-brand-muted text-sm mb-3 uppercase tracking-widest font-semibold">Chronomètre</p>
      <div class="text-6xl font-extrabold text-brand-light tabular-nums mb-6">
        {{ timerDisplay }}
      </div>
      <div class="flex gap-3 justify-center flex-wrap">
        <button @click="toggleTimer" class="btn-primary min-w-[120px]">
          {{ running ? '⏸ Pause' : (elapsed > 0 ? '▶ Reprendre' : '▶ Démarrer') }}
        </button>
        <button @click="resetTimer" class="btn-secondary min-w-[100px]">
          ↺ Reset
        </button>
      </div>
    </div>

    <!-- Instructions -->
    <div class="card mb-6">
      <h2 class="text-xl font-bold mb-5 flex items-center gap-2">
        <span class="w-1 h-6 bg-brand-red rounded-full inline-block" />
        Instructions
      </h2>
      <ol class="space-y-4">
        <li
          v-for="(step, i) in exercise.instructions"
          :key="i"
          class="flex gap-4 items-start"
        >
          <span class="flex-shrink-0 w-7 h-7 bg-brand-red text-white text-sm font-bold rounded-full flex items-center justify-center">
            {{ i + 1 }}
          </span>
          <span class="text-brand-light leading-relaxed">{{ step }}</span>
        </li>
      </ol>
    </div>

    <!-- Vidéos pros -->
    <YouTubePlayer
      :videos="youtubeState.videos"
      :loading="youtubeState.status === 'loading'"
      :error="youtubeState.status === 'error' ? youtubeState.error : null"
      @retry="fetchVideos(exercise.id, exercise.youtubeQuery, true)"
    />

    <!-- Tips + Objectif -->
    <div class="grid md:grid-cols-2 gap-4 mb-6">
      <div class="card border-l-4 border-brand-orange">
        <h3 class="font-bold text-brand-orange mb-2 flex items-center gap-2">💡 Conseil pro</h3>
        <p class="text-brand-muted text-sm leading-relaxed">{{ exercise.tips }}</p>
      </div>
      <div class="card border-l-4 border-green-500">
        <h3 class="font-bold text-green-400 mb-2 flex items-center gap-2">🎯 Objectif</h3>
        <p class="text-brand-muted text-sm leading-relaxed">{{ exercise.objective }}</p>
      </div>
    </div>

    <!-- Volume -->
    <div class="card mb-8 flex items-center gap-4">
      <div class="w-12 h-12 bg-brand-surface rounded-xl flex items-center justify-center text-2xl flex-shrink-0">🔁</div>
      <div>
        <p class="text-brand-muted text-xs uppercase tracking-widest mb-1">Volume d'entraînement</p>
        <p class="text-brand-light font-semibold">{{ exercise.sets }}</p>
      </div>
    </div>

    <!-- Marquer comme fait -->
    <button
      @click="toggleDone(exercise.id)"
      :class="[
        'w-full py-4 rounded-2xl font-bold text-lg transition-all duration-200',
        isDone(exercise.id)
          ? 'bg-green-500 bg-opacity-20 border-2 border-green-500 text-green-400 hover:bg-opacity-30'
          : 'btn-primary',
      ]"
    >
      {{ isDone(exercise.id) ? '✓ Exercice complété !' : 'Marquer comme terminé' }}
    </button>
  </div>

  <div v-else class="text-center py-32 text-brand-muted">
    <div class="text-5xl mb-4">🏓</div>
    <p>Exercice introuvable.</p>
    <router-link to="/exercises" class="btn-primary inline-block mt-6">Voir tous les exercices</router-link>
  </div>
</template>

<script setup>
import { ref, computed, watchEffect, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { exercises, categories, levels } from '../data/exercises.js'
import { useProgress } from '../composables/useProgress.js'
import { useYouTube } from '../composables/useYouTube.js'
import YouTubePlayer from '../components/YouTubePlayer.vue'

const route = useRoute()
const { isDone, toggleDone } = useProgress()
const { getState, fetchVideos } = useYouTube()

const exercise = computed(() => exercises.find(e => e.id === Number(route.params.id)))

const categoryIcon = computed(() => categories.find(c => c.id === exercise.value?.category)?.icon ?? '🏓')
const categoryLabel = computed(() => categories.find(c => c.id === exercise.value?.category)?.label ?? '')
const categoryColor = computed(() => categories.find(c => c.id === exercise.value?.category)?.color ?? '#888')
const levelColor = computed(() => levels.find(l => l.id === exercise.value?.level)?.color ?? '#888')
const levelLabel = computed(() => levels.find(l => l.id === exercise.value?.level)?.label ?? '')

// Déclenche le fetch dès que l'exercice est résolu (idempotent via cache)
watchEffect(() => {
  if (exercise.value) {
    fetchVideos(exercise.value.id, exercise.value.youtubeQuery)
  }
})

const youtubeState = computed(() => {
  if (!exercise.value) return { status: 'idle', videos: [], error: null }
  return getState(exercise.value.id)
})

// Timer
const elapsed = ref(0)
const running = ref(false)
let interval = null

const timerDisplay = computed(() => {
  const m = Math.floor(elapsed.value / 60).toString().padStart(2, '0')
  const s = (elapsed.value % 60).toString().padStart(2, '0')
  return `${m}:${s}`
})

const toggleTimer = () => {
  if (running.value) {
    clearInterval(interval)
    running.value = false
  } else {
    running.value = true
    interval = setInterval(() => { elapsed.value++ }, 1000)
  }
}

const resetTimer = () => {
  clearInterval(interval)
  running.value = false
  elapsed.value = 0
}

onUnmounted(() => clearInterval(interval))
</script>
