import { Routes, Route } from "react-router";
import { Welcome } from "./pages/welcome";
import { TaskPuncher } from "./pages/taskpuncher";
import { BrewLog } from "./pages/brewlog";
import { HexCaster } from "./pages/hexcaster";
import { Launchpad } from "./pages/launchpad";
import { Deadlines } from "./pages/deadlines";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/taskpuncher" element={<TaskPuncher />} />
      <Route path="/brewlog" element={<BrewLog />} />
      <Route path="/hexcaster" element={<HexCaster />} />
      <Route path="/launchpad" element={<Launchpad />} />
      <Route path="/deadlines" element={<Deadlines />} />
    </Routes>
  );
}
