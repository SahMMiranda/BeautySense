@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-fraunces: "Fraunces", serif;
  --font-jakarta: "Plus Jakarta Sans", sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background: #fafafb;
  color: #2b2733;
}

/* Alto contraste (ativado via classe .contrast no <html>) */
.contrast body {
  background: #0a0a0c;
  color: #ffffff;
}

/* Modo simplificado: reduz/zera animações para quem prefere menos estímulo visual */
.simplified * {
  animation-duration: 0.001ms !important;
  transition-duration: 0.001ms !important;
}

/* Respeita a preferência do sistema operacional */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}

:focus-visible {
  outline: 3px solid #6d4fc2;
  outline-offset: 2px;
  border-radius: 4px;
}
