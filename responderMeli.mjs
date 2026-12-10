import { chamar as chamarMeli } from "./meli.mjs";

export async function responderPerguntaMeli(questionId, texto) {
  const resposta = await chamarMeli("/answers", {
    method: "POST",
    body: JSON.stringify({
      question_id: Number(questionId),
      text: texto,
    }),
  });

  return resposta;
}

export async function responderMensagemPosVenda(
  packId,
  sellerId,
  buyerId,
  texto
) {
  const resposta = await chamarMeli(
    `/messages/packs/${encodeURIComponent(packId)}/sellers/${encodeURIComponent(sellerId)}?tag=post_sale`,
    {
      method: "POST",
      body: JSON.stringify({
        from: {
          user_id: Number(sellerId),
        },
        to: {
          user_id: Number(buyerId),
        },
        text: texto,
      }),
    }
  );

  return resposta;
}

export async function responderReclamacaoMeli(claimId, texto) {
  const resposta = await chamarMeli(
    `/post-purchase/v1/claims/${encodeURIComponent(claimId)}/actions/message`,
    {
      method: "POST",
      body: JSON.stringify({
        receiver_role: "complainant",
        message: texto,
      }),
    }
  );

  return resposta;
}
