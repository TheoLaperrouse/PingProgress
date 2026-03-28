<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden py-24 px-4">
      <!-- Background glow -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-red opacity-5 rounded-full blur-3xl pointer-events-none" />

      <div class="max-w-5xl mx-auto text-center relative">
        <div class="inline-flex items-center gap-2 bg-brand-surface border border-brand-border text-brand-muted text-sm px-4 py-2 rounded-full mb-8">
          <span class="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
          Ton coach d'entraînement personnel
        </div>

        <h1 class="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Progresse au<br />
          <span class="bg-gradient-brand bg-clip-text text-transparent">Tennis de Table</span>
        </h1>

        <p class="text-brand-muted text-lg md:text-xl max-w-2xl mx-auto mb-10">
          20 exercices ciblés pour améliorer ton service, ton attaque, ta défense
          et ton mental. Suis ta progression, un entraînement à la fois.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/exercises" class="btn-primary text-center text-lg px-8 py-4">
            Commencer l'entraînement →
          </router-link>
          <router-link to="/progress" class="btn-secondary text-center text-lg px-8 py-4">
            Voir ma progression
          </router-link>
        </div>
      </div>
    </section>

    <!-- Stats rapides -->
    <section class="max-w-5xl mx-auto px-4 pb-16">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <StatCard v-for="stat in stats" :key="stat.label" v-bind="stat" />
      </div>

      <!-- Catégories -->
      <h2 class="text-2xl font-bold mb-6">Explore par catégorie</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <router-link
          v-for="cat in categories"
          :key="cat.id"
          :to="`/exercises?category=${cat.id}`"
          class="card group hover:border-brand-red transition-colors duration-200 cursor-pointer"
        >
          <div class="text-4xl mb-3">{{ cat.icon }}</div>
          <div class="font-semibold text-brand-light group-hover:text-white">{{ cat.label }}</div>
          <div class="text-brand-muted text-sm mt-1">{{ countByCategory(cat.id) }} exercices</div>
        </router-link>
      </div>
    </section>

    <!-- Exercice du jour -->
    <section class="max-w-5xl mx-auto px-4 pb-24">
      <div class="card border-brand-red relative overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-brand-red opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div class="flex items-center gap-3 mb-6">
          <span class="text-brand-red font-bold text-sm uppercase tracking-widest">Exercice du jour</span>
          <span class="w-16 h-px bg-brand-red opacity-30" />
        </div>
        <h3 class="text-2xl font-bold mb-2">{{ dailyExercise.title }}</h3>
        <p class="text-brand-muted mb-6">{{ dailyExercise.description }}</p>
        <div class="flex items-center gap-4 mb-6">
          <span class="badge bg-brand-surface text-brand-light">{{ dailyExercise.duration }} min</span>
          <span class="badge" :style="{ backgroundColor: levelColor(dailyExercise.level) + '22', color: levelColor(dailyExercise.level) }">
            {{ levelLabel(dailyExercise.level) }}
          </span>
        </div>
        <router-link :to="`/exercise/${dailyExercise.id}`" class="btn-primary inline-block">
          Démarrer cet exercice →
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { exercises, categories, levels } from '../data/exercises.js'
import StatCard from '../components/StatCard.vue'

const stats = [
  { value: '20', label: 'Exercices', icon: '🏓' },
  { value: '6', label: 'Catégories', icon: '🎯' },
  { value: '3', label: 'Niveaux', icon: '📈' },
  { value: '∞', label: 'Progression', icon: '🚀' },
]

const countByCategory = (id) => exercises.filter(e => e.category === id).length

const levelColor = (lvl) => levels.find(l => l.id === lvl)?.color ?? '#888'
const levelLabel = (lvl) => levels.find(l => l.id === lvl)?.label ?? lvl

// Exercice du jour : rotation selon le jour de l'année
const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000)
const dailyExercise = computed(() => exercises[dayOfYear % exercises.length])


</script>
