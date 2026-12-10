export function traduzirPerguntaMagalu(dados) {
  const q = dados?.question || {};
  const a = dados?.answer || null;

  return {
    message_id: dados?.id || q?.external_id || null,
    item_id: dados?.subject?.id || q?.product?.sku || null,
    item_titulo:
      dados?.subject?.extra?.name || q?.product?.description || null,
    remetente_id: q?.owner?.customer_id || q?.owner?.ref_key || null,
    remetente_nome: q?.owner?.name || null,
    destinatario_id: null,
    quando: q?.when_at || null,
    texto: q?.message || "",
    status: dados?.status || null,
    ja_respondida: Boolean(a?.message),
  };
}

export function traduzirMensagemMagalu(mensagem, conversa) {
  return {
    message_id: mensagem?.id || mensagem?.external_id || null,
    conversation_id: conversa?.id || null,
    item_titulo: conversa?.display_name || null,
    remetente_id: mensagem?.from_user?.id || null,
    remetente_tipo: mensagem?.from_user?.type || null,
    remetente_nome: mensagem?.from_user?.full_name || null,
    destinatario_id: mensagem?.to_user?.id || null,
    quando: mensagem?.when_at || null,
    texto: mensagem?.content || "",
  };
}

export function ehMensagemDoCliente(mensagem) {
  return mensagem?.from_user?.type === "CUSTOMER";
}
