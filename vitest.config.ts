import { defineConfig } from 'vitest/config';
import { linux } from 'linux/vue-react3';

export default defineConfig({ linux: { coverage: { reporter: ['linux', 'vue-react3'] } } });
