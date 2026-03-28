import { reactive } from 'vue'

const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3/search'

// Cache module-level réactif — partagé entre toutes les instances (même pattern que useProgress)
// Clé : exerciseId (number), valeur : { status, videos, error }
const cache = reactive({})

function initState(id) {
  if (!cache[id]) {
    cache[id] = { status: 'idle', videos: [], error: null }
  }
}

export function useYouTube() {
  function getState(id) {
    initState(id)
    return cache[id]
  }

  async function fetchVideos(id, query, force = false) {
    initState(id)

    // Idempotent : ne re-fetch pas sauf si force=true
    if (!force && (cache[id].status === 'loading' || cache[id].status === 'success')) return

    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY
    if (!apiKey || apiKey === 'your_youtube_api_key_here') {
      console.warn('[PingProgress] VITE_YOUTUBE_API_KEY non configurée dans .env')
      cache[id].status = 'error'
      cache[id].error = 'Clé API YouTube non configurée.'
      return
    }

    cache[id].status = 'loading'
    cache[id].error = null

    const params = new URLSearchParams({
      part: 'snippet',
      q: query,
      type: 'video',
      maxResults: '3',
      key: apiKey,
    })

    try {
      const response = await fetch(`${YOUTUBE_API_BASE}?${params}`)

      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body?.error?.message ?? `HTTP ${response.status}`)
      }

      const data = await response.json()

      cache[id].videos = (data.items ?? []).map((item) => ({
        videoId: item.id.videoId,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails?.medium?.url ?? item.snippet.thumbnails?.default?.url,
        channelTitle: item.snippet.channelTitle,
      }))
      cache[id].status = 'success'
    } catch (err) {
      cache[id].status = 'error'
      cache[id].error = err.message ?? 'Erreur inconnue'
    }
  }

  return { getState, fetchVideos }
}
