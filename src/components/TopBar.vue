<script setup>
import ScenarioChips from './ScenarioChips.vue'

// Верхняя панель (ТЗ §2): чипы слева; справа статус подключения, аватар, погода.
// Тексты дословно: "Home connected", "21° outside · Partly cloudy".
</script>

<template>
  <header class="top-bar">
    <!-- Мобильный бренд (ТЗ §2 mobile): "Haven" 18px/700 + "Maple House" 11px. -->
    <div class="mobile-brand" aria-label="Haven, Maple House">
      <span class="mobile-brand-name">Haven</span>
      <span class="mobile-brand-house">Maple House</span>
    </div>

    <!-- Чипы сценариев: на desktop слева в строке, на mobile — отдельной строкой со скроллом. -->
    <div class="top-bar-chips">
      <ScenarioChips />
    </div>

    <!-- Правая часть: статус + аватар (и погода на desktop/tablet). -->
    <div class="top-bar-right">
      <div class="status-block">
        <div class="connection">
          <!-- ТЗ §2: точка синяя + "Home connected" (13px). -->
          <span class="status-dot" aria-hidden="true"></span>
          <span class="connection-text">Home connected</span>
        </div>
        <!-- ТЗ §2: "21° outside · Partly cloudy" (13px/#9CA3AF). На mobile скрываем для компактности топ-бара. -->
        <p class="weather">21° outside · Partly cloudy</p>
      </div>

      <!-- ТЗ §2: аватар 40px (круг) на desktop/tablet; 32px на mobile. -->
      <div class="avatar" aria-label="User avatar" role="img">
        <span class="avatar-initial">A</span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.top-bar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.mobile-brand {
  display: none;
}

.top-bar-chips {
  flex: 1 1 auto;
  min-width: 0;
}

.top-bar-right {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  flex-shrink: 0;
}

.status-block {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  padding-top: 4px;
}

.connection {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.status-dot {
  /* ТЗ §2: точка синяя */
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-blue);
  flex-shrink: 0;
}

.connection-text {
  /* ТЗ §2: "Home connected" 13px */
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
}

.weather {
  /* ТЗ §2: "21° outside · Partly cloudy" 13px/#9CA3AF */
  font-size: 13px;
  font-weight: 400;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.avatar {
  /* ТЗ §2: аватар 40px круг */
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ECEEF3;
  box-shadow: var(--shadow-convex);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-initial {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-muted);
}

/* Tablet (768px): сайдбара нет, логотип слева + статус/аватар справа (ТЗ §2). */
@media (max-width: 1439px) {
  .top-bar {
    flex-wrap: wrap;
    align-items: center;
  }

  .mobile-brand {
    display: flex;
    flex-direction: column;
    gap: 2px;
    order: 1;
  }

  .mobile-brand-name {
    /* ТЗ §2 mobile: "Haven" 18px/700 */
    font-size: 18px;
    font-weight: 700;
    line-height: 1.2;
    color: var(--color-text);
  }

  .mobile-brand-house {
    /* ТЗ §2 mobile: "Maple House" 11px */
    font-size: 11px;
    font-weight: 400;
    color: var(--color-text-muted);
  }

  .top-bar-right {
    order: 2;
    margin-left: auto;
    align-items: center;
  }

  .top-bar-chips {
    order: 3;
    width: 100%;
    flex-basis: 100%;
  }
}

/* Mobile (375px): аватар 32px, погода скрыта из топ-бара для плотности. */
@media (max-width: 767px) {
  .top-bar {
    margin-bottom: 16px;
    gap: 12px;
  }

  .avatar {
    /* ТЗ §2 mobile: аватар 32px */
    width: 32px;
    height: 32px;
  }

  .avatar-initial {
    font-size: 12px;
  }

  .status-block {
    padding-top: 0;
  }

  .weather {
    display: none;
  }

  .connection-text {
    font-size: 12px;
  }
}
</style>
