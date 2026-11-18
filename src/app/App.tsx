import React, { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Box, CssBaseline } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Loading } from '../components/common';
import { ScrollProgress } from '../components/fun/motion';
import CursorSparkles from '../components/fun/CursorSparkles';
import BeeBuddy from '../components/fun/BeeBuddy';
import { ConfettiProvider } from '../components/fun/Confetti';
import { AchievementsProvider } from '../components/fun/Achievements';
import { SiteInfoProvider } from './SiteInfo';
import Home from '../pages/Home';

// Внутренние страницы грузятся отдельными чанками
const lazyNamed = <T extends Record<string, unknown>>(load: () => Promise<T>, name: keyof T) =>
  lazy(() => load().then((m) => ({ default: m[name] as React.ComponentType })));

const AboutGeneral = lazyNamed(() => import('../pages/About'), 'AboutGeneral');
const AboutLeader = lazyNamed(() => import('../pages/About'), 'AboutLeader');
const AboutStaff = lazyNamed(() => import('../pages/About'), 'AboutStaff');
const AboutGroups = lazyNamed(() => import('../pages/About'), 'AboutGroups');
const EducationProgram = lazyNamed(() => import('../pages/Education'), 'EducationProgram');
const EducationRoutine = lazyNamed(() => import('../pages/Education'), 'EducationRoutine');
const EducationSchedule = lazyNamed(() => import('../pages/Education'), 'EducationSchedule');
const EducationMaterials = lazyNamed(() => import('../pages/Education'), 'EducationMaterials');
const DocumentsIndex = lazyNamed(() => import('../pages/Documents'), 'DocumentsIndex');
const DocumentsSection = lazyNamed(() => import('../pages/Documents'), 'DocumentsSection');
const ParentsAdmission = lazyNamed(() => import('../pages/Parents'), 'ParentsAdmission');
const ParentsDocuments = lazyNamed(() => import('../pages/Parents'), 'ParentsDocuments');
const ParentsNutrition = lazyNamed(() => import('../pages/Parents'), 'ParentsNutrition');
const ParentsFaq = lazyNamed(() => import('../pages/Parents'), 'ParentsFaq');
const NewsList = lazyNamed(() => import('../pages/News'), 'NewsList');
const NewsArticle = lazyNamed(() => import('../pages/News'), 'NewsArticle');
const Gallery = lazy(() => import('../pages/Gallery'));
const Contacts = lazy(() => import('../pages/Contacts'));
const NotFound = lazy(() => import('../pages/NotFound'));

const TITLES: Record<string, string> = {
  '/about': 'О детском саде',
  '/about/leader': 'Руководитель',
  '/about/staff': 'Педагогический состав',
  '/about/groups': 'Группы',
  '/education': 'Образовательная программа',
  '/education/routine': 'Режим дня',
  '/education/schedule': 'Расписание',
  '/education/materials': 'Методические материалы',
  '/documents': 'Документы',
  '/parents': 'Приём в детский сад',
  '/parents/documents': 'Необходимые документы',
  '/parents/nutrition': 'Питание',
  '/parents/faq': 'Частые вопросы',
  '/news': 'Новости',
  '/gallery': 'Фотогалерея',
  '/contacts': 'Контакты',
};

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const title = TITLES[pathname];
    document.title = title ? `${title} — детский сад «Лимпопо»` : 'Детский сад «Лимпопо»';
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode='wait'>
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
        // После появления убираем transform/filter: иначе они ломают position: fixed у потомков
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none', transform: 'none' } }}
        exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ minHeight: '70vh' }}
      >
        <Suspense fallback={<Loading />}>
          <Routes location={location}>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<AboutGeneral />} />
            <Route path='/about/leader' element={<AboutLeader />} />
            <Route path='/about/staff' element={<AboutStaff />} />
            <Route path='/about/groups' element={<AboutGroups />} />
            <Route path='/education' element={<EducationProgram />} />
            <Route path='/education/routine' element={<EducationRoutine />} />
            <Route path='/education/schedule' element={<EducationSchedule />} />
            <Route path='/education/materials' element={<EducationMaterials />} />
            <Route path='/documents' element={<DocumentsIndex />} />
            <Route path='/documents/:slug' element={<DocumentsSection />} />
            <Route path='/parents' element={<ParentsAdmission />} />
            <Route path='/parents/documents' element={<ParentsDocuments />} />
            <Route path='/parents/nutrition' element={<ParentsNutrition />} />
            <Route path='/parents/faq' element={<ParentsFaq />} />
            <Route path='/news' element={<NewsList />} />
            <Route path='/news/:id' element={<NewsArticle />} />
            <Route path='/gallery' element={<Gallery />} />
            <Route path='/contacts' element={<Contacts />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ConfettiProvider>
      <AchievementsProvider>
        <SiteInfoProvider>
          <CssBaseline />
          <RouteEffects />
          <ScrollProgress />
          <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
            <Header />
            <AnimatedRoutes />
            <Footer />
          </Box>
          <CursorSparkles />
          <BeeBuddy />
        </SiteInfoProvider>
      </AchievementsProvider>
    </ConfettiProvider>
  );
}
