import { Routes, Route } from "react-router"
import DashboardLayout from "./Layouts/DashboardLayout"
import Dashboard from "./pages/Dashboard"
import Donors from "./pages/Donors"

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/donors" element={<Donors />} />
      </Route>
    </Routes>
  )
}

export default App