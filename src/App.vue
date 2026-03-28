<template>
  <div class="min-h-screen bg-brand-dark flex flex-col">
    <!-- Navbar -->
    <nav class="sticky top-0 z-50 bg-brand-darker border-b border-brand-border">
      <div class="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">
        <router-link to="/" class="flex items-center gap-2 group">
          <span class="text-2xl">🏓</span>
          <span class="font-bold text-lg tracking-tight">
            <span class="text-brand-red">Ping</span><span class="text-brand-light">Progress</span>
          </span>
        </router-link>
        <div class="flex items-center gap-1">
          <NavLink to="/" label="Accueil" />
          <NavLink to="/exercises" label="Exercices" />
          <NavLink to="/progress" label="Ma progression" />
        </div>
      </div>
    </nav>

    <!-- Page -->
    <main class="flex-1">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="border-t border-brand-border text-center text-brand-muted text-sm py-4">
      PingProgress — Progresser, c'est une décision.
    </footer>
  </div>
</template>

<script setup>
import { defineComponent, h } from 'vue'
import { RouterLink, useLink } from 'vue-router'

const NavLink = defineComponent({
  props: ['to', 'label'],
  setup(props) {
    const { isActive } = useLink({ to: props.to })
    return () => h(
      RouterLink,
      {
        to: props.to,
        class: [
          'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150',
          isActive.value
            ? 'bg-brand-red text-white'
            : 'text-brand-muted hover:text-brand-light hover:bg-brand-surface',
        ],
      },
      () => props.label
    )
  },
})
</script>
