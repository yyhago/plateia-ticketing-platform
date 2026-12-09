import Carrossel, { type Destaque } from "./components/ui/carrossel/carrossel";
import Atalhos from "./components/ui/atalhos/atalhos";
import Busca from "./components/ui/busca/busca";
import gunsNRoses from "../assets/images/guns-n-roses.png";
import acdc from "../assets/images/acdc.png";
import limpBizkit from "../assets/images/limp-bizkit.png";

const destaques: Destaque[] = [
  { id: "guns-n-roses", titulo: "Guns N' Roses", imagem: gunsNRoses, href: "/explorar" },
  { id: "acdc", titulo: "AC/DC", imagem: acdc, href: "/explorar" },
  { id: "limp-bizkit", titulo: "Limp Bizkit", imagem: limpBizkit, href: "/explorar" },
];

export default function Home() {
  return (
    <div className="flex min-h-[calc(100dvh-92px)] flex-col justify-center py-8">
      <div className="relative left-1/2 w-screen -translate-x-1/2">
        <Carrossel destaques={destaques} />
      </div>
      <Atalhos />
      <Busca />
    </div>
  );
}
