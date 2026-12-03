import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Layout } from "@/components/layout/layout";
import Inicio from "@/pages/inicio";
import NaoEncontrada from "@/pages/nao-encontrada";
import Apresentacao from "@/pages/apresentacao";
import DetalheProjeto from "@/pages/detalhe-projeto";
import Projetos from "@/pages/projetos";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="projetos" element={<Projetos />} />
          <Route path="projetos/:slug" element={<DetalheProjeto />} />
          <Route path="projetos/:slug/apresentacao" element={<Apresentacao />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
