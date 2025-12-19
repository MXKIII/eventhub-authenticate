import './App.css'
import { Layout } from './modules/app/components/Layout'
import { AppWrapper } from "./modules/app/components/AppWrapper"
import { AuthProvider } from './modules/user/hooks/useAuth'

function App() {


  return (
    <AuthProvider>
    <AppWrapper>
      <Layout>
        
      </Layout>
    </AppWrapper>
    </AuthProvider>
  )
}

export default App
