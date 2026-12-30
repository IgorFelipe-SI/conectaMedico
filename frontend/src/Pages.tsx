import { useMemo, useState, type FormEvent } from "react";
import { PageBanner, SiteFooter, SiteHeader } from "./SiteLayout";
import "../../_Css/_Cadastro/_header.css";
import "../../_Css/_Cadastro/_section.css";
import "../../_Css/_Cadastro/_main.css";
import "../../_Css/_Cadastro/_footer.css";
import "../../_Css/_Consultar/_header.css";
import "../../_Css/_Consultar/section.css";
import "../../_Css/_Consultar/main.css";
import "../../_Css/_Consultar/_footer.css";
import "../../_Css/_Agendamentos/_header.css";
import "../../_Css/_Agendamentos/_section.css";
import "../../_Css/_Agendamentos/_main.css";
import "../../_Css/_Agendamentos/_footer.css";
import "../../_Css/_Comentarios/_header.css";
import "../../_Css/_Comentarios/_section.css";
import "../../_Css/_Comentarios/_main.css";
import "../../_Css/_Comentarios/_footer.css";
import "../../_Css/_Animacoes/mediaQuery3.css";
import "../../_Css/_Animacoes/mediaQuery4.css";
import "../../_Css/_Animacoes/mediaQuery5.css";
import "../../_Css/_Animacoes/mediaQuery6.css";

const states = ["Acre", "Alagoas", "Amapá", "Amazonas", "Bahia", "Ceará", "Distrito Federal", "Espírito Santo", "Goiás", "Maranhão", "Mato Grosso", "Mato Grosso do Sul", "Minas Gerais", "Pará", "Paraíba", "Paraná", "Pernambuco", "Piauí", "Rio de Janeiro", "Rio Grande do Norte", "Rio Grande do Sul", "Rondônia", "Roraima", "Santa Catarina", "São Paulo", "Sergipe", "Tocantins"];
const specialties = ["Cardiologia", "Neurologia", "Dermatologia", "Gastroenterologia", "Angiologia", "Pediatria", "Oftalmologia", "Geriatria", "Urologia"];

function FormButtons({ clear }: { clear: () => void }) {
  return <div className="btnEnviarLimpar"><button className="btnPadrao" type="submit">Cadastrar</button><button className="btnPadrao" type="reset" onClick={clear}>Limpar</button></div>;
}

export function CadastroPage() {
  const [submitted, setSubmitted] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("Nome_Completo") ?? "").trim();
    const cpf = String(data.get("cpf") ?? "");
    const phone = String(data.get("telefone") ?? "");
    const email = String(data.get("e-mail") ?? "");
    const issues: string[] = [];
    if (!/^(?!.*(.)\1)[A-Za-zÀ-ÿ'’-]{3,50}(?:\s[A-Za-zÀ-ÿ'’-]{1,50})*$/.test(name)) issues.push("Informe um nome válido, sem números ou caracteres repetidos.");
    if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf)) issues.push("CPF: use o formato 000.000.000-00.");
    if (!/^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(phone)) issues.push("Telefone: use o formato (99) 99999-9999.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) issues.push("Informe um e-mail válido.");
    if (issues.length) { window.alert(issues.join("\n")); return; }
    setSubmitted(true);
    window.alert("Cadastro realizado com sucesso");
  }
  return <><SiteHeader /><PageBanner title="CADASTRO" /><main id="mainCadastro">
    <form id="containerCadastro" onSubmit={submit} onReset={() => setSubmitted(false)}>
      <h2 className="padraoCadastro">Cadastre-se Aqui</h2>
      <label className="padraoCadastro" htmlFor="cad-nome">Nome Completo:</label><input id="cad-nome" className="preenchimentoMaior" required type="text" name="Nome_Completo" placeholder="EX: Igor Felipe F Santos" />
      <div className="multiPreenchimento"><label className="padraoCadastro preenchimentoMenorTexto" htmlFor="cad-cpf">CPF:</label><label className="padraoCadastro preenchimentoMenorTexto" htmlFor="cad-nascimento">Data de Nascimento:</label><input id="cad-cpf" className="preenchimentoMenor" required name="cpf" placeholder="000.000.000-00" /><input id="cad-nascimento" className="preenchimentoMenor" required type="date" name="data_de_Nacimento" /></div>
      <div className="multiPreenchimento"><label className="padraoCadastro preenchimentoMenorTexto" htmlFor="cad-telefone">Telefone:</label><label className="padraoCadastro preenchimentoMenorTexto" htmlFor="cad-sexo">Sexo:</label><input id="cad-telefone" className="preenchimentoMenor" required type="tel" name="telefone" placeholder="(99) 99999-9999" /><select id="cad-sexo" className="preenchimentoMenor sectionPreenchimento" required name="Sexo"><option value="">Selecione</option><option>Feminino</option><option>Masculino</option><option>Outros</option></select></div>
      <label className="padraoCadastro" htmlFor="cad-endereco">Endereço:</label><input id="cad-endereco" className="preenchimentoMaior" required name="endereco" placeholder="Rua e número" />
      <label className="padraoCadastro" htmlFor="cad-complemento">Complemento:</label><input id="cad-complemento" className="preenchimentoMaior" required name="complemento" />
      <div className="multiPreenchimento"><label className="padraoCadastro preenchimentoMenorTexto" htmlFor="cad-estado">Estado:</label><label className="padraoCadastro preenchimentoMenorTexto" htmlFor="cad-cidade">Cidade:</label><select id="cad-estado" className="preenchimentoMenor sectionPreenchimento" required name="localidade"><option value="">Selecione</option>{states.map((state) => <option key={state}>{state}</option>)}</select><input id="cad-cidade" className="preenchimentoMenor" required name="cidade" placeholder="Cidade" /></div>
      <label className="padraoCadastro" htmlFor="cad-email">E-mail:</label><input id="cad-email" className="preenchimentoMaior" required type="email" name="e-mail" placeholder="teste@teste.com" />
      <FormButtons clear={() => setSubmitted(false)} />{submitted && <p role="status">Cadastro concluído.</p>}
    </form>
  </main><SiteFooter /></>;
}

const doctors = [
  { name: "Dr. Fulano", specialty: "Cardiologia", state: "São Paulo", insurance: "Unimed" },
  { name: "Dra. Maria Silva", specialty: "Neurologia", state: "Minas Gerais", insurance: "Amil" },
  { name: "Dr. João Santos", specialty: "Dermatologia", state: "Ceará", insurance: "Bradesco" },
  { name: "Dra. Ana Costa", specialty: "Pediatria", state: "Bahia", insurance: "Unimed" },
];

export function ConsultarPage({ testimonials = false }: { testimonials?: boolean }) {
  const [specialty, setSpecialty] = useState("");
  const [state, setState] = useState("");
  const [insurance, setInsurance] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [comments, setComments] = useState([{ user: "@UserName", doctor: "Dr. Fulano", specialty: "Cardiologia", text: "Atendimento atencioso e muito claro durante a consulta." }]);
  const [newSpecialty, setNewSpecialty] = useState("");
  const [newDoctor, setNewDoctor] = useState("");
  const [newComment, setNewComment] = useState("");
  const filtered = useMemo(() => doctors.filter((doctor) => (!specialty || doctor.specialty === specialty) && (!state || doctor.state === state) && (!insurance || doctor.insurance === insurance) && (!doctorName || doctor.name.toLowerCase().includes(doctorName.toLowerCase()))), [specialty, state, insurance, doctorName]);
  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newSpecialty.trim() || !newDoctor.trim() || !newComment.trim()) return;
    setComments((current) => [...current, { user: "@Você", doctor: newDoctor.trim(), specialty: newSpecialty.trim(), text: newComment.trim() }]);
    setNewSpecialty(""); setNewDoctor(""); setNewComment("");
  }
  const entries = testimonials ? comments : filtered.map((doctor) => ({ user: "", doctor: doctor.name, specialty: doctor.specialty, text: "Consulte o perfil para conhecer a disponibilidade e os detalhes de atendimento deste especialista." }));
  return <><SiteHeader /><PageBanner title={testimonials ? "DEPOIMENTOS" : "LOCALIZE SEU MÉDICO"} /><main id="principalConsultar">
    <div id="textoFiltros"><h2>Filtros</h2></div>
    <form id="filtroMain" onSubmit={(event) => event.preventDefault()}>
      <div className="containerFiltroConsultar"><label htmlFor="filtro-especialidade">Especialidade</label><div className="divFiltro"><img className="imgFiltro" src="/_Filtros/estetoscopio.png" alt="" /><select className="filtros" id="filtro-especialidade" value={specialty} onChange={(event) => setSpecialty(event.target.value)}><option value="">Todas</option>{specialties.map((item) => <option key={item}>{item}</option>)}</select></div></div>
      <div className="containerFiltroConsultar"><label htmlFor="filtro-localidade">Localidade</label><div className="divFiltro"><img className="imgFiltro" src="/_Filtros/localizacao.png" alt="" /><select className="filtros" id="filtro-localidade" value={state} onChange={(event) => setState(event.target.value)}><option value="">Todas</option>{states.map((item) => <option key={item}>{item}</option>)}</select></div></div>
      <div className="containerFiltroConsultar"><label htmlFor="filtro-medico">Médico</label><div className="divFiltro"><img className="imgFiltro" src="/_Filtros/predio-do-hospital.png" alt="" /><select className="filtros" id="filtro-medico" value={doctorName} onChange={(event) => setDoctorName(event.target.value)}><option value="">Todos</option>{doctors.map((doctor) => <option key={doctor.name} value={doctor.name}>{doctor.name}</option>)}</select></div></div>
      <div className="containerFiltroConsultar"><label htmlFor="filtro-convenio">Convênio</label><select className="filtros" id="filtro-convenio" value={insurance} onChange={(event) => setInsurance(event.target.value)}><option value="">Todos</option>{[...new Set(doctors.map((doctor) => doctor.insurance))].map((item) => <option key={item}>{item}</option>)}</select></div>
    </form>
    <div id="resultadoBuscaMain">{entries.map((entry, index) => <article className="resBuscaContainer" key={`${entry.doctor}-${index}`}>
      {entry.user && <div className="padraoResEspaco infoEspaco usuario"><h2>{entry.user}</h2></div>}
      <div className="imagemMedico padraoResEspaco"><img src="/_MedicosBusca/medico-e-enfermeiras-em-equipamentos-especiais_23-2148980721.png" alt="Profissional da saúde" /></div>
      <div className="padraoResEspaco"><h2 className="nomeEspecialidadeMedico">{entry.doctor}</h2><p className="nomeEspecialidadeMedico">{entry.specialty}</p></div>
      <p className="padraoResEspaco infoEspaco">{entry.text}</p>
    </article>)}</div>
    {testimonials && <form id="adicionaComentario" onSubmit={addComment}><hr id="separador" /><h2>Adicionar Comentário</h2>
      <input className="adicionarInfoComentario" value={newSpecialty} onChange={(event) => setNewSpecialty(event.target.value)} placeholder="Adicione Especialidade" aria-label="Especialidade" required />
      <input className="adicionarInfoComentario" value={newDoctor} onChange={(event) => setNewDoctor(event.target.value)} placeholder="Adicione Nome do Médico" aria-label="Nome do médico" required />
      <textarea className="adicionarInfoComentario" value={newComment} onChange={(event) => setNewComment(event.target.value)} placeholder="ADICIONE SEU COMENTÁRIO" aria-label="Comentário" required />
      <div className="btnEnviarLimpar"><button className="btnPadrao" type="submit">Adicionar</button><button className="btnPadrao" type="reset" onClick={() => { setNewSpecialty(""); setNewDoctor(""); setNewComment(""); }}>Limpar</button></div>
    </form>}
  </main><SiteFooter /></>;
}

export function AgendamentosPage() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (event.currentTarget.reportValidity()) window.alert("Agendamento cadastrado com sucesso");
  }
  return <><SiteHeader /><PageBanner title="AGENDAMENTOS" /><main id="mainAgendamento"><form id="containerAgendamento" onSubmit={submit}>
    <div id="tituloEAgendamentos"><h2 className="padraoAgendamento">Para realizar um agendamento, preencha os dados abaixo.</h2><button className="btnPadraoEnvio" type="button" onClick={() => window.alert("Você ainda não possui agendamentos cadastrados.")}>Meus agendamentos</button></div>
    <label className="padraoAgendamento" htmlFor="agenda-especialidade">Especialidade:</label><select id="agenda-especialidade" className="preenchimentoMaior sectionPreenchimento" name="Especialidade" required><option value="">Selecione</option>{specialties.map((item) => <option key={item}>{item}</option>)}</select>
    <label className="padraoAgendamento" htmlFor="agenda-medico">Nome do Médico:</label><input id="agenda-medico" className="preenchimentoMaior" required name="nome" />
    <label className="padraoAgendamento" htmlFor="agenda-local">Local:</label><input id="agenda-local" className="preenchimentoMaior" required name="local" placeholder="Rua e número" />
    <div className="multiPreenchimento"><label className="padraoAgendamento preenchimentoMenorTexto" htmlFor="agenda-data">Data:</label><label className="padraoAgendamento preenchimentoMenorTexto" htmlFor="agenda-hora">Horário:</label><select id="agenda-data" className="preenchimentoMenor sectionPreenchimento" name="Data" required><option value="">Selecione</option><option>30/07/2024</option><option>31/07/2024</option><option>01/08/2024</option></select><select id="agenda-hora" className="preenchimentoMenor sectionPreenchimento" name="Horarios" required><option value="">Selecione</option><option>13:00</option><option>13:30</option><option>14:00</option></select></div>
    <div className="btnEnviarLimpar"><button className="btnPadrao" type="submit">Cadastrar</button><button className="btnPadrao" type="reset">Limpar</button></div>
  </form></main><SiteFooter /></>;
}
