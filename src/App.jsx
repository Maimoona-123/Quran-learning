import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { QuranDataProvider } from './context/QuranDataContext';
import Layout from './components/layout/Layout';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import QuranPage from './pages/QuranPage';
import SurahReaderPage from './pages/SurahReaderPage';
import HadithPage from './pages/HadithPage';
import KnowledgePage from './pages/KnowledgePage';
import AIAssistantPage from './pages/AIAssistantPage';
import ChatbotPage from './pages/ChatbotPage';
import DashboardPage from './pages/DashboardPage';
import HifzPage from './pages/HifzPage';
import QuizzesPage from './pages/QuizzesPage';
import PrayerTimesPage from './pages/PrayerTimesPage';
import TasbeehPage from './pages/TasbeehPage';
import ZakatCalculatorPage from './pages/ZakatCalculatorPage';
import AsmaulHusnaPage from './pages/AsmaulHusnaPage';
import QuranSearchPage from './pages/QuranSearchPage';
import ArabicAlphabetPage from './pages/ArabicAlphabetPage';
import QuranCompletionCalculatorPage from './pages/QuranCompletionCalculatorPage';
import HijriCalendarPage from './pages/HijriCalendarPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QuranDataProvider>
          <BrowserRouter>
            <Routes>
              {/* Public marketing pages — top navbar + footer */}
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/features" element={<FeaturesPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              {/* App pages — only reachable once logged in; sidebar navigation */}
              <Route
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/quran" element={<QuranPage />} />
                <Route path="/quran/:number" element={<SurahReaderPage />} />
                <Route path="/hadith" element={<HadithPage />} />
                <Route path="/knowledge" element={<KnowledgePage />} />
                <Route path="/ai-assistant" element={<AIAssistantPage />} />
                <Route path="/chatbot" element={<ChatbotPage />} />
                <Route path="/hifz" element={<HifzPage />} />
                <Route path="/quizzes" element={<QuizzesPage />} />
                <Route path="/prayer-times" element={<PrayerTimesPage />} />
                <Route path="/tasbeeh" element={<TasbeehPage />} />
                <Route path="/zakat-calculator" element={<ZakatCalculatorPage />} />
                <Route path="/asma-ul-husna" element={<AsmaulHusnaPage />} />
                <Route path="/quran-search" element={<QuranSearchPage />} />
                <Route path="/learn-arabic" element={<ArabicAlphabetPage />} />
                <Route path="/quran-completion" element={<QuranCompletionCalculatorPage />} />
                <Route path="/hijri-calendar" element={<HijriCalendarPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </QuranDataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}