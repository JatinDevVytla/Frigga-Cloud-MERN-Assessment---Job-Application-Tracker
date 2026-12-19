import { useAuth } from './hooks/useAuth.js';
import AuthPage from './pages/AuthPage.jsx';
import TrackerPage from './pages/TrackerPage.jsx';
import Grain from './components/Grain.jsx';

export default function App() {
  const auth = useAuth();
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:text-on-primary focus:px-gutter-md focus:py-gutter-xs focus:font-label focus:text-label-sm"
      >
        Skip to content
      </a>
      <Grain />
      {auth.isAuthenticated
        ? <TrackerPage email={auth.email} onSignOut={auth.logout} />
        : <AuthPage expired={auth.expired} onLogin={auth.login} onRegister={auth.register} />}
    </>
  );
}
