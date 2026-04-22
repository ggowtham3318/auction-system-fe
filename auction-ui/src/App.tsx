import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import AuctionModePage from "./pages/AuctionModePage";
import WaitingRoomPage from "./pages/WaitingRoomPage";
import CricketAuctionRoom from "./pages/CricketAuctionRoom";
import KabaddiAuctionRoom from "./pages/KabaddiAuctionRoom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/mode" element={<AuctionModePage />} />
        <Route path="/waiting-room" element={<WaitingRoomPage />} />
        <Route path="/cricket-auction" element={<CricketAuctionRoom />} />
        <Route path="/kabaddi-auction" element={<KabaddiAuctionRoom />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;