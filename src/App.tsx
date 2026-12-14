import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingZaloButton } from './components/FloatingZaloButton';
import { ZaloOrderModal } from './components/ZaloOrderModal';
import { QuizPage } from './pages/QuizPage';
import { ResultPage } from './pages/ResultPage';
import { KcalPage } from './pages/KcalPage';
import { MyMenuPage } from './pages/MyMenuPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppProvider>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<QuizPage />} />
              <Route path="/ket-qua" element={<ResultPage />} />
              <Route path="/kcal" element={<KcalPage />} />
              <Route path="/thuc-don" element={<MyMenuPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <FloatingZaloButton />
          <ZaloOrderModal />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}
