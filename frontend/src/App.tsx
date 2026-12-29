import { useEffect, useState } from 'react'

interface ActivityLog {
  id: number
  activity: string
  hours: number
  logged_at: string
}

function App() {
  const [message, setMessage] = useState("Loading...")
  const [activity, setActivity] = useState("")
  const [hours, setHours] = useState("")
  const [postMessage, setPostMessage] = useState("")
  const [logs, setLogs] = useState<ActivityLog[]>([])

  async function getActivities() {
    try {
      const response = await fetch("http://127.0.0.1:8000/logs")

      const data = await response.json()

      setLogs(data)
    }
    catch (error) {
      console.error("Error fetching activities:", error)
    }
  }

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
    getActivities()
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

      await getActivities()

      setActivity("")
      setHours("")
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

      <h2>Activity History</h2>

      {logs.map((log) => (
        <div key={log.id}>
          <p>
            {log.activity} — {log.hours} hours
          </p>
          <small>
            Logged at: {log.logged_at}
          </small>
        </div>
      ))}
    </div>
  )
}

export default App
