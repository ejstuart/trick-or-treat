import './App.css'
import { useEffect, useState } from 'react'
import { useAppSelector, useAppDispatch } from './store/hooks'
import Spinner from './components/Spinner/Spinner'
import { initDatabase } from './utils/database'
import { loadItemsFromDB } from './store/slices/gameSlice'

function App() {
  const dispatch = useAppDispatch()
  const { isLoading, error } = useAppSelector((state) => state.game)
  const [dbInitialized, setDbInitialized] = useState(false)

  useEffect(() => {
    // Initialize database and load items on app mount
    const initApp = async () => {
      try {
        await initDatabase()
        setDbInitialized(true)
        dispatch(loadItemsFromDB())
      } catch (err) {
        console.error('Failed to initialize app:', err)
      }
    }

    initApp()
  }, [dispatch])

  if (!dbInitialized || isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-500 to-purple-700 flex items-center justify-center">
        <div className="text-white text-2xl">
          🎃 Loading Trick or Treat...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-500 to-purple-700 flex items-center justify-center">
        <div className="text-white text-xl text-center p-8">
          <p className="mb-4">❌ Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-white text-gray-800 px-6 py-3 rounded-lg font-bold hover:scale-105 transition-transform"
          >
            Reload App
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-purple-700 flex justify-center pt-8 px-4 pb-4">
      <div className="w-full">
        <Spinner />
      </div>
    </div>
  )
}

export default App
