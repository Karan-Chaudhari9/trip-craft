import Navbar from './Navbar'
import Footer from './Footer'

function Layout({ children }) {
  return (
    <div className="min-h-screen w-full max-w-none flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
