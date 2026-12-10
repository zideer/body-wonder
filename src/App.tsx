import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import { ProgressProvider } from './hooks/useProgress'

import Home from './pages/Home'
import Topics from './pages/Topics'
import TopicDetail from './pages/TopicDetail'
import ArticleDetail from './pages/ArticleDetail'
import BodyMapPage from './pages/BodyMapPage'
import Quiz from './pages/Quiz'
import Experiments from './pages/Experiments'
import FunFacts from './pages/FunFacts'
import MicroscopicWorld from './pages/MicroscopicWorld'
import EmbryoTimeline from './pages/EmbryoTimeline'
import FoodJourney from './pages/FoodJourney'
import Badges from './pages/Badges'
import Numbers from './pages/Numbers'
import Rankings from './pages/Rankings'
import Scientists from './pages/Scientists'
import Health from './pages/Health'
import Search from './pages/Search'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <ProgressProvider>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/topic/:id" element={<TopicDetail />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
          <Route path="/body-map" element={<BodyMapPage />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/quiz/:topicId" element={<Quiz />} />
          <Route path="/experiments" element={<Experiments />} />
          <Route path="/fun-facts" element={<FunFacts />} />
          <Route path="/microscopic" element={<MicroscopicWorld />} />
          <Route path="/timeline" element={<EmbryoTimeline />} />
          <Route path="/journey" element={<FoodJourney />} />
          <Route path="/badges" element={<Badges />} />
          <Route path="/numbers" element={<Numbers />} />
          <Route path="/rankings" element={<Rankings />} />
          <Route path="/scientists" element={<Scientists />} />
          <Route path="/health" element={<Health />} />
          <Route path="/search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ProgressProvider>
  )
}
