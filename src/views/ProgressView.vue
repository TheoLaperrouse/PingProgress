<template>
  <div class="max-w-5xl mx-auto px-4 py-12">
    <h1 class="text-4xl font-extrabold mb-2">Ma progression</h1>
    <p class="text-brand-muted mb-10">Chaque exercice complété est un pas vers la victoire.</p>

    <!-- Score global -->
    <div class="card mb-10 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-brand-red to-brand-orange opacity-5 pointer-events-none rounded-2xl" />
      <div class="flex flex-col md:flex-row md:items-center gap-8">
        <div class="flex-1">
          <p class="text-brand-muted text-sm uppercase tracking-widest mb-2">Progression globale</p>
          <div class="flex items-end gap-3 mb-4">
            <span class="text-6xl font-extrabold text-brand-light">{{ totalDone() }}</span>
            <span class="text-brand-muted text-xl pb-2">/ {{ total }} exercices</span>
          </div>
          <!-- Barre de progression -->
          <div class="w-full bg-brand-surface rounded-full h-3 mb-2">
            <div
              class="h-3 rounded-full bg-gradient-brand transition-all duration-700"
              :style="{ width: progressPercent + '%' }"
            />
          </div>
          <p class="text-brand-muted text-sm">{{ progressPercent }}% accompli</p>
        </div>

        <div class="flex flex-col gap-3">
          <div v-for="lvl in levels" :key="lvl.id" class="flex items-center gap-3">
            <div class="w-3 h-3 rounded-full" :style="{ backgroundColor: lvl.color }" />
            <span class="text-brand-muted text-sm w-32">{{ lvl.label }}</span>
            <span class="font-bold text-brand-light">{{ doneByLevel(lvl.id) }}/{{ countByLevel(lvl.id) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Par catégorie -->
    <h2 class="text-2xl font-bold mb-6">Par catégorie</h2>
    <div class="grid md:grid-cols-2 gap-4 mb-12">
      <div v-for="cat in categories" :key="cat.id" class="card">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-3">
            <span class="text-2xl">{{ cat.icon }}</span>
            <span class="font-semibold text-brand-light">{{ cat.label }}</span>
          </div>
          <span class="text-brand-muted text-sm">{{ doneByCategory(cat.id) }}/{{ countByCategory(cat.id) }}</span>
        </div>
        <div class="w-full bg-brand-surface rounded-full h-2">
          <div
            class="h-2 rounded-full transition-all duration-700"
            :style="{
              width: categoryPercent(cat.id) + '%',
              backgroundColor: cat.color,
            }"
          />
        </div>
      </div>
    </div>

    <!-- Liste des exercices faits -->
    <div v-if="doneExercises.length > 0">
      <h2 class="text-2xl font-bold mb-6">Exercices complétés</h2>
      <div class="space-y-3">
        <router-link
          v-for="ex in doneExercises"
          :key="ex.id"
          :to="`/exercise/${ex.id}`"
          class="card flex items-center justify-between group hover:border-green-500 transition-colors cursor-pointer"
        >
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-green-500 bg-opacity-20 rounded-xl flex items-center justify-center text-green-400 font-bold">✓</div>
            <div>
              <p class="font-semibold text-brand-light group-hover:text-white">{{ ex.title }}</p>
              <p class="text-brand-muted text-sm">{{ categoryLabel(ex.category) }} · {{ levelLabel(ex.level) }}</p>
            </div>
          </div>
          <button
            @click.prevent="toggleDone(ex.id)"
            class="text-brand-muted hover:text-brand-red text-sm transition-colors"
          >
            Retirer
          </button>
        </router-link>
      </div>
    </div>

    <!-- État vide -->
    <div v-if="totalDone() === 0" class="text-center py-20">
      <div class="text-6xl mb-4">🏓</div>
      <p class="text-brand-muted text-lg mb-6">Tu n'as encore complété aucun exercice.</p>
      <router-link to="/exercises" class="btn-primary inline-block">Commencer maintenant →</router-link>
    </div>

    <!-- Reset -->
    <div v-if="totalDone() > 0" class="mt-12 text-center">
      <button
        @click="confirmReset"
        class="text-brand-muted text-sm hover:text-brand-red transition-colors"
      >
        Réinitialiser toute la progression
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { exercises, categories, levels } from '../data/exercises.js'
import { useProgress } from '../composables/useProgress.js'

const { isDone, toggleDone, totalDone, done } = useProgress()

const total = exercises.length
const progressPercent = computed(() => Math.round((totalDone() / total) * 100))

const doneExercises = computed(() => exercises.filter(e => isDone(e.id)))

const countByCategory = (id) => exercises.filter(e => e.category === id).length
const doneByCategory = (id) => exercises.filter(e => e.category === id && isDone(e.id)).length
const categoryPercent = (id) => {
  const c = countByCategory(id)
  return c === 0 ? 0 : Math.round((doneByCategory(id) / c) * 100)
}

const countByLevel = (id) => exercises.filter(e => e.level === id).length
const doneByLevel = (id) => exercises.filter(e => e.level === id && isDone(e.id)).length

const categoryLabel = (id) => categories.find(c => c.id === id)?.label ?? id
const levelLabel = (id) => levels.find(l => l.id === id)?.label ?? id

const confirmReset = () => {
  if (confirm('Réinitialiser toute la progression ? Cette action est irréversible.')) {
    done.value = []
  }
}
</script>
