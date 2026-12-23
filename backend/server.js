// backend/server.js
import express from "express";
import cors from "cors";
import validator from "validator";
import process from "process";
import rateLimit from "express-rate-limit";

const app = express();
app.set("trust proxy", 1);
app.use(cors());
app.use(express.json());

const PORTA = process.env.PORT || 3000;

// Mensagens de erro por idioma
const mensagens = {
  pt: {
    email_required: "O e-mail é obrigatório.",
    email_invalid: "Por favor, insira um e-mail válido.",
    assunto_required: "O assunto é obrigatório.",
    mensagem_required: "A mensagem é obrigatória.",
    success: "Dados validados com sucesso!",
    rate_limit:
      "Limite de envios atingido. Por favor, tente novamente mais tarde.",
  },
  en: {
    email_required: "E-mail is required.",
    email_invalid: "Please enter a valid e-mail.",
    assunto_required: "Subject is required.",
    mensagem_required: "Message is required.",
    success: "Data validated successfully!",
    rate_limit: "Send limit reached. Please try again later.",
  },
  es: {
    email_required: "El e-mail es obligatorio.",
    email_invalid: "Por favor, introduce un e-mail válido.",
    assunto_required: "El asunto es obligatorio.",
    mensagem_required: "El mensaje es obligatorio.",
    success: "¡Datos validados con éxito!",
    rate_limit: "Límite de envíos alcanzado. Inténtalo de nuevo más tarde.",
  },
};

// Remove TODAS as tags HTML (qualquer coisa entre < e >) e retorna só o texto puro
function stripHtml(str) {
  return (str || "")
    .replace(/<[^>]*>/g, "") // apaga tudo que começa em < e termina em >
    .replace(/&nbsp;/g, "")
    .trim(); // apaga espaços do início e fim
}

// Detecta o idioma pelo header Accept-Language
function detectarIdioma(req) {
  const acceptLanguage = req.headers["accept-language"] || "";
  if (acceptLanguage.startsWith("pt")) return "pt";
  if (acceptLanguage.startsWith("es")) return "es";
  return "en";
}

const limitadorDeEmails = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora em milissegundos
  max: 3, // Máximo de 3 requisições por IP
  standardHeaders: true,
  legacyHeaders: false,
  // Função que dispara quando o limite é atingido
  handler: (req, res) => {
    const idioma = detectarIdioma(req);
    // Retorna erro 429 (Too Many Requests) com a mensagem traduzida
    return res.status(429).json({ error: mensagens[idioma].rate_limit });
  },
});

// Rota GET de teste
app.get("/api/email", (req, res) => {
  res.json({
    message: `Conexão estabelecida com sucesso! Servidor rodando na porta ${PORTA}`,
  });
});

// Rota POST de VALIDAÇÃO
app.post("/api/email", (req, res, next) => {
  const { email, assunto, mensagem } = req.body || {};
  const idioma = detectarIdioma(req);
  const msg = mensagens[idioma];

  // Aplica trim() nos campos de texto simples
  const emailTrimmed = typeof email === "string" ? email.trim() : "";
  const assuntoTrimmed = typeof assunto === "string" ? assunto.trim() : "";

  const mensagemTexto = stripHtml(typeof mensagem === "string" ? mensagem : "");

  // Validação individual de cada campo com mensagem personalizada
  if (!emailTrimmed) {
    return res.status(400).json({ error: msg.email_required });
  }

  if (!validator.isEmail(emailTrimmed)) {
    return res.status(400).json({ error: msg.email_invalid });
  }

  if (emailTrimmed === "cristianfilho2008@outlook.com") {
    return res.status(400).json({ error: msg.email_invalid });
  }

  if (!assuntoTrimmed) {
    return res.status(400).json({ error: msg.assunto_required });
  }

  if (!mensagemTexto) {
    return res.status(400).json({ error: msg.mensagem_required });
  }

  // Apenas formulários válidos consomem uma tentativa.
  return next();
}, limitadorDeEmails, (req, res) => {
  const msg = mensagens[detectarIdioma(req)];
  return res.status(200).json({
    success: true,
    message: msg.success,
  });
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando na porta ${PORTA}`);
});
