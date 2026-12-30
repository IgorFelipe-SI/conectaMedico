import { useState } from "react";
import logo from "../../_Imagens/_Logo/logo.png";

const navigation = [
  { label: "HOME", href: "index.html" },
  { label: "CONSULTAR", href: "consultar.html" },
  { label: "CADASTRAR", href: "cadastro.html" },
  { label: "AGENDAMENTO", href: "agendamentos.html" },
  { label: "COMENTÁRIOS", href: "comentarios.html" },
  { label: "FALE CONOSCO", href: "FaleConosco.html" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header id="cabecalho">
      <img id="logo" src={logo} alt="Conecta Médico" />
      <h1 id="nmSite">CONECTA MÉDICO</h1>
      <nav id="navegador" className={menuOpen ? "active" : ""} aria-label="Navegação principal">
        <ul id="listaHeader">
          {navigation.map((item) => (
            <li className="itensHeader" key={item.href}><a className="linkNav" href={item.href}>{item.label}</a></li>
          ))}
        </ul>
        <button id="btnMobile" className={menuOpen ? "active" : ""} type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}>
          <span id="lnCentro" />
        </button>
      </nav>
      <div id="imgLogado" aria-hidden="true" />
    </header>
  );
}

export function PageBanner({ title }: { title: string }) {
  return (
    <section id="secao1Geral">
      <div id="containerSection1Geral" aria-hidden="true" />
      <div id="secao1Containers" className="secao1Containers"><h1 id="h1ConsultarTexto1">{title}</h1></div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer id="footerGeral">
      <div className="containerFooter">
        <div><img id="logoFooter" src={logo} alt="Conecta Médico" /></div>
        <div className="textFooter"><p>CNPJ: 00.000.000/0001-11</p><p>Rod. XX, Estado - MG</p><p>Tel: (31) 0000-0000</p></div>
      </div>
      <div className="containerFooter textFooter" id="footerCentro"><p>Redes Sociais</p><p>@Conectamedico</p></div>
      <div className="containerFooter textFooter" id="footerDireita">
        <p className="footerDireitaParagrafos">Política de Privacidade</p><p className="footerDireitaParagrafos">© 2024 CONECTA MEDICO</p>
      </div>
    </footer>
  );
}
