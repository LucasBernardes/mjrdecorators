import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RenovatorLanding from './components/RenovatorLanding'
import InvoicePage from './components/InvoicePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RenovatorLanding />} />
        <Route path="/invoice" element={<InvoicePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
