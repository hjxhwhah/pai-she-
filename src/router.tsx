import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { HomePage } from './pages/HomePage'
import { TemplatesPage } from './pages/TemplatesPage'
import { TemplateDetailPage } from './pages/TemplateDetailPage'
import { DictionaryPage } from './pages/DictionaryPage'
import { TechniqueDetailPage } from './pages/TechniqueDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ShotEditPage } from './pages/ShotEditPage'
import { ShotListPage } from './pages/ShotListPage'
import { CreateProjectPage } from './pages/CreateProjectPage'
import { AiGeneratePage } from './pages/AiGeneratePage'
import { ToolsPage } from './pages/ToolsPage'
import { FocalCalculatorPage } from './pages/FocalCalculatorPage'
import { SubtitlePage } from './pages/SubtitlePage'
import { ProfilePage } from './pages/ProfilePage'
import { AdminPage } from './pages/AdminPage'
import { GuidePage } from './pages/GuidePage'
import { SoundBridgePage } from './pages/SoundBridgePage'
import { VoiceEnhancePage } from './pages/VoiceEnhancePage'
import { StopMotionPage } from './pages/StopMotionPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { SearchPage } from './pages/SearchPage'
import { ClapperPage } from './pages/ClapperPage'
import { GoldenHourPage } from './pages/GoldenHourPage'
import { PackingListPage } from './pages/PackingListPage'
import { VideosPage } from './pages/VideosPage'
import { VideoDetailPage } from './pages/VideoDetailPage'
import { StorageCalculatorPage } from './pages/StorageCalculatorPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'templates', element: <TemplatesPage /> },
      { path: 'template/:id', element: <TemplateDetailPage /> },
      { path: 'dictionary', element: <DictionaryPage /> },
      { path: 'technique/:id', element: <TechniqueDetailPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'project/:id', element: <ProjectDetailPage /> },
      { path: 'project/:id/shot/:shotId', element: <ShotEditPage /> },
      { path: 'project/:id/checklist', element: <ShotListPage /> },
      { path: 'create', element: <CreateProjectPage /> },
      { path: 'ai-generate', element: <AiGeneratePage /> },
      { path: 'tools', element: <ToolsPage /> },
      { path: 'tools/focal', element: <FocalCalculatorPage /> },
      { path: 'tools/sound-bridge', element: <SoundBridgePage /> },
      { path: 'tools/voice-enhance', element: <VoiceEnhancePage /> },
      { path: 'tools/stop-motion', element: <StopMotionPage /> },
      { path: 'tools/clapper', element: <ClapperPage /> },
      { path: 'tools/golden-hour', element: <GoldenHourPage /> },
      { path: 'tools/storage', element: <StorageCalculatorPage /> },
      { path: 'tools/packing', element: <PackingListPage /> },
      { path: 'tools/packing/:id', element: <PackingListPage /> },
      { path: 'guide/:id', element: <GuidePage /> },
      { path: 'subtitle/:id', element: <SubtitlePage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'favorites', element: <FavoritesPage /> },
      { path: 'videos', element: <VideosPage /> },
      { path: 'video/:id', element: <VideoDetailPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'admin', element: <AdminPage /> },
    ],
  },
])
