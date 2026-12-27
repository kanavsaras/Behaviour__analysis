import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState("Loading...")
  const [activity,setActivity] = useState("")
  const [hours,setHours] = useState("")
  const [postMessage,setPostMessage] = useState("")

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
  async function submitActivity() {
  try {
    const response = await fetch("http://127.0.0.1:8000/log", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        activity: activity,
        hours: Number(hours)
      })
    })

    const data = await response.json()

    setPostMessage(data.message)
  }
  catch (error) {
    console.error("Error submitting activity:", error)
    setPostMessage("Could not submit activity.")
  }
}

  return (
    <div>
      <h1>Behavioral Research System</h1>
      <p>Version 1.0 MVP</p>

      <h2>Backend Response:</h2>
      <p>{message}</p>
      <h2>Log Your Activity</h2>

<input
  type="text"
  placeholder="Enter activity name"
  value={activity}
  onChange={(e) => setActivity(e.target.value)}
/>

<input
  type="number"
  placeholder="Enter hours"
  value={hours}
  onChange={(e) => setHours(e.target.value)}
/>
<button onClick={submitActivity}>
  Submit Activity
</button>

<p>{postMessage}</p>
    </div>
  )
}


export default App
