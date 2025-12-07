import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

// --- CONFIGURACIÓN ---
const WEBHOOK_URL = "https://TU_WEBHOOK_DE_MAKE_AQUI";
const CALENDLY_URL =
  "https://calendly.com/asesoriaacademiaottosalamanca/asesoria-personalizada-gratuita-clon-1";

// --- DATA: PAÍSES Y CÓDIGOS ---
const countries = [
  { name: "Colombia", code: "+57", flag: "🇨🇴" },
  { name: "México", code: "+52", flag: "🇲🇽" },
  { name: "Estados Unidos", code: "+1", flag: "🇺🇸" },
  { name: "España", code: "+34", flag: "🇪🇸" },
  { name: "Argentina", code: "+54", flag: "🇦🇷" },
  { name: "Chile", code: "+56", flag: "🇨🇱" },
  { name: "Perú", code: "+51", flag: "🇵🇪" },
  { name: "Ecuador", code: "+593", flag: "🇪🇨" },
  { name: "Venezuela", code: "+58", flag: "🇻🇪" },
  { name: "Guatemala", code: "+502", flag: "🇬🇹" },
  { name: "Bolivia", code: "+591", flag: "🇧🇴" },
  { name: "Rep. Dominicana", code: "+1", flag: "🇩🇴" },
  { name: "Honduras", code: "+504", flag: "🇭🇳" },
  { name: "Paraguay", code: "+595", flag: "🇵🇾" },
  { name: "El Salvador", code: "+503", flag: "🇸🇻" },
  { name: "Nicaragua", code: "+505", flag: "🇳🇮" },
  { name: "Costa Rica", code: "+506", flag: "🇨🇷" },
  { name: "Panamá", code: "+507", flag: "🇵🇦" },
  { name: "Uruguay", code: "+598", flag: "🇺🇾" },
  { name: "Puerto Rico", code: "+1", flag: "🇵🇷" },
  { name: "Brasil", code: "+55", flag: "🇧🇷" },
  { name: "Portugal", code: "+351", flag: "🇵🇹" },
  { name: "Canadá", code: "+1", flag: "🇨🇦" },
  { name: "Reino Unido", code: "+44", flag: "🇬🇧" },
  { name: "Francia", code: "+33", flag: "🇫🇷" },
  { name: "Italia", code: "+39", flag: "🇮🇹" },
  { name: "Alemania", code: "+49", flag: "🇩🇪" },
  { name: "Otro", code: "+", flag: "🌍" },
];

// --- DATA: PREGUNTAS ---
const questions = [
  {
    text: "¿Qué tan seguro te sientes usando tu voz frente a otros?",
    options: [
      { text: "Nada seguro", score: 0 },
      { text: "Un poco seguro", score: 1 },
      { text: "Bastante seguro", score: 2 },
      { text: "Muy seguro", score: 3 },
    ],
  },
  {
    text: "¿Qué tan clara consideras tu dicción al hablar?",
    options: [
      { text: "Me cuesta articular", score: 0 },
      { text: "A veces es clara", score: 1 },
      { text: "Casi siempre es clara", score: 2 },
      { text: "Muy clara y natural", score: 3 },
    ],
  },
  {
    text: "¿Lees en voz alta con naturalidad?",
    options: [
      { text: "Me cuesta mucho", score: 0 },
      { text: "A veces me trabo", score: 1 },
      { text: "Lo hago bastante bien", score: 2 },
      { text: "Lo disfruto y se me da fácil", score: 3 },
    ],
  },
  {
    text: "¿Qué tan motivado estás para entrenar tu voz?",
    options: [
      { text: "Poco motivado", score: 0 },
      { text: "Algo motivado", score: 1 },
      { text: "Muy motivado", score: 2 },
      { text: "Totalmente decidido", score: 3 },
    ],
  },
  {
    text: "¿Te interesa generar ingresos con tu voz?",
    options: [
      { text: "No realmente", score: 0 },
      { text: "Podría ser", score: 1 },
      { text: "Sí, me interesa", score: 2 },
      { text: "Sí, es una meta real", score: 3 },
    ],
  },
  {
    text: "¿Qué tan disciplinado eres con procesos de aprendizaje?",
    options: [
      { text: "Me cuesta mantener hábitos", score: 0 },
      { text: "Lo intento, pero fallo", score: 1 },
      { text: "Soy constante", score: 2 },
      { text: "Tengo excelente disciplina", score: 3 },
    ],
  },
  {
    text: "¿Te sientes cómodo aprendiendo en clases online?",
    options: [
      { text: "Nada cómodo", score: 0 },
      { text: "A veces me cuesta", score: 1 },
      { text: "Bastante cómodo", score: 2 },
      { text: "Muy cómodo", score: 3 },
    ],
  },
  {
    text: "¿Cuánto te interesa la industria de la voz?",
    options: [
      { text: "Muy poco", score: 0 },
      { text: "Algo", score: 1 },
      { text: "Mucho", score: 2 },
      { text: "Es lo que quiero hacer", score: 3 },
    ],
  },
  {
    text: "¿Qué tan comprometido estás con tu crecimiento personal?",
    options: [
      { text: "Muy poco", score: 0 },
      { text: "A medias", score: 1 },
      { text: "Bastante", score: 2 },
      { text: "Totalmente comprometido", score: 3 },
    ],
  },
  {
    text: "¿Estás dispuesto a invertir en ti para desarrollar tu voz?",
    options: [
      { text: "Ahora no", score: 0 },
      { text: "Tal vez más adelante", score: 1 },
      { text: "Sí, si vale la pena", score: 2 },
      { text: "Sí, estoy listo", score: 3 },
    ],
  },
];

// --- COMPONENTES ---

const App = () => {
  const [screen, setScreen] = useState<"intro" | "quiz" | "result">("intro");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>(
    new Array(questions.length).fill(null)
  );
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    country: "",
  });

  const handleStart = (data: typeof userData) => {
    setUserData(data);
    setScreen("quiz");
  };

  const handleAnswer = (score: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = score;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setScreen("result");
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="app-container">
      <div className="logo-placeholder">ACADEMIA OTTO SALAMANCA</div>

      {screen === "intro" && <IntroScreen onStart={handleStart} />}

      {screen === "quiz" && (
        <QuizScreen
          questionIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          questionData={questions[currentQuestionIndex]}
          selectedScore={userAnswers[currentQuestionIndex]}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {screen === "result" && (
        <ResultScreen answers={userAnswers} userData={userData} />
      )}
    </div>
  );
};

const IntroScreen = ({ onStart }: { onStart: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
  });
  
  // Estado separado para el teléfono
  const [phoneData, setPhoneData] = useState({
    dialCode: "+57", // Default Colombia
    number: ""
  });

  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    setIsValid(
      formData.name.trim() !== "" &&
        formData.email.trim() !== "" &&
        formData.email.includes("@") &&
        phoneData.number.trim() !== ""
    );
  }, [formData, phoneData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      onStart({
        ...formData,
        whatsapp: `${phoneData.dialCode} ${phoneData.number}`
      });
    }
  };

  return (
    <section className="fade-in">
      <h1>Evaluador de Potencial Vocal (EPV)</h1>
      <p>
        Evalúa tu potencial vocal en 2 minutos. Descubre si tienes el perfil para
        convertir tu voz en una profesión.
      </p>
      <p style={{ fontSize: "0.9rem", color: "#666" }}>
        Al finalizar obtendrás tu nivel y podrás agendar una asesoría gratuita.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nombre completo</label>
          <input
            type="text"
            id="name"
            placeholder="Tu nombre"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            id="email"
            placeholder="ejemplo@correo.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="whatsapp">WhatsApp</label>
          <div className="input-group">
            <select
              className="dial-code-select"
              value={phoneData.dialCode}
              onChange={(e) => setPhoneData({...phoneData, dialCode: e.target.value})}
            >
              {countries.map((c, i) => (
                <option key={i} value={c.code}>
                  {c.flag} {c.name} ({c.code})
                </option>
              ))}
            </select>
            <input
              type="tel"
              id="whatsapp"
              placeholder="Número móvil"
              value={phoneData.number}
              onChange={(e) =>
                setPhoneData({ ...phoneData, number: e.target.value })
              }
              required
              style={{ flex: 1 }}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="country">País</label>
          <select
            id="country"
            value={formData.country}
            onChange={(e) =>
              setFormData({ ...formData, country: e.target.value })
            }
          >
            <option value="">Selecciona tu país...</option>
            {countries.map((c, i) => (
               <option key={i} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!isValid}
          id="start-btn"
        >
          Comenzar test
        </button>
      </form>
    </section>
  );
};

const QuizScreen = ({
  questionIndex,
  totalQuestions,
  questionData,
  selectedScore,
  onAnswer,
  onNext,
  onBack,
}: {
  questionIndex: number;
  totalQuestions: number;
  questionData: any;
  selectedScore: number | null;
  onAnswer: (score: number) => void;
  onNext: () => void;
  onBack: () => void;
}) => {
  const progressPercent = (questionIndex / totalQuestions) * 100;

  return (
    <section className="fade-in">
      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>
      <div className="step-indicator">
        Pregunta {questionIndex + 1} de {totalQuestions}
      </div>

      <h2 className="question-text">{questionData.text}</h2>

      <div className="options-grid">
        {questionData.options.map((opt: any, idx: number) => (
          <button
            key={idx}
            className={`option-btn ${selectedScore === opt.score ? "selected" : ""}`}
            onClick={() => onAnswer(opt.score)}
          >
            <span>{opt.text}</span>
          </button>
        ))}
      </div>

      <div className="navigation-buttons">
        <button
          className="btn btn-secondary"
          onClick={onBack}
          style={{ width: "30%", visibility: questionIndex === 0 ? "hidden" : "visible" }}
        >
          ← Volver
        </button>
        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={selectedScore === null}
        >
          Siguiente
        </button>
      </div>
    </section>
  );
};

const ResultScreen = ({
  answers,
  userData,
}: {
  answers: number[];
  userData: any;
}) => {
  const totalScore = answers.reduce((a, b) => (a || 0) + (b || 0), 0);
  let level = "";
  let message = "";
  let ctaText = "";

  if (totalScore >= 24) {
    level = "Nivel Alto";
    message =
      "Tienes un potencial vocal extraordinario. Estás listo para convertir tu voz en una fuente real de ingresos. Agenda tu asesoría cuanto antes.";
    ctaText = "Agenda tu asesoría ahora";
  } else if (totalScore >= 20) {
    level = "Nivel Medio-Alto";
    message =
      "Tienes un gran potencial. Solo necesitas técnica y guía profesional. Te recomiendo agendar tu asesoría esta semana.";
    ctaText = "Reserva tu asesoría";
  } else if (totalScore >= 15) {
    level = "Nivel Medio";
    message =
      "Tu voz tiene capacidad, pero necesitas una evaluación profesional para saber si este camino es para ti. Agenda tu asesoría para obtener claridad.";
    ctaText = "Agenda tu asesoría aquí";
  } else {
    level = "Nivel Inicial";
    message =
      "Hoy necesitas orientación inicial, pero eso está bien. Agenda tu asesoría para descubrir si la industria de la voz es tu camino.";
    ctaText = "Solicitar asesoría";
  }

  // Enviar a Make (side effect)
  useEffect(() => {
    if (WEBHOOK_URL && !WEBHOOK_URL.includes("TU_WEBHOOK")) {
      fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...userData,
          puntaje_total: totalScore,
          nivel: level,
          fecha_hora: new Date().toISOString(),
        }),
      }).catch((err) => console.error("Error Make hook:", err));
    } else {
      console.log("Simulación Make:", {
        ...userData,
        puntaje_total: totalScore,
        nivel: level,
      });
    }
  }, []);

  return (
    <section className="fade-in result-card">
      <div className="progress-container" style={{ marginBottom: "20px" }}>
        <div className="progress-bar" style={{ width: "100%" }}></div>
      </div>
      
      <div className="result-level">{level}</div>
      <h2 className="result-title">Tu Resultado</h2>
      <p>{message}</p>

      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary"
      >
        {ctaText}
      </a>

      <span className="calendly-link-text">
        Agenda tu asesoría personalizada aquí: <br />
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
          Enlace directo a Calendly
        </a>
      </span>
    </section>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(<App />);