import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Curriculum from './pages/Curriculum';
import Chapter from './pages/Chapter';
import Labs from './pages/Labs';
import Glossary from './pages/Glossary';
import Dashboard from './pages/Dashboard';
import { useProgress } from './hooks/useProgress';
import type { Route } from './nav';

export default function App() {
  const [route, setRoute] = useState<Route>({ page: 'home' });
  const prog = useProgress();
  const navigate = useCallback((r: Route) => setRoute(r), []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar route={route} navigate={navigate} doneCount={prog.state.completed.length} total={30} />
      <div className="flex-1">
        {route.page === 'home' && <Home navigate={navigate} prog={prog} />}
        {route.page === 'curriculum' && <Curriculum navigate={navigate} prog={prog} focusModule={route.moduleId} />}
        {route.page === 'chapter' && <Chapter id={route.id} navigate={navigate} prog={prog} />}
        {route.page === 'labs' && <Labs navigate={navigate} prog={prog} labId={route.labId} />}
        {route.page === 'glossary' && <Glossary />}
        {route.page === 'dashboard' && <Dashboard navigate={navigate} prog={prog} />}
      </div>
      <Footer navigate={navigate} />
    </div>
  );
}
