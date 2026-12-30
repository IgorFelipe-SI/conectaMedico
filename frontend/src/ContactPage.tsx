import { useState, type FormEvent } from "react";
import { PageBanner, SiteFooter, SiteHeader } from "./SiteLayout";
import "../../_Css/_FaleConosco/header.css";
import "../../_Css/_FaleConosco/section.css";
import "../../_Css/_FaleConosco/main.css";
import "../../_Css/_FaleConosco/footer.css";
import "../../_Css/_Animacoes/mediaQuery2.css";

const questions = [
  "Como faço meu cadastro?",
  "Como encontro um especialista?",
  "Como posso agendar uma consulta?",
  "Como faço para entrar em contato com um médico?",
];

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
      <PageBanner title="FALE CONOSCO" />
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
