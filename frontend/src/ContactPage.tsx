import { useState, type FormEvent } from "react";
import logo from "../../_Imagens/_Logo/logo.png";
import "../../_Css/_FaleConosco/header.css";
import "../../_Css/_FaleConosco/section.css";
import "../../_Css/_FaleConosco/main.css";
import "../../_Css/_FaleConosco/footer.css";
import "../../_Css/_Animacoes/mediaQuery2.css";

const navigation = [
  { label: "HOME", href: "index.html" },
  { label: "CONSULTAR", href: "consultar.html" },
  { label: "CADASTRAR", href: "cadastro.html" },
  { label: "AGENDAMENTO", href: "agendamentos.html" },
  { label: "COMENTÁRIOS", href: "comentarios.html" },
  { label: "FALE CONOSCO", href: "FaleConosco.html" },
];

const questions = [
  "Como faço meu cadastro?",
  "Como encontro um especialista?",
  "Como posso agendar uma consulta?",
  "Como faço para entrar em contato com um médico?",
];

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header id="cabecalho">
      <img id="logo" src={logo} alt="Conecta Médico" />
      <h1 id="nmSite">CONECTA MÉDICO</h1>
      <nav id="navegador" className={menuOpen ? "active" : ""} aria-label="Navegação principal">
        <ul id="listaHeader">
          {navigation.map((item) => (
            <li className="itensHeader" key={item.href}>
              <a className="linkNav" href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <button
          id="btnMobile"
          className={menuOpen ? "active" : ""}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span id="lnCentro" />
        </button>
      </nav>
      <div id="imgLogado" aria-hidden="true" />
    </header>
  );
}

function SiteFooter() {
  return (
    <footer id="footerGeral">
      <div className="containerFooter">
        <div><img id="logoFooter" src={logo} alt="Conecta Médico" /></div>
        <div className="textFooter">
          <p>CNPJ: 00.000.000/0001-11</p>
          <p>Rod. XX, Estado - MG</p>
          <p>Tel: (31) 0000-0000</p>
        </div>
      </div>
      <div className="containerFooter textFooter" id="footerCentro">
        <p>Redes Sociais</p><p>@Conectamedico</p>
      </div>
      <div className="containerFooter textFooter" id="footerDireita">
        <p className="footerDireitaParagrafos">Política de Privacidade</p>
        <p className="footerDireitaParagrafos">© 2024 CONECTA MEDICO</p>
      </div>
    </footer>
  );
}

export default function ContactPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function submitContactForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!subject.trim() || !message.trim()) {
      window.alert("Necessário preenchimento dos campos para envio");
      return;
    }
    window.alert("Formulário enviado com sucesso");
  }

  return (
    <>
      <SiteHeader />
      <section id="secao1Geral">
        <div id="containerSection1Geral" aria-hidden="true" />
        <div id="secao1Containers" className="secao1Containers">
          <h1 id="h1ConsultarTexto1">FALE CONOSCO</h1>
        </div>
      </section>
      <main id="mainFaleConosco">
        <form id="adicionaComentario" onSubmit={submitContactForm} onReset={() => { setSubject(""); setMessage(""); }}>
          <h2>Tema/Assunto que deseja notificar</h2>
          <label className="sr-only" htmlFor="adicionarInfoComentario">Assunto</label>
          <input
            className="adicionarInfoComentario"
            name="assunto"
            id="adicionarInfoComentario"
            type="text"
            placeholder="Assunto"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            style={{ backgroundColor: subject.length === 0 ? undefined : subject.length > 3 ? "green" : "red" }}
          />
          <label className="sr-only" htmlFor="textoTamanhoDinamico">Mensagem</label>
          <textarea
            className="adicionarInfoComentario"
            name="mensagem"
            id="textoTamanhoDinamico"
            placeholder="Mensagem..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            style={{ backgroundColor: message.length === 0 ? undefined : message.length > 3 ? "green" : "red" }}
          />
          <div className="btnEnviarLimpar">
            <button className="btnPadrao" type="submit">Enviar</button>
            <button className="btnPadrao" type="reset">Limpar</button>
          </div>
          <hr id="separador" />
        </form>
        <div id="duvidasfrequentes">
          <h2 className="textoPrincipal">DÚVIDAS FREQUENTES</h2>
          {questions.map((question) => (
            <div className="containerDuvidasFrequentes" key={question}>
              <h3 className="textoTema">{question}</h3>
              <p className="textoAssunto">
                Para começar, acesse a opção correspondente no menu e preencha as informações solicitadas.
                Se precisar de ajuda, envie uma mensagem pelo formulário acima.
              </p>
              {question !== questions[questions.length - 1] && <hr className="separador" />}
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
