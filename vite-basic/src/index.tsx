import { createRoot } from 'react-dom/client';
import { lazy } from 'react';
const Header = lazy(() => import('@/components/Header'));

const App = () => {
    return <div>
        <Header />
    </div>
};

const app = createRoot(document.getElementById('app')!);
app.render(<App />);
