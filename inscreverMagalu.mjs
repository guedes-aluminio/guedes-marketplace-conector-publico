import { chamarMagalu } from "./magalu.mjs";

const URL_WEBHOOK =
  "https://shopee-kommo-conector.onrender.com/magalu/notificacoes";

const TOPICOS = ["ps-chat-notification", "ps-chat_conversation"];

async function inscrever() {
  console.log("--- Tentativa 4: webhook como string ---");

  const resposta = await chamarMagalu("/v0/onboarding/signup", {
    method: "PUT",
    base: "marketplace",
    body: JSON.stringify({
      webhook: URL_WEBHOOK,
      topics: TOPICOS,
    }),
  });

  console.log("status:", resposta.status);
  console.log("resposta:", resposta.texto);
}

inscrever().catch((e) => {
  console.log("ERRO ao inscrever webhook:", e?.message || e);
});
