import Navigation from './components/Navigation'
import Header from './components/Header'
import Experience from './components/Experience'
import Education from './components/Education'
import Community from './components/Community'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navigation />
      <Header />
      <main>
        <Experience />
        <Education />
        <Community />
      </main>
      <Footer />
    </div>
  )
}

export default App
