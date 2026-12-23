/* ==========================================================================
   Conekta · scripts/textos.mjs
   Lê o index.html e escreve todos os textos da página, numerados, em
   docs/copy/textos-da-pagina.md.

   Uso:  node scripts/textos.mjs

   O arquivo gerado serve para revisar o copy sem abrir código: a pessoa
   responde com o número do bloco, o trecho e a troca. Mudou um texto na
   página? Rode de novo.
   ========================================================================== */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(raiz, "index.html"), "utf8");

/** O que cada seção faz no funil. A ordem é a ordem da página. */
const SECOES = {
  cabecalho: ["Cabeçalho", "Fica em todas as telas"],
  topo: ["Abertura", "Etapa 2 do funil: a pessoa se reconhece"],
  "menos-aplicativos": ["Da bagunça ao lugar certo", "Etapa 3 do funil: o problema vira solução"],
  "por-dentro": ["Por dentro do aplicativo", "Etapa 4 do funil: ver para crer"],
  whatsapp: ["WhatsApp", "Etapa 4 do funil: ver para crer"],
  ias: ["As 15 IAs", "Etapa 4 do funil: ver para crer"],
  familia: ["Família", "Etapa 5 do funil: a dúvida de privacidade"],
  planos: ["Planos", "Etapa 6 do funil: a oferta"],
  perguntas: ["Perguntas", "Etapa 7 do funil: as últimas objeções"],
  comecar: ["Fechamento", "Etapa 8 do funil: a decisão"],
  rodape: ["Rodapé", "Fica no fim da página"],
  barra: ["Barra do celular", "Só no celular, entre a abertura e os planos"],
};

const entidades = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&nbsp;": " " };
const limpo = (s) => s.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/&(amp|lt|gt|quot|nbsp);/g, (e) => entidades[e]).replace(/\s+/g, " ").trim();
/** Une rótulo e detalhe do mesmo bloco: "Agenda: Dentista", "Carlos, marido". As iniciais dos avatares saem. */
const junta = (s) =>
  limpo(
    s
      .replace(/<span class="avatars?\b[^"]*"[^>]*>(?:\s*<span[^>]*>[^<]*<\/span>\s*)*[^<]*<\/span>/g, "")
      .replace(/<\/b>\s*(?=\S)/g, "</b>: ")
      .replace(/<\/strong>\s*(?=\S)/g, "</strong>. ")
      .replace(/([^\s>:])\s*<small/g, "$1, <small")
  ).replace(/R\$(?=\d)/g, "R$ ");

// telas do aplicativo ficam em docs/telas; ícones e comentários não têm texto
const corpo = html
  .slice(html.indexOf("<body>"))
  .replace(/<!-- tela:([\w-]+) -->[\s\S]*?<!-- \/tela:\1 -->/g, "")
  .replace(/<svg[\s\S]*?<\/svg>/g, "")
  .replace(/<!--[\s\S]*?-->/g, "");

const recorte = (de, ate) => { const m = corpo.match(new RegExp(`${de}[\\s\\S]*?${ate}`)); return m ? m[0] : ""; };
const partes = [["cabecalho", recorte("<header class=\"site-header", "</header>")]];
for (const m of corpo.matchAll(/<section class="[^"]*" id="([\w-]+)"[\s\S]*?<\/section>/g)) partes.push([m[1], m[0]]);
partes.push(["rodape", recorte("<footer", "</footer>")], ["barra", recorte('<div class="action-bar"', "</div>")]);

/** Nome do bloco para quem lê, pela etiqueta e pela classe. */
function rotulo(tag, atributos) {
  const c = (atributos.match(/class="([^"]*)"/) || [, ""])[1];
  const tem = (n) => new RegExp(`(^|\\s)${n}(\\s|$)`).test(c);
  if (tag === "h1") return "Título principal";
  if (tem("text-headline") || tem("text-display")) return "Título";
  if (tag === "summary") return "Pergunta";
  if (tag === "h2" || tag === "h3" || tag === "h4") return tem("visually-hidden") ? "Nome da tela" : "Subtítulo";
  if (tem("btn")) return "Botão";
  if (tem("pick")) return "Opção";
  if (tem("inside__tab")) return "Aba";
  if (tag === "a" || tag === "button") return "Link";
  if (tem("caption") || tem("text-caption")) return "Legenda";
  if (tem("text-body-lg")) return "Apoio";
  if (tem("plan__price")) return "Preço";
  if (tem("plan__desc")) return "Para quem";
  if (/record__/.test(c)) return "Registro";
  if (tag === "li" || tag === "th") return "Item";
  return "Texto";
}

const BLOCOS = /<(h1|h2|h3|h4|summary|a|button|li|th|p|small)\b([^>]*)>([\s\S]*?)<\/\1>/g;
function extrair(trecho, saida = []) {
  for (const m of trecho.matchAll(BLOCOS)) {
    const [, tag, atributos, dentro] = m;
    // lista, link ou item que guarda outros blocos: desce um nível
    if (tag === "li" && /<(h3|h4|summary|a|button)\b/.test(dentro)) {
      const nome = dentro.match(/<h4>([\s\S]*?)<\/h4>\s*<p>([\s\S]*?)<\/p>/);
      if (nome) { saida.push(["IA", `**${limpo(nome[1])}**: ${limpo(nome[2])}`]); continue; }
      extrair(dentro, saida); continue;
    }
    const texto = junta(dentro);
    if (!texto) continue;
    const destino = (tag === "a" && (atributos.match(/href="([^"]*)"/) || [])[1]) || "";
    const para = destino ? ` (leva a ${destino.replace(/&(amp);/g, "&").replace("https://conekta-all.lovable.app", "aplicativo")})` : "";
    saida.push([rotulo(tag, atributos), texto + para]);
  }
  return saida;
}

const titulo = limpo(html.match(/<title>([\s\S]*?)<\/title>/)[1]);
const descricao = html.match(/<meta name="description" content="([^"]*)"/)[1];
const linhas = [
  "# Textos da página",
  "",
  "Todos os textos que aparecem na página, na ordem em que a pessoa lê. Este arquivo é montado por `scripts/textos.mjs` a partir do `index.html`: não edite aqui.",
  "",
  "**Para mudar um texto, responda com o número, o trecho e a troca.** Exemplo: “2.1: trocar *Não em dez* por *Não em doze*”.",
  "",
  "Os textos de dentro das telas do aplicativo ficam em [`docs/telas/`](../telas/README.md). O papel de cada seção no funil está em [`docs/copy/README.md`](README.md).",
  "",
  "## 0. Prévia do link (WhatsApp, Instagram, Google)",
  "",
  `- **0.1 Título:** ${titulo} (${titulo.length} caracteres)`,
  `- **0.2 Descrição:** ${descricao} (${descricao.length} caracteres)`,
  "",
];
let total = 2;
partes.forEach(([id, trecho], i) => {
  const [nome, papel] = SECOES[id] || [id, ""];
  const n = i + 1;
  linhas.push(`## ${n}. ${nome}`, "", `${papel}.${/^(cabecalho|rodape|barra)$/.test(id) ? "" : ` No código: \`#${id}\`.`}`, "");
  let k = 0;
  for (const [tipo, texto] of extrair(trecho)) { k++; total++; linhas.push(`- **${n}.${k} ${tipo}:** ${texto}`); }
  const imagens = [...trecho.matchAll(/<img\b[^>]*\balt="([^"]+)"/g), ...trecho.matchAll(/role="img" aria-label="([^"]+)"/g)].map((m) => m[1]);
  if (imagens.length) {
    linhas.push("", "Descrições lidas em voz alta por leitores de tela:", "");
    for (const t of new Set(imagens)) { k++; total++; linhas.push(`- **${n}.${k} Imagem:** ${t}`); }
  }
  linhas.push("");
});

const destino = join(raiz, "docs", "copy");
mkdirSync(destino, { recursive: true });
writeFileSync(join(destino, "textos-da-pagina.md"), linhas.join("\n").trimEnd() + "\n");
console.log(`docs/copy/textos-da-pagina.md: ${total} textos em ${partes.length} seções`);
