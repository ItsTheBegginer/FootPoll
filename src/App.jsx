import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Simple pages
function Home() {
  return <h1>Home — coming soon</h1>
}

function Match() {
  return <h1>Match — coming soon</h1>
}

function Results() {
  return <h1>Results — coming soon</h1>
}

function Login() {
  return <h1>Login — coming soon</h1>
}

// Main App
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/match/:id" element={<Match />} />
        <Route path="/results/:id" element={<Results />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}