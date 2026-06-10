import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import DemandPage from '@/pages/DemandPage';
import ProductsPage from '@/pages/ProductsPage';
import MatchingPage from '@/pages/MatchingPage';
import MessagesPage from '@/pages/MessagesPage';
import KanbanPage from '@/pages/KanbanPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<DemandPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/matching" element={<MatchingPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/kanban" element={<KanbanPage />} />
        </Route>
      </Routes>
    </Router>
  );
}
