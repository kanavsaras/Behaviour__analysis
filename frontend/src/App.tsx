import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState("Loading...")

  useEffect(() => {
    async function getBackendMessage() {
      try {
        const response = await fetch("http://127.0.0.1:8000/")

        const data = await response.json()

        setMessage(data.message)
      } 
      catch (error) {
        console.error("Error connecting to backend:", error)
        setMessage("Could not connect to backend.")
      }
    }

    getBackendMessage()
  }, [])

  return (
    <div>
      <h1>Behavioral Research System</h1>
      <p>Version 1.0 MVP</p>

      <h2>Backend Response:</h2>
      <p>{message}</p>
    </div>
  )
}

export default App
