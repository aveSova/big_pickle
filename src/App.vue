<script setup>
import AppSidebar from './components/AppSidebar.vue'
import MobileTabBar from './components/MobileTabBar.vue'
import HomeView from './views/HomeView.vue'

// Корневой каркас Haven (ТЗ §2).
// Desktop (>=1440px): сайдбар 260px + контент справа.
// Tablet/Mobile (<1440px): сайдбар скрыт, снизу фиксированный таб-бар.
// Карточки устройств не реализуются на этом этапе.
</script>

<template>
  <div class="app-shell">
    <!-- Сайдбар показывается только на desktop (>=1440px) по ТЗ §2. -->
    <AppSidebar class="app-sidebar" />

    <main class="app-main">
      <!-- Контентная колонка: отступ слева от сайдбара 32px на desktop (ТЗ §2). -->
      <div class="content">
        <HomeView />
      </div>
    </main>

    <!-- Мобильный/планшетный таб-бар (фиксированный, 64px) по ТЗ §2. -->
    <MobileTabBar class="app-tabbar" />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  background: var(--color-bg);
  display: flex;
  align-items: stretch;
}

.app-main {
  flex: 1 1 auto;
  min-width: 0;
  /* ТЗ §2: отступ слева от сайдбара 32px, общий вертикальный ритм 32px. */
  padding: 32px 32px 32px 32px;
}

.content {
  width: 100%;
  max-width: 1120px; /* 4 колонки * 256px + 3 зазора * 24px + небольшой запас (ТЗ §2) */
  margin: 0 auto;
}

/* Desktop (>=1440px): сайдбар виден, таб-бар скрыт. */
.app-tabbar {
  display: none;
}

/* Tablet (<1440px) и Mobile (<768px): сайдбар скрыт, таб-бар фиксированный внизу. */
@media (max-width: 1439px) {
  .app-sidebar {
    display: none;
  }

  .app-tabbar {
    display: grid;
  }

  .app-main {
    /* ТЗ §2: отступы 16px по бокам на mobile; снизу место под таб-бар 64px + отступ. */
    padding: 24px 24px 88px 24px;
  }

  .content {
    max-width: none;
  }
}

@media (max-width: 767px) {
  .app-main {
    /* ТЗ §2 mobile: 16px отступы по бокам. */
    padding: 16px 16px 88px 16px;
  }
}
</style>
