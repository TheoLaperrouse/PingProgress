<template>
  <div class="card mb-6">
    <!-- Header -->
    <h2 class="text-xl font-bold mb-5 flex items-center gap-2">
      <span class="w-1 h-6 bg-brand-red rounded-full inline-block" />
      Voir en action
    </h2>

    <!-- LOADING -->
    <template v-if="loading">
      <div class="w-full aspect-video rounded-xl bg-brand-surface animate-pulse mb-4" />
      <div class="h-4 bg-brand-surface rounded animate-pulse w-2/3 mb-2" />
      <div class="h-3 bg-brand-surface rounded animate-pulse w-1/3" />
    </template>

    <!-- ERROR -->
    <template v-else-if="error">
      <div class="flex flex-col items-center justify-center py-10 text-center gap-4">
        <div class="text-4xl">📡</div>
        <p class="text-brand-muted text-sm">Impossible de charger les vidéos.<br />
          <span class="text-xs opacity-70">{{ error }}</span>
        </p>
        <button @click="$emit('retry')" class="btn-secondary text-sm px-4 py-2">
          ↺ Réessayer
        </button>
      </div>
    </template>

    <!-- EMPTY -->
    <template v-else-if="!loading && videos.length === 0">
      <div class="flex flex-col items-center justify-center py-10 text-center gap-3">
        <div class="text-4xl">🔍</div>
        <p class="text-brand-muted text-sm">Aucune vidéo trouvée pour cet exercice.</p>
      </div>
    </template>

    <!-- SUCCESS -->
    <template v-else>
      <!-- Iframe principal 16:9 -->
      <div class="relative w-full aspect-video rounded-xl overflow-hidden mb-4 bg-black">
        <iframe
          :key="videos[selectedIndex].videoId"
          :src="`https://www.youtube.com/embed/${videos[selectedIndex].videoId}?rel=0&modestbranding=1`"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          class="absolute inset-0 w-full h-full border-0"
        />
      </div>

      <!-- Titre + chaîne -->
      <p class="text-brand-light font-semibold text-sm leading-snug mb-1 line-clamp-2">
        {{ videos[selectedIndex].title }}
      </p>
      <p class="text-brand-muted text-xs mb-4">{{ videos[selectedIndex].channelTitle }}</p>

      <!-- Sélecteur thumbnails (si plus d'1 résultat) -->
      <div v-if="videos.length > 1" class="flex gap-3">
        <button
          v-for="(v, i) in videos"
          :key="v.videoId"
          @click="selectedIndex = i"
          :class="[
            'relative flex-1 rounded-lg overflow-hidden border-2 transition-all duration-150',
            i === selectedIndex
              ? 'border-brand-red opacity-100'
              : 'border-brand-border opacity-50 hover:opacity-80',
          ]"
          style="aspect-ratio: 16/9"
        >
          <img :src="v.thumbnail" :alt="v.title" class="w-full h-full object-cover" loading="lazy" />
          <div class="absolute inset-0 flex items-center justify-center bg-black/30">
            <div
              :class="[
                'w-7 h-7 rounded-full flex items-center justify-center text-xs transition-all',
                i === selectedIndex ? 'bg-brand-red' : 'bg-black/60',
              ]"
            >
              ▶
            </div>
          </div>
          <div
            v-if="i === selectedIndex"
            class="absolute bottom-1 right-1 bg-brand-red text-white text-xs px-1.5 py-0.5 rounded font-bold"
          >
            EN COURS
          </div>
        </button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  videos: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  error: { type: String, default: null },
})

defineEmits(['retry'])

const selectedIndex = ref(0)

// Reset la sélection quand on change d'exercice (nouvelles vidéos)
watch(() => props.videos, () => {
  selectedIndex.value = 0
})
</script>
