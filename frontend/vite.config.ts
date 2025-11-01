import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
<<<<<<< HEAD
    open: true,
  },
  define: {
    'process.env': process.env,   
  },
})

=======
    open: true
  }
})
>>>>>>> 996518641490e9264d5a93bfd853634fe014080a
