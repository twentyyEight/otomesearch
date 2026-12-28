import { BrowserRouter, Route, Routes } from 'react-router-dom'
import OtomesPage from './pages/OtomesPage.tsx'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OtomesPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
