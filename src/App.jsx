import Layout from './components/Layout'
import AppRouter from './pages/routes/router'
import './App.css'

function App() {
  return (
    <Layout>
      <div className="w-full h-full">
        <AppRouter />
      </div>
    </Layout>
  )
}

export default App