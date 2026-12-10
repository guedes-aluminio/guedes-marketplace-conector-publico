import { chamarMagalu } from "./magalu.mjs";

async function testar(nome, caminho, base) {
  console.log(`--- ${nome} (base: ${base || "services"}) ---`);

  try {
    const opcoes = base ? { base } : {};
    const resposta = await chamarMagalu(caminho, opcoes);

    console.log("status:", resposta.status);
    console.log("resposta:", resposta.texto?.slice(0, 3000));
  } catch (e) {
    console.log("ERRO:", e?.message || e);
  }

  console.log("");
}

async function rodar() {
  await testar("GET /v0/questions (services)", "/v0/questions");
  await testar(
    "GET /v0/questions (marketplace)",
    "/v0/questions",
    "marketplace"
  );
  await testar("GET /v0/conversations (services)", "/v0/conversations");
  await testar(
    "GET /v0/conversations (marketplace)",
    "/v0/conversations",
    "marketplace"
  );
}

rodar().catch((e) => {
  console.log("ERRO GERAL:", e?.message || e);
});
