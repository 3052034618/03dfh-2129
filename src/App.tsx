import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppLayout from "@/components/Layout/AppLayout";
import CarSourceList from "@/pages/CarSourceList";
import PublishForm from "@/pages/PublishForm";
import ConfirmPreview from "@/pages/ConfirmPreview";
import QuoteEntry from "@/pages/QuoteEntry";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<CarSourceList />} />
          <Route path="/publish" element={<PublishForm />} />
          <Route path="/confirm" element={<ConfirmPreview />} />
          <Route path="/quote/:id" element={<QuoteEntry />} />
        </Route>
      </Routes>
    </Router>
  );
}
