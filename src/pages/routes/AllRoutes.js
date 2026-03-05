import {Routes, Route} from 'react-router-dom';
import { Home } from '../Home';
import { JokePage } from '../JokePage';
import { PageNotFound } from '../PageNotFound';

export function AllRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/joke" element={<JokePage />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}
