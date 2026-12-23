/* ==========================================================================
   Conekta · scripts/telas.mjs
   Copia as telas de design-system/telas/ para dentro das páginas.

   Uso:  node scripts/telas.mjs

   Cada tela existe em um só arquivo (design-system/telas/<nome>.html). Na página,
   ela entra entre dois comentários:
       <!-- tela:resumo --> ... <!-- /tela:resumo -->
   Mudou uma tela? Edite o arquivo dela e rode o script. O site continua sem
   build: o resultado fica escrito no próprio HTML.
   ========================================================================== */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const pasta = join(raiz, "design-system", "telas");
const ler = (nome) => readFileSync(join(pasta, nome), "utf8").trimEnd();

/** Devolve o HTML de uma tela; img é o caminho de assets/img visto da página. */
export function tela(nome, img = "assets/img") {
  let corpo = ler(`${nome}.html`);
  // conversas: a primeira linha diz a hora e o resto entra na moldura _conversa.html
  const hora = corpo.match(/^\{\{conversa:([\d:]+)\}\}\n/);
  if (hora) corpo = ler("_conversa.html").replace("{{hora}}", hora[1]).replace("{{conversa}}", corpo.slice(hora[0].length));
  return corpo
    .replace(/\{\{abas:(\w*)\}\}/g, (_, ativa) =>
      ler("_abas.html").replace(/ ?\{\{(\w+)\}\}/g, (_, aba) => (aba === ativa ? " is-on" : "")).replace(/\n/g, "\n  ")
    )
    .replaceAll("{{img}}", img);
}

export const icones = () => ler("_icones.html");

/** Troca o que está entre os marcadores de uma página. */
export function preencher(html, img) {
  return html.replace(/([ \t]*)<!-- tela:([\w-]+) -->[\s\S]*?<!-- \/tela:\2 -->/g, (_, recuo, nome) => {
    const corpo = nome === "icones" ? icones() : tela(nome, img);
    const linhas = corpo.split("\n").map((l) => (l ? recuo + l : l)).join("\n");
    return `${recuo}<!-- tela:${nome} -->\n${linhas}\n${recuo}<!-- /tela:${nome} -->`;
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const paginas = [
    ["index.html", "assets/img"],
    ["design-system/index.html", "../assets/img"],
  ];
  for (const [arquivo, img] of paginas) {
    const caminho = join(raiz, arquivo);
    if (!existsSync(caminho)) continue;
    const antes = readFileSync(caminho, "utf8");
    const depois = preencher(antes, img);
    if (depois !== antes) writeFileSync(caminho, depois);
    const total = (depois.match(/<!-- tela:/g) || []).length;
    console.log(`${arquivo}: ${total} telas${depois === antes ? ", nada mudou" : " atualizadas"}`);
  }
}
