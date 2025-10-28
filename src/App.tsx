import { useState } from 'react'
import './App.css'

function App() {
  const [setupComplete, setSetupComplete] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-purple-700 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {!setupComplete ? (
          <div className="bg-white rounded-2xl shadow-2xl p-8 animate-bounce-in">
            <h1 className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-trick to-treat bg-clip-text text-transparent">
              Trick or Treat Spinner
            </h1>
            <p className="text-xl text-center text-gray-700 mb-8">
              Configure your tricks and treats to get started!
            </p>

            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold text-trick mb-4">Tricks</h2>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Enter a trick..."
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-trick focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-treat mb-4">Treats</h2>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Enter a treat..."
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-treat focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                onClick={() => setSetupComplete(true)}
                className="w-full bg-gradient-to-r from-trick to-treat text-white font-bold py-4 px-8 rounded-lg hover:scale-105 active:scale-95 transition-transform shadow-lg"
              >
                Start Spinning!
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h1 className="text-6xl font-bold text-white mb-8">
              Ready to Spin!
            </h1>
            <button
              onClick={() => setSetupComplete(false)}
              className="bg-white text-purple-700 font-bold py-3 px-6 rounded-lg hover:scale-105 transition-transform"
            >
              Back to Setup
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
