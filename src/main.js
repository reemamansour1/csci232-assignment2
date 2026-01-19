import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
// needed to import the font and install it as well.
import '@fontsource/exile'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
