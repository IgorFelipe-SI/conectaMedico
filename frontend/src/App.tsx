import { lazy, Suspense, useEffect, useState, type FormEvent } from "react";
import { AgendamentosPage, CadastroPage, ConsultarPage } from "./Pages";
import logo from "../../_Imagens/_Logo/logo.png";

const ContactPage = lazy(() => import("./ContactPage"));

const routeStyles: Record<string, () => Promise<unknown[]>> = {
  cadastro: () => Promise.all([
    import("../../_Css/_Cadastro/_header.css"), import("../../_Css/_Cadastro/_section.css"),
    import("../../_Css/_Cadastro/_main.css"), import("../../_Css/_Cadastro/_footer.css"),
    import("../../_Css/_Animacoes/mediaQuery5.css"),
  ]),
  consultar: () => Promise.all([
    import("../../_Css/_Consultar/_header.css"), import("../../_Css/_Consultar/section.css"),
    import("../../_Css/_Consultar/main.css"), import("../../_Css/_Consultar/_footer.css"),
    import("../../_Css/_Animacoes/mediaQuery3.css"),
  ]),
  agendamentos: () => Promise.all([
    import("../../_Css/_Agendamentos/_header.css"), import("../../_Css/_Agendamentos/_section.css"),
    import("../../_Css/_Agendamentos/_main.css"), import("../../_Css/_Agendamentos/_footer.css"),
    import("../../_Css/_Animacoes/mediaQuery4.css"),
  ]),
  comentarios: () => Promise.all([
    import("../../_Css/_Comentarios/_header.css"), import("../../_Css/_Comentarios/_section.css"),
    import("../../_Css/_Comentarios/_main.css"), import("../../_Css/_Comentarios/_footer.css"),
    import("../../_Css/_Animacoes/mediaQuery6.css"),
  ]),
  faleconosco: () => Promise.all([
    import("../../_Css/_FaleConosco/header.css"), import("../../_Css/_FaleConosco/section.css"),
    import("../../_Css/_FaleConosco/main.css"), import("../../_Css/_FaleConosco/footer.css"),
    import("../../_Css/_Animacoes/mediaQuery2.css"),
  ]),
};

const navigation = [
  { label: "HOME", href: "index.html" },
  { label: "CONSULTAR", href: "consultar.html" },
  { label: "CADASTRAR", href: "cadastro.html" },
  { label: "AGENDAMENTO", href: "agendamentos.html" },
  { label: "COMENTÁRIOS", href: "comentarios.html" },
  { label: "FALE CONOSCO", href: "faleConosco.html" },
];

const serviceSteps = [
  {
    title: "1 - Pesquisa Personalizada",
    description:
      "Digite o nome da sua doença ou condição na barra de pesquisa. Nosso sistema inteligente identificará os especialistas mais adequados com base nas suas necessidades.",
  },
  {
    title: "2 - Perfil dos Especialistas",
    description:
      "Explore os perfis detalhados dos médicos. Saiba sobre suas especialidades, experiência, áreas de atuação e avaliações de pacientes anteriores.",
  },
  {
    title: "3 - Agendamento Simples",
    description:
      "Marque consultas online diretamente pelo nosso site. Escolha datas e horários convenientes para você.",
  },
];

const usernamePattern = /^[a-zA-Z]+$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameValid, setUsernameValid] = useState<boolean | null>(null);
  const [passwordValid, setPasswordValid] = useState<boolean | null>(null);

  function validateLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUsernameValid(usernamePattern.test(username));
    setPasswordValid(passwordPattern.test(password));
  }

  function clearLogin() {
    setUsername("");
    setPassword("");
    setUsernameValid(null);
    setPasswordValid(null);
  }

  return (
    <>
      <header id="cabecalho">
        <img id="logo" src={logo} alt="Conecta Médico" />
        <h1 id="nmSite">CONECTA MÉDICO</h1>
        <nav id="navegador" className={menuOpen ? "active" : ""} aria-label="Navegação principal">
          <ul id="listaHeader">
            {navigation.map((item) => (
              <li className="itensHeader" key={item.label}>
                <a className="linkNav" href={item.href}>
                  {item.label}
                </a>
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

      <section id="secao1Home">
        <div id="containerSection1Geral" aria-hidden="true" />
        <div id="padaoAlinhamentoSessao1" className="secao1Containers">
          <h2 id="h2HomeTexto2">Encontre Especialistas Para seu Caso</h2>
          <p id="textoDescitivoHome">
            Se você está em busca de profissionais altamente qualificados para tratar uma condição específica, o
            ConectaMedico é o seu guia confiável.
          </p>
        </div>
        <div id="padaoFormularioSessao1" className="secao1Containers">
          <form id="loginSection1Home" onSubmit={validateLogin} onReset={clearLogin}>
            <div className="listaCadastro1">
              <input
                className="loginUserPass"
                type="text"
                placeholder="USUÁRIO"
                aria-label="Usuário"
                name="USUARIO"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  setUsernameValid(null);
                }}
                style={{ backgroundColor: usernameValid === null ? undefined : usernameValid ? "green" : "red" }}
              />
            </div>
            <div className="listaCadastro1">
              <input
                className="loginUserPass"
                type="password"
                placeholder="SENHA"
                aria-label="Senha"
                name="SENHA"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setPasswordValid(null);
                }}
                style={{ backgroundColor: passwordValid === null ? undefined : passwordValid ? "green" : "red" }}
              />
            </div>
            <button type="submit" id="btnLogin" className="listaCadastro1">
              LOGIN
            </button>
            <button type="reset" id="btnSenha" className="listaCadastro1">
              LIMPAR
            </button>
          </form>
          <h2 id="h2Secao2Container2">Como Funciona?</h2>
        </div>
      </section>

      <main id="principalHome">
        <div id="mensagemPrincipalHome">
          <p>
            Nossa missão é conectar pacientes a especialistas médicos experientes, proporcionando orientação
            personalizada e cuidados excepcionais. Veja abaixo o passo a passo.
          </p>
        </div>
        <div id="descServicosHome">
          {serviceSteps.map((step) => (
            <article className="padraoMainInfoHome" key={step.title}>
              <div className="informativoHome1">
                <h2>{step.title}</h2>
              </div>
              <div className="informativoHome2">
                <p className="info2Home">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer id="footerGeral">
        <div className="containerFooter">
          <div>
            <img id="logoFooter" src={logo} alt="Conecta Médico" />
          </div>
          <div className="textFooter">
            <p>CNPJ: 00.000.000/0001-11</p>
            <p>Rod. XX, Estado - MG</p>
            <p>Tel: (31) 0000-0000</p>
          </div>
        </div>
        <div className="containerFooter textFooter" id="footerCentro">
          <p>Redes Sociais</p>
          <p>@Conectamedico</p>
        </div>
        <div className="containerFooter textFooter" id="footerDireita">
          <p className="footerDireitaParagrafos">Política de Privacidade</p>
          <p className="footerDireitaParagrafos">© 2024 CONECTA MEDICO</p>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  const page = window.location.pathname.toLowerCase();
  const route = page.endsWith("/faleconosco.html") ? "faleconosco"
    : page.endsWith("/cadastro.html") ? "cadastro"
      : page.endsWith("/consultar.html") ? "consultar"
        : page.endsWith("/agendamentos.html") ? "agendamentos"
          : page.endsWith("/comentarios.html") ? "comentarios" : "home";
  useEffect(() => {
    const loadStyles = routeStyles[route];
    if (loadStyles) void loadStyles();
  }, [route]);

  if (route === "faleconosco") return <Suspense fallback={<p>Carregando…</p>}><ContactPage /></Suspense>;
  if (route === "cadastro") return <CadastroPage />;
  if (route === "consultar") return <ConsultarPage />;
  if (route === "agendamentos") return <AgendamentosPage />;
  if (route === "comentarios") return <ConsultarPage testimonials />;
  return <HomePage />;
}
