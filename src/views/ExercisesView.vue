<template>
  <div class="max-w-5xl mx-auto px-4 py-12">
    <h1 class="text-4xl font-extrabold mb-2">Tous les exercices</h1>
    <p class="text-brand-muted mb-10">Filtre par catégorie et niveau pour cibler ton entraînement.</p>

    <!-- Filtres -->
    <div class="flex flex-wrap gap-3 mb-6">
      <button
        v-for="cat in [{ id: null, label: 'Tous', icon: '🔥' }, ...categories]"
        :key="cat.id"
        @click="selectedCategory = cat.id"
        :class="[
          'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150',
          selectedCategory === cat.id
            ? 'bg-brand-red border-brand-red text-white'
            : 'border-brand-border text-brand-muted hover:border-brand-red hover:text-brand-red',
        ]"
      >
        <span>{{ cat.icon }}</span>
        <span>{{ cat.label }}</span>
      </button>
    </div>

    <div class="flex flex-wrap gap-3 mb-10">
      <button
        v-for="lvl in [{ id: null, label: 'Tous niveaux' }, ...levels]"
        :key="lvl.id"
        @click="selectedLevel = lvl.id"
        :class="[
          'px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150',
          selectedLevel === lvl.id
            ? 'bg-brand-orange border-brand-orange text-white'
            : 'border-brand-border text-brand-muted hover:border-brand-orange hover:text-brand-orange',
        ]"
      >
        {{ lvl.label }}
      </button>
    </div>

    <!-- Résultats -->
    <div class="text-brand-muted text-sm mb-6">
      {{ filtered.length }} exercice{{ filtered.length > 1 ? 's' : '' }} trouvé{{ filtered.length > 1 ? 's' : '' }}
    </div>

    <div class="grid md:grid-cols-2 gap-4">
      <router-link
        v-for="ex in filtered"
        :key="ex.id"
        :to="`/exercise/${ex.id}`"
        class="card group hover:border-brand-red transition-colors duration-200 cursor-pointer block"
      >
        <div class="flex items-start justify-between mb-3">
          <div class="text-2xl">{{ categoryIcon(ex.category) }}</div>
          <div class="flex gap-2 items-center">
            <span class="badge bg-brand-surface text-brand-muted">{{ ex.duration }} min</span>
            <span
              class="badge"
              :style="{ backgroundColor: levelColor(ex.level) + '22', color: levelColor(ex.level) }"
            >
              {{ levelLabel(ex.level) }}
            </span>
          </div>
        </div>

        <h3 class="font-bold text-lg text-brand-light group-hover:text-white mb-1">{{ ex.title }}</h3>
        <p class="text-brand-muted text-sm line-clamp-2">{{ ex.description }}</p>

        <div class="mt-4 flex items-center justify-between">
          <span class="text-xs text-brand-muted">{{ ex.sets }}</span>
          <div class="flex items-center gap-1 text-brand-red text-sm font-medium">
            <span v-if="isDone(ex.id)" class="text-green-400">✓ Fait</span>
            <span v-else>Démarrer →</span>
          </div>
        </div>
      </router-link>
    </div>

    <div v-if="filtered.length === 0" class="text-center py-20 text-brand-muted">
      <div class="text-5xl mb-4">🔍</div>
      <p>Aucun exercice pour cette sélection.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { exercises, categories, levels } from '../data/exercises.js'
import { useProgress } from '../composables/useProgress.js'

const route = useRoute()
const { isDone } = useProgress()

const selectedCategory = ref(null)
const selectedLevel = ref(null)

onMounted(() => {
  if (route.query.category) selectedCategory.value = route.query.category
})

watch(() => route.query.category, (val) => {
  selectedCategory.value = val || null
})

const filtered = computed(() => exercises.filter(ex => {
  const catOk = !selectedCategory.value || ex.category === selectedCategory.value
  const lvlOk = !selectedLevel.value || ex.level === selectedLevel.value
  return catOk && lvlOk
}))

const categoryIcon = (id) => categories.find(c => c.id === id)?.icon ?? '🏓'
const levelColor = (lvl) => levels.find(l => l.id === lvl)?.color ?? '#888'
const levelLabel = (lvl) => levels.find(l => l.id === lvl)?.label ?? lvl
</script>
