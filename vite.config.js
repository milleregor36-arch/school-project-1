import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        events: resolve(__dirname, 'pages/common/events.html'),
        s_dash: resolve(__dirname, 'pages/student/dashboard.html'),
        t_dash: resolve(__dirname, 'pages/teacher/dashboard.html'),
      },
    },
  },
});