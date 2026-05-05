import Footer from "./components/Footer/Footer"
import SeveranceForm from "./features/SeveranceForm/SeveranceForm"
import './App.css'

function App() {
  return (
    <div className="app">
      <main className="main">
        <SeveranceForm />
        <Footer />
      </main>
    </div>
  )
}

export default App