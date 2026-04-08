import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RenovatorLanding from './components/RenovatorLanding'
import InvoicePage from './components/InvoicePage'
import SharePOC from './components/SharePOC'
import AboutPage from './components/AboutPage'
import GalleryPage from './components/GalleryPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RenovatorLanding />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/invoice" element={<InvoicePage />} />
        <Route path="/share-poc" element={<SharePOC />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
