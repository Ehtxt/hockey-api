const express = require("express")
const app = express()
app.use(express.json())
let nextId = 1
let players = [
  { id: nextId++, name: "Arjun Mehta", number: 9, position: "Forward", country: "India" },
  { id: nextId++, name: "Kabir Nair", number: 4, position: "Defender", country: "India" },
  { id: nextId++, name: "Rohit Sen", number: 1, position: "Goalkeeper", country: "India" },
  { id: nextId++, name: "Sana Qureshi", number: 7, position: "Midfielder", country: "India" },
  { id: nextId++, name: "Meera Kapoor", number: 11, position: "Forward", country: "India" }
]

app.get("/api/players", (req, res) => {
  res.json(players)
})

app.get("/api/players/:id", (req, res) => {
  const id = parseInt(req.params.id)
  const player = players.find(p => p.id === id)
  if (!player) return res.status(404).json({ error: "not found" })
  res.json(player)
})

app.post("/api/players", (req, res) => {
  const { name, number, position, country } = req.body
  if (!name || !number || !position || !country) {
    return res.status(400).json({ error: "missing fields" })
  }
  const newPlayer = { id: nextId++, name, number, position, country }
  players.push(newPlayer)
  res.status(201).json(newPlayer)
})

app.patch("/api/players/:id", (req, res) => {
  const id = parseInt(req.params.id)
  const player = players.find(p => p.id === id)
  if (!player) return res.status(404).json({ error: "not found" })
  Object.keys(req.body).forEach(k => { player[k] = req.body[k] })
  res.json(player)
})

app.delete("/api/players/:id", (req, res) => {
  const id = parseInt(req.params.id)
  const index = players.findIndex(p => p.id === id)
  if (index === -1) return res.status(404).json({ error: "not found" })
  const removed = players.splice(index, 1)[0]
  res.json(removed)
})

app.listen(3000, () => {
  console.log("Server running on port 3000")
})
