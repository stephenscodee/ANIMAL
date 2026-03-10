import { useState, useEffect, useRef } from "react";

const animals = {
  lion: {
    emoji: "🦁",
    name: "León",
    latin: "Panthera leo",
    color: "#D4943A",
    glow: "rgba(212,148,58,0.5)",
    bg: "rgba(212,148,58,0.08)",
    traits: ["Liderazgo nato", "Confianza irradiante", "Visión estratégica"],
    shadow: "El que guía sin pedirlo. Tu presencia organiza el caos.",
    pattern:
      "M50,20 C70,20 85,35 85,55 C85,75 70,90 50,90 C30,90 15,75 15,55 C15,35 30,20 50,20Z",
  },
  fox: {
    emoji: "🦊",
    name: "Zorro",
    latin: "Vulpes vulpes",
    color: "#C4602A",
    glow: "rgba(196,96,42,0.5)",
    bg: "rgba(196,96,42,0.08)",
    traits: ["Inteligencia táctica", "Adaptabilidad", "Pensamiento lateral"],
    shadow:
      "El que ve lo que otros ignoran. Tu mente encuentra caminos invisibles.",
    pattern:
      "M50,15 L65,30 L80,25 L70,45 L85,60 L60,55 L50,75 L40,55 L15,60 L30,45 L20,25 L35,30Z",
  },
  dolphin: {
    emoji: "🐬",
    name: "Delfín",
    latin: "Tursiops truncatus",
    color: "#2A7EC4",
    glow: "rgba(42,126,196,0.5)",
    bg: "rgba(42,126,196,0.08)",
    traits: ["Inteligencia social", "Empatía profunda", "Comunicación fluida"],
    shadow:
      "El que conecta mundos. Tu energía crea comunidad donde hay extraños.",
    pattern: "M20,50 Q35,20 50,50 Q65,80 80,50 Q65,20 50,50 Q35,80 20,50Z",
  },
  wolf: {
    emoji: "🐺",
    name: "Lobo",
    latin: "Canis lupus",
    color: "#7A8CA0",
    glow: "rgba(122,140,160,0.5)",
    bg: "rgba(122,140,160,0.08)",
    traits: ["Lealtad absoluta", "Trabajo en manada", "Instinto certero"],
    shadow: "El guardián del grupo. Tu fuerza se multiplica en lo colectivo.",
    pattern:
      "M50,10 L60,35 L85,35 L65,52 L73,77 L50,62 L27,77 L35,52 L15,35 L40,35Z",
  },
  owl: {
    emoji: "🦉",
    name: "Búho",
    latin: "Strix nebulosa",
    color: "#8B6FA0",
    glow: "rgba(139,111,160,0.5)",
    bg: "rgba(139,111,160,0.08)",
    traits: [
      "Sabiduría analítica",
      "Perspectiva elevada",
      "Paciencia observadora",
    ],
    shadow:
      "El que ve en la oscuridad. Tu profundidad intelectual ilumina lo complejo.",
    pattern:
      "M50,15 C65,15 78,25 80,40 C82,55 75,68 60,75 L50,85 L40,75 C25,68 18,55 20,40 C22,25 35,15 50,15Z",
  },
  turtle: {
    emoji: "🐢",
    name: "Tortuga",
    latin: "Chelonia mydas",
    color: "#4A8C5A",
    glow: "rgba(74,140,90,0.5)",
    bg: "rgba(74,140,90,0.08)",
    traits: [
      "Resiliencia legendaria",
      "Constancia poderosa",
      "Sabiduría silenciosa",
    ],
    shadow:
      "El que llega siempre. Tu perseverancia construye lo que otros solo sueñan.",
    pattern: "M50,20 L70,35 L75,55 L60,70 L40,70 L25,55 L30,35Z",
  },
  tiger: {
    emoji: "🐅",
    name: "Tigre",
    latin: "Panthera tigris",
    color: "#C47A2A",
    glow: "rgba(196,122,42,0.5)",
    bg: "rgba(196,122,42,0.08)",
    traits: [
      "Intensidad enfocada",
      "Excelencia competitiva",
      "Fuerza independiente",
    ],
    shadow:
      "El que caza en solitario. Tu determinación no conoce la rendición.",
    pattern: "M30,20 L70,20 L85,50 L70,80 L30,80 L15,50Z",
  },
  bear: {
    emoji: "🐻",
    name: "Oso",
    latin: "Ursus arctos",
    color: "#8C5A2A",
    glow: "rgba(140,90,42,0.5)",
    bg: "rgba(140,90,42,0.08)",
    traits: [
      "Protección instintiva",
      "Fuerza serena",
      "Presencia tranquilizadora",
    ],
    shadow:
      "El refugio de los demás. Tu fortaleza crea seguridad donde hay miedo.",
    pattern:
      "M50,15 C68,15 82,30 82,50 C82,70 68,85 50,85 C32,85 18,70 18,50 C18,30 32,15 50,15Z",
  },
};

const questions = [
  {
    text: "Prefiero liderar un grupo antes que seguirlo.",
    weights: {
      lion: 5,
      tiger: 4,
      wolf: 3,
      fox: 2,
      owl: 1,
      dolphin: 1,
      turtle: -1,
      bear: 2,
    },
  },
  {
    text: "Encuentro soluciones creativas donde otros ven callejones sin salida.",
    weights: {
      fox: 5,
      owl: 4,
      dolphin: 3,
      lion: 2,
      tiger: 1,
      wolf: 1,
      turtle: 2,
      bear: -1,
    },
  },
  {
    text: "Las conexiones sociales me dan energía y propósito.",
    weights: {
      dolphin: 5,
      wolf: 4,
      lion: 3,
      bear: 2,
      fox: 1,
      owl: -2,
      turtle: -1,
      tiger: -2,
    },
  },
  {
    text: "La lealtad hacia mi grupo es innegociable para mí.",
    weights: {
      wolf: 5,
      bear: 4,
      dolphin: 3,
      lion: 2,
      turtle: 2,
      tiger: -1,
      fox: 1,
      owl: 1,
    },
  },
  {
    text: "Prefiero analizar profundamente antes de actuar.",
    weights: {
      owl: 5,
      turtle: 4,
      fox: 3,
      bear: 2,
      dolphin: 1,
      lion: -1,
      tiger: -2,
      wolf: 1,
    },
  },
  {
    text: "La constancia y la paciencia son mis mayores virtudes.",
    weights: {
      turtle: 5,
      bear: 4,
      owl: 3,
      wolf: 2,
      dolphin: 1,
      fox: 1,
      lion: -1,
      tiger: -2,
    },
  },
  {
    text: "La competición me motiva y saca lo mejor de mí.",
    weights: {
      tiger: 5,
      lion: 4,
      fox: 3,
      wolf: 2,
      dolphin: 1,
      owl: -1,
      turtle: -2,
      bear: 1,
    },
  },
  {
    text: "Siento un impulso natural de proteger a quienes me importan.",
    weights: {
      bear: 5,
      wolf: 4,
      lion: 3,
      dolphin: 3,
      turtle: 2,
      tiger: 1,
      fox: 1,
      owl: 1,
    },
  },
  {
    text: "Me adapto con facilidad a entornos cambiantes.",
    weights: {
      fox: 5,
      dolphin: 4,
      tiger: 3,
      wolf: 2,
      lion: 2,
      owl: 1,
      turtle: -2,
      bear: -1,
    },
  },
  {
    text: "Prefiero actuar solo que depender de un equipo.",
    weights: {
      tiger: 5,
      owl: 4,
      fox: 3,
      turtle: 3,
      lion: 2,
      wolf: -3,
      dolphin: -2,
      bear: 1,
    },
  },
  {
    text: "Las personas suelen acudir a mí en busca de consejo.",
    weights: {
      owl: 5,
      lion: 4,
      bear: 4,
      wolf: 3,
      dolphin: 3,
      fox: 2,
      turtle: 2,
      tiger: 1,
    },
  },
  {
    text: "Prefiero un ritmo constante y estable al caos de la urgencia.",
    weights: {
      turtle: 5,
      bear: 4,
      owl: 3,
      wolf: 2,
      dolphin: 2,
      lion: -1,
      tiger: -3,
      fox: -1,
    },
  },
];

function computeAnimalFallback(answers) {
  const scores = Object.fromEntries(Object.keys(animals).map((k) => [k, 0]));
  answers.forEach((val, i) => {
    if (val === null) return;
    const factor = val - 3; // -2 to 2
    const w = questions[i].weights;
    Object.keys(w).forEach((a) => {
      scores[a] += factor * w[a];
    });
  });
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

async function predictAnimalAPI(answers) {
  try {
    const response = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    if (!response.ok) throw new Error("API expansion failed");
    const data = await response.json();
    return data.animal;
  } catch (error) {
    console.warn(
      "Backend API not reachable, using local fallback logic.",
      error,
    );
    return computeAnimalFallback(answers);
  }
}

function ParticleField({ color }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        const rgba = color
          .replace("rgb", "rgba")
          .replace(")", `,${p.opacity})`);
        ctx.fillStyle = rgba;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateSize);
    };
  }, [color]);
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

function AnimalOrb({ animalKey, size = 120, animate = true }) {
  const a = animals[animalKey];
  const [scale, setScale] = useState(1);
  useEffect(() => {
    if (!animate) return;
    const iv = setInterval(() => setScale((s) => (s === 1 ? 1.04 : 1)), 2000);
    return () => clearInterval(iv);
  }, [animate]);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle at 35% 35%, ${a.color}40, ${a.color}10)`,
        border: `1px solid ${a.color}50`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.42,
        transition: "transform 2s ease",
        transform: `scale(${scale})`,
        boxShadow: `0 0 ${size * 0.3}px ${a.glow}, 0 0 ${size * 0.6}px ${a.glow}40`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: `1px solid ${a.color}20`,
          transform: "scale(1.15)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: `1px solid ${a.color}10`,
          transform: "scale(1.3)",
        }}
      />
      {a.emoji}
    </div>
  );
}

export default function App() {
  const [phase, setPhase] = useState("landing");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [aiNarrative, setAiNarrative] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const handleSelect = (val) => {
    if (transitioning) return;
    setSelected(val);
    setTimeout(() => {
      const newAnswers = [...answers];
      newAnswers[current] = val;
      setAnswers(newAnswers);
      setTransitioning(true);
      setTimeout(async () => {
        if (current < questions.length - 1) {
          setCurrent((c) => c + 1);
          setSelected(null);
          setTransitioning(false);
        } else {
          setPhase("revealing");
          const animalResult = await predictAnimalAPI(newAnswers);
          setResult(animalResult);
          setTimeout(() => {
            setRevealed(true);
            fetchNarrative(animalResult);
          }, 800);
        }
      }, 300);
    }, 400);
  };

  const fetchNarrative = async (animalKey) => {
    setLoadingAI(true);
    const a = animals[animalKey];
    // In a real app we would call an AI API here.
    // Since we don't have the Anthropic key in the frontend, we use the fallback narrative.
    // However, I'll simulate a delay for the atmospheric effect.
    setTimeout(() => {
      setAiNarrative(a.shadow);
      setLoadingAI(false);
    }, 1500);
  };

  useEffect(() => {
    const filled = answers.filter((a) => a !== null).length;
    setProgress((filled / questions.length) * 100);
  }, [answers]);

  const restart = () => {
    setPhase("landing");
    setCurrent(0);
    setAnswers(Array(questions.length).fill(null));
    setSelected(null);
    setResult(null);
    setAiNarrative("");
    setRevealed(false);
    setProgress(0);
    setTransitioning(false);
  };

  const animalList = Object.entries(animals);
  const currentAnimal = result ? animals[result] : null;

  const optionLabels = [
    "Totalmente en desacuerdo",
    "En desacuerdo",
    "Neutral",
    "De acuerdo",
    "Totalmente de acuerdo",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#060A06",
        fontFamily: "'Playfair Display', serif",
        color: "#E8E8DC",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Libre+Baskerville:ital,wght@0,400;1,400&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes revealScale { from{opacity:0;transform:scale(0.7)} to{opacity:1;transform:scale(1)} }
        @keyframes shimmer { 0%{background-position:200%} 100%{background-position:-200%} }
        @keyframes rotate { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes breathe { 0%,100%{opacity:0.15} 50%{opacity:0.35} }
        .q-enter { animation: fadeUp 0.5s ease forwards; }
        .q-exit { animation: fadeUp 0.3s ease reverse forwards; }
        .option:hover { transform: translateX(6px) !important; }
        .option:active { transform: scale(0.97) !important; }
        .start-cta:hover { letter-spacing: 8px !important; }
        .animal-card:hover { transform: scale(1.05) translateY(-4px) !important; }
      `}</style>

      {/* Atmospheric background */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse at 20% 80%, rgba(34,50,20,0.4) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(20,30,15,0.3) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Noise texture overlay */}
      <svg
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.03,
          pointerEvents: "none",
        }}
      >
        <filter id="noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      {/* LANDING */}
      {phase === "landing" && (
        <div
          style={{
            textAlign: "center",
            maxWidth: 680,
            animation: "fadeUp 0.8s ease",
          }}
        >
          <div
            style={{
              fontSize: 10,
              letterSpacing: 10,
              color: "rgba(180,200,140,0.5)",
              marginBottom: "3rem",
              fontFamily: "'Libre Baskerville', serif",
              fontStyle: "italic",
            }}
          >
            psicología arquetípica · inteligencia artificial · naturaleza
          </div>

          {/* Floating animal icons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1.5rem",
              marginBottom: "3rem",
              flexWrap: "wrap",
            }}
          >
            {animalList.map(([key, a], i) => (
              <div
                key={key}
                style={{
                  fontSize: "1.8rem",
                  animation: `float ${3 + i * 0.4}s ease-in-out infinite`,
                  animationDelay: `${i * 0.3}s`,
                  opacity: 0.6,
                  cursor: "default",
                  filter: `drop-shadow(0 0 8px ${a.color})`,
                }}
              >
                {a.emoji}
              </div>
            ))}
          </div>

          <h1
            style={{
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              margin: "0 0 0.5rem 0",
              letterSpacing: "-1px",
            }}
          >
            ¿Qué animal
          </h1>
          <h1
            style={{
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.1,
              margin: "0 0 2rem 0",
              background: "linear-gradient(135deg, #8BC47A, #C4D48B, #8BC47A)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer 5s linear infinite",
            }}
          >
            eres tú?
          </h1>

          <p
            style={{
              fontFamily: "'Libre Baskerville', serif",
              fontStyle: "italic",
              fontSize: "1.1rem",
              lineHeight: 1.85,
              color: "rgba(232,232,220,0.55)",
              maxWidth: 480,
              margin: "0 auto 3rem",
            }}
          >
            Durante milenios, los humanos vieron su propia naturaleza reflejada
            en los animales. Doce preguntas. Un arquetipo. Una inteligencia
            artificial que narra tu esencia.
          </p>

          <button
            className="start-cta"
            onClick={() => setPhase("test")}
            style={{
              background: "transparent",
              border: "1px solid rgba(139,196,122,0.35)",
              color: "rgba(139,196,122,0.85)",
              padding: "1.1rem 3rem",
              fontSize: 10,
              letterSpacing: 6,
              cursor: "pointer",
              fontFamily: "'Libre Baskerville', serif",
              transition: "all 0.5s ease",
            }}
          >
            DESCUBRIR MI ANIMAL
          </button>

          <div
            style={{
              marginTop: "4rem",
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "0.75rem",
              opacity: 0.4,
            }}
          >
            {animalList.map(([key, a]) => (
              <div
                key={key}
                style={{
                  textAlign: "center",
                  fontSize: "0.65rem",
                  letterSpacing: 2,
                  color: a.color,
                  fontFamily: "'Libre Baskerville', serif",
                }}
              >
                {a.emoji} {a.name.toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TEST */}
      {phase === "test" && (
        <div style={{ width: "100%", maxWidth: 600 }}>
          {/* Header */}
          <div style={{ marginBottom: "3.5rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
              }}
            >
              <span
                style={{
                  fontSize: 9,
                  letterSpacing: 5,
                  color: "rgba(232,232,220,0.3)",
                  fontFamily: "'Libre Baskerville', serif",
                }}
              >
                {current + 1} / {questions.length}
              </span>
              <div style={{ display: "flex", gap: "4px" }}>
                {questions.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background:
                        i < current
                          ? "rgba(139,196,122,0.7)"
                          : i === current
                            ? "#8BC47A"
                            : "rgba(255,255,255,0.08)",
                      boxShadow:
                        i === current
                          ? "0 0 6px rgba(139,196,122,0.6)"
                          : "none",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </div>
            </div>
            <div style={{ height: 1, background: "rgba(255,255,255,0.04)" }}>
              <div
                style={{
                  height: "100%",
                  background: "linear-gradient(90deg, #8BC47A, #C4D48B)",
                  width: `${progress}%`,
                  transition: "width 0.5s ease",
                  boxShadow: "0 0 10px rgba(139,196,122,0.4)",
                }}
              />
            </div>
          </div>

          {/* Question */}
          <div className={transitioning ? "q-exit" : "q-enter"} key={current}>
            <div style={{ marginBottom: "2.5rem" }}>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: 5,
                  color: "rgba(139,196,122,0.4)",
                  marginBottom: "1.25rem",
                  fontFamily: "'Libre Baskerville', serif",
                }}
              >
                PREGUNTA {current + 1}
              </div>
              <p
                style={{
                  fontSize: "clamp(1.4rem, 3.5vw, 2rem)",
                  fontWeight: 400,
                  fontStyle: "italic",
                  lineHeight: 1.4,
                  margin: 0,
                  color: "rgba(232,232,220,0.9)",
                }}
              >
                "{questions[current].text}"
              </p>
            </div>

            {/* Options */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
              }}
            >
              {[1, 2, 3, 4, 5].map((val) => {
                const isSelected = selected === val;
                return (
                  <button
                    key={val}
                    className="option"
                    onClick={() => handleSelect(val)}
                    style={{
                      background: isSelected
                        ? "rgba(139,196,122,0.12)"
                        : "rgba(255,255,255,0.02)",
                      border: `1px solid ${isSelected ? "rgba(139,196,122,0.5)" : "rgba(255,255,255,0.06)"}`,
                      borderLeft: `3px solid ${isSelected ? "#8BC47A" : "transparent"}`,
                      color: isSelected ? "#8BC47A" : "rgba(232,232,220,0.55)",
                      padding: "0.9rem 1.5rem",
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "'Libre Baskerville', serif",
                      fontStyle: "italic",
                      fontSize: "0.9rem",
                      transition: "all 0.2s ease",
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    <span
                      style={{
                        minWidth: 18,
                        height: 18,
                        borderRadius: "50%",
                        border: `1px solid ${isSelected ? "#8BC47A" : "rgba(255,255,255,0.15)"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 8,
                        color: isSelected ? "#8BC47A" : "transparent",
                        flexShrink: 0,
                      }}
                    >
                      {isSelected ? "●" : "○"}
                    </span>
                    {optionLabels[val - 1]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* REVEALING / RESULT */}
      {(phase === "revealing" || phase === "result") && result && (
        <div
          style={{
            textAlign: "center",
            maxWidth: 700,
            width: "100%",
            animation: "fadeIn 0.6s ease",
          }}
        >
          {/* Particle field with animal color */}
          <ParticleField
            color={currentAnimal.color
              .replace("#", "rgb(")
              .replace(
                /(..)(..)(..)/,
                (_, r, g, b) =>
                  `${parseInt(r, 16)},${parseInt(g, 16)},${parseInt(b, 16)})`,
              )}
          />

          {/* Animal reveal */}
          <div
            style={{
              marginBottom: "2rem",
              animation: revealed
                ? "revealScale 0.8s cubic-bezier(0.16,1,0.3,1) forwards"
                : "none",
              opacity: revealed ? 1 : 0,
            }}
          >
            <div
              style={{
                fontSize: 9,
                letterSpacing: 8,
                color: `${currentAnimal.color}80`,
                marginBottom: "2rem",
                fontFamily: "'Libre Baskerville', serif",
              }}
            >
              TU ESPÍRITU ANIMAL
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "1.5rem",
              }}
            >
              <AnimalOrb animalKey={result} size={160} />
            </div>

            <h2
              style={{
                fontSize: "clamp(3rem, 8vw, 5rem)",
                fontWeight: 700,
                margin: "0 0 0.25rem 0",
                letterSpacing: "-1px",
                background: `linear-gradient(135deg, ${currentAnimal.color}, #E8E8DC, ${currentAnimal.color})`,
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shimmer 4s linear infinite",
              }}
            >
              {currentAnimal.name}
            </h2>
            <div
              style={{
                fontSize: "0.85rem",
                fontStyle: "italic",
                color: `${currentAnimal.color}60`,
                letterSpacing: 3,
                marginBottom: "2rem",
                fontFamily: "'Libre Baskerville', serif",
              }}
            >
              {currentAnimal.latin}
            </div>
          </div>

          {/* Traits */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1rem",
              marginBottom: "2.5rem",
              flexWrap: "wrap",
              animation: revealed ? "fadeUp 0.8s 0.4s ease both" : "none",
            }}
          >
            {currentAnimal.traits.map((t, i) => (
              <div
                key={i}
                style={{
                  border: `1px solid ${currentAnimal.color}30`,
                  padding: "0.5rem 1.2rem",
                  fontSize: "0.75rem",
                  letterSpacing: 3,
                  color: `${currentAnimal.color}90`,
                  fontFamily: "'Libre Baskerville', serif",
                  background: `${currentAnimal.color}08`,
                }}
              >
                {t.toUpperCase()}
              </div>
            ))}
          </div>

          {/* AI Narrative */}
          <div
            style={{
              borderTop: `1px solid ${currentAnimal.color}20`,
              borderBottom: `1px solid ${currentAnimal.color}20`,
              padding: "2rem",
              marginBottom: "2.5rem",
              animation: revealed ? "fadeUp 0.8s 0.6s ease both" : "none",
              opacity: revealed ? 1 : 0,
            }}
          >
            <div
              style={{
                fontSize: 8,
                letterSpacing: 6,
                color: `${currentAnimal.color}50`,
                marginBottom: "1.25rem",
                fontFamily: "'Libre Baskerville', serif",
              }}
            >
              RETRATO GENERADO POR INTELIGENCIA ARTIFICIAL
            </div>
            {loadingAI ? (
              <div
                style={{
                  fontStyle: "italic",
                  color: "rgba(232,232,220,0.25)",
                  animation: "breathe 1.5s infinite",
                  fontFamily: "'Libre Baskerville', serif",
                  fontSize: "1rem",
                }}
              >
                La IA contempla tu esencia animal...
              </div>
            ) : (
              <p
                style={{
                  fontFamily: "'Libre Baskerville', serif",
                  fontStyle: "italic",
                  fontSize: "1.1rem",
                  lineHeight: 1.9,
                  color: "rgba(232,232,220,0.75)",
                  margin: 0,
                }}
              >
                {aiNarrative}
              </p>
            )}
          </div>

          {/* All animals mini grid */}
          <div
            style={{
              marginBottom: "2.5rem",
              animation: revealed ? "fadeUp 0.8s 0.8s ease both" : "none",
              opacity: revealed ? 1 : 0,
            }}
          >
            <div
              style={{
                fontSize: 8,
                letterSpacing: 6,
                color: "rgba(232,232,220,0.2)",
                marginBottom: "1.5rem",
                fontFamily: "'Libre Baskerville', serif",
              }}
            >
              ARQUETIPO DENTRO DEL REINO ANIMAL
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "0.75rem",
              }}
            >
              {animalList.map(([key, a]) => (
                <div
                  key={key}
                  className="animal-card"
                  style={{
                    padding: "0.75rem 0.5rem",
                    textAlign: "center",
                    border: `1px solid ${key === result ? a.color + "50" : "rgba(255,255,255,0.04)"}`,
                    background: key === result ? `${a.color}12` : "transparent",
                    transition: "all 0.3s ease",
                    boxShadow: key === result ? `0 0 20px ${a.glow}` : "none",
                  }}
                >
                  <div
                    style={{
                      fontSize: "1.5rem",
                      marginBottom: "0.25rem",
                      filter:
                        key === result
                          ? `drop-shadow(0 0 6px ${a.color})`
                          : "grayscale(1) opacity(0.3)",
                    }}
                  >
                    {a.emoji}
                  </div>
                  <div
                    style={{
                      fontSize: 8,
                      letterSpacing: 2,
                      color: key === result ? a.color : "rgba(232,232,220,0.2)",
                      fontFamily: "'Libre Baskerville', serif",
                    }}
                  >
                    {a.name.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="start-cta"
            onClick={restart}
            style={{
              background: "transparent",
              border: `1px solid ${currentAnimal.color}30`,
              color: `${currentAnimal.color}70`,
              padding: "0.9rem 2.5rem",
              fontSize: 9,
              letterSpacing: 5,
              cursor: "pointer",
              fontFamily: "'Libre Baskerville', serif",
              transition: "all 0.5s ease",
            }}
          >
            DESCUBRIR DE NUEVO
          </button>
        </div>
      )}
    </div>
  );
}
