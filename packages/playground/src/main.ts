import { createApp } from "vue";

// Goose's Tailwind theme tokens (--color-surface-*, --color-goose, …) that
// its components style themselves with. Imported before ./style.css so the
// playground's own rules still win on equal specificity.
import "@goose/assets/fonts.css";
import "@goose/assets/main.css";
import App from "./App.vue";
import "./style.css";

createApp(App).mount("#app");
