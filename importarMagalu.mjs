import { chamarKommoMagalu, cfgMagaluKommo } from "./kommoMagalu.mjs";

export async function enviarPerguntaMagaluParaKommo(p) {
  if (!cfgMagaluKommo.scope_id) {
    console.log(
      "[magalu->kommo] scope_id ainda nao configurado, pulando envio"
    );
    return null;
  }

  const conversationId = `pergunta-magalu-${p.message_id}`;

  const texto = p.item_titulo
    ? `[Pergunta sobre: ${p.item_titulo}] ${p.texto}`
    : p.item_id
    ? `[Pergunta sobre o anuncio ${p.item_id}] ${p.texto}`
    : p.texto;

  const r = await chamarKommoMagalu(
    "POST",
    `/v2/origin/custom/${cfgMagaluKommo.scope_id}`,
    {
      event_type: "new_message",
      payload: {
        timestamp:
          Math.floor(new Date(p.quando).getTime() / 1000),

        msec_timestamp:
          new Date(p.quando).getTime(),

        msgid:
          `pergunta-magalu-${p.message_id}`,

        conversation_id:
          conversationId,

        sender: {
          id: String(p.remetente_id),
          name: p.remetente_nome || `Comprador Magalu ${p.remetente_id}`,
        },

        message: {
          type: "text",
          text: texto || "[pergunta sem texto]",
        },

        silent: false,
      },
    }
  );

  if (r.status === 200) {
    console.log("[magalu->kommo] pergunta enviada ao Kommo");
  } else {
    console.log(
      "[magalu->kommo] FALHOU no Kommo:",
      r.status,
      r.texto
    );
  }

  return r;
}

export async function enviarMensagemMagaluParaKommo(p) {
  if (!cfgMagaluKommo.scope_id) {
    console.log(
      "[magalu->kommo] scope_id ainda nao configurado, pulando envio"
    );
    return null;
  }

  const conversationId = p.conversation_id
    ? `posvenda-magalu-${p.conversation_id}`
    : `posvenda-magalu-${p.destinatario_id}-${p.remetente_id}`;

  const texto = p.item_titulo
    ? `[Mensagem sobre: ${p.item_titulo}] ${p.texto}`
    : p.texto;

  const r = await chamarKommoMagalu(
    "POST",
    `/v2/origin/custom/${cfgMagaluKommo.scope_id}`,
    {
      event_type: "new_message",
      payload: {
        timestamp:
          Math.floor(new Date(p.quando).getTime() / 1000),

        msec_timestamp:
          new Date(p.quando).getTime(),

        msgid:
          `posvenda-magalu-${p.message_id}`,

        conversation_id:
          conversationId,

        sender: {
          id: String(p.remetente_id),
          name: p.conversation_id
            ? `Venda ${p.conversation_id}`
            : p.remetente_nome || `Comprador Magalu ${p.remetente_id}`,
        },

        message: {
          type: "text",
          text: texto || "[mensagem sem texto]",
        },

        silent: false,
      },
    }
  );

  if (r.status === 200) {
    console.log("[magalu->kommo] mensagem pos-venda enviada ao Kommo");
  } else {
    console.log(
      "[magalu->kommo] FALHOU no Kommo (mensagem pos-venda):",
      r.status,
      r.texto
    );
  }

  return r;
}
