import Navbar from './components/layout/Navbar'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        {/* TEMPORARY dark stand-in for the Hero, to check the light navbar. Replace in the Hero session. */}
        <section className="h-screen bg-gray-100" />
      </main>
    </>
  )
}
