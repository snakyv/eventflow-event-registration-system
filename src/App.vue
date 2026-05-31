<template>
  <div class="app-shell">
    <header class="header">
      <RouterLink to="/" class="logo">
        <span class="logo-mark">E</span>
        <span>EventFlow</span>
      </RouterLink>

      <nav class="nav">
        <RouterLink to="/">Події</RouterLink>
        <RouterLink to="/admin">Адміністрування</RouterLink>
      </nav>
    </header>

    <main class="main">
      <RouterView />
    </main>

    <footer class="footer">
      Fullstack SPA система керування подіями та реєстрацією учасників
    </footer>
  </div>
</template>
