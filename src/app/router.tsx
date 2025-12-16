import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/Home'
import MenuPage from '../pages/Menu'
import VisitPage from '../pages/Visit'
import GalleryPage from '../pages/Gallery'
import NotFound from '../pages/NotFound'

interface AppRoutesProps {
  onEnquire: () => void
}

export function AppRoutes({ onEnquire }: AppRoutesProps) {
  return (
    <Routes>
      <Route path="/" element={<HomePage onEnquire={onEnquire} />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/visit" element={<VisitPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

