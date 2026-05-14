<template>
  <main class="page-content">
    <div class="page-container">
      <div class="not-found">
        <div class="not-found-code">404</div>
        <h1 class="not-found-title">Página não encontrada</h1>
        <p class="not-found-desc">A página que você está procurando não existe ou foi movida.</p>
        <RouterLink to="/" class="btn btn-primary">Voltar ao Dashboard</RouterLink>
      </div>
    </div>
  </main>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 80px 24px;
  text-align: center;
}

.not-found-code {
  font-size: 7rem;
  font-weight: 800;
  color: var(--primary);
  opacity: 0.3;
  line-height: 1;
  letter-spacing: -0.05em;
}

.not-found-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text);
}

.not-found-desc {
  color: var(--text-2);
  max-width: 320px;
  font-size: 0.95rem;
}
</style>
