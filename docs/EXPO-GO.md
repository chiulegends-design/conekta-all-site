# Guia para transformar o Conekta em aplicativo (Expo Go + PWA)

Este guia explica passo a passo como transformar o design system e as **13 telas internas** deste repositório em um aplicativo real usando **React Native + Expo (Expo Go)** para testar direto no celular (iOS e Android) **e** mantendo suporte a **PWA (Progressive Web App)** instalável na web.

> **Sobre este repositório hoje:** esta pasta já é um **PWA funcional e instalável** (`manifest.webmanifest`, `sw.js` e ícones PNG em `assets/img/pwa/`) para a página de apresentação. Para o **aplicativo completo** com telas navegáveis, login e dados reais, o caminho recomendado é criar o projeto Expo com **Expo Router** consumindo exatamente os tokens e modelos de tela daqui.

---

## 1. Pré-requisitos

1. **Node.js 20 LTS ou superior** (`node -v`).
2. Aplicativo **Expo Go** instalado no celular:
   - iPhone: App Store → *Expo Go*
   - Android: Google Play → *Expo Go*
3. Celular e computador na **mesma rede Wi-Fi** (ou usar `--tunnel` se estiverem em redes diferentes).

---

## 2. Criar o projeto Expo (com suporte a iOS, Android e Web/PWA)

Crie o projeto do aplicativo em uma pasta separada do site estático (por exemplo `conekta-app`):

```bash
npx create-expo-app@latest conekta-app --template tabs
cd conekta-app
```

Instale as bibliotecas compatíveis com o **Expo Go** usadas pelas 13 telas do Conekta:

```bash
npx expo install expo-font expo-linear-gradient react-native-svg \
  expo-image-picker expo-document-picker expo-location expo-haptics \
  expo-local-authentication expo-auth-session expo-crypto \
  expo-keep-awake @react-native-async-storage/async-storage \
  react-native-safe-area-context react-native-web react-dom
```

Para fontes idênticas ao site (**Gabarito** nos títulos e números grandes + **Manrope** no corpo):

```bash
npx expo install @expo-google-fonts/gabarito @expo-google-fonts/manrope
```

*(Alternativa offline: copiar os arquivos `.ttf` de Gabarito e Manrope para `assets/fonts/` e carregar via `useFonts` do `expo-font`.)*

---

## 3. Rodar e testar no celular com Expo Go

```bash
npx expo start
```

- **Android:** abra o Expo Go e escaneie o QR code no terminal.
- **iPhone:** aponte a câmera do iOS para o QR code e toque na notificação do Expo Go.
- **Web (navegador):** pressione `w` no terminal.
- **Wi-Fi bloqueado / 4G:** rode `npx expo start --tunnel`.

---

## 4. Traduzir os tokens do Conekta (`assets/css/tokens.css` → `theme/tokens.ts`)

Nunca use cores hexadecimais soltas nas telas. Crie `theme/tokens.ts` espelhando diretamente os papéis de [`assets/css/tokens.css`](../assets/css/tokens.css) e `design-system/figma/tokens.json`:

```ts
export const palette = {
  navy950: "#04123a",
  navy900: "#071d57",
  navy850: "#0a2468",
  navy800: "#0f2f85",
  blue800: "#0a3bb8",
  blue700: "#0a4ad6",
  blue600: "#0b57f0", // ação primária (azul royal)
  blue500: "#2f80ff",
  blue300: "#5fb2ff", // início da linha de conexão
  blue200: "#a9d0ff",
  blue100: "#d6e6ff",
  blue75: "#e6f0ff",
  blue50: "#f1f6ff",
  mint600: "#0aa87f",
  mint500: "#12c796",
  mint400: "#1fe0ab", // fim da linha de conexão
  mint300: "#6df0cd",
  mint100: "#d5f9ed",
  mint800: "#04604d",
  slate600: "#45557f",
  slate500: "#5b6a93",
  slate400: "#7c89ad",
  slate300: "#a5b0cd",
  amber400: "#ffb62e",
  amber100: "#fff0d1",
  amber800: "#7a4a00",
  coral500: "#ff4f48",
  coral300: "#ff9d8f",
  coral100: "#ffe5e1",
  coral700: "#b3261e",
  violet300: "#b7a6ff",
  white: "#ffffff",
} as const;

export const appSurface = {
  ground: "#f2f6ff",
  surface: "#ffffff",
  fill2: "#e2ebfc",
  text: palette.navy900,
  textMuted: palette.slate500,
  textPlaceholder: "#7584ab",
  primary: palette.blue600,
  onPrimary: palette.white,
  border: "rgba(7, 29, 87, 0.18)",
  divider: "rgba(7, 29, 87, 0.08)",
  track: "#dfe8fa",
  blueSoft: "#e5eeff",
  mintSoft: "#d9f8ec",
  mintText: "#04705a",
  coralSoft: "#ffe7e3",
  coralText: palette.coral700,
  amberSoft: "#fff0d1",
  amberText: palette.amber800,
} as const;

export const people = {
  ana: palette.blue300,
  carlos: palette.mint300,
  julia: palette.coral300,
  pedro: palette.amber400,
  lucia: palette.violet300,
  ink: palette.navy950,
} as const;

export const space = {
  1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48,
} as const;

export const radius = {
  xs: 6, sm: 12, md: 18, lg: 26, xl: 36, full: 999,
} as const;

export const fonts = {
  display: "Gabarito_800ExtraBold",
  displayBold: "Gabarito_700Bold",
  body: "Manrope_400Regular",
  bodyMedium: "Manrope_500Medium",
  bodySemiBold: "Manrope_600SemiBold",
  bodyBold: "Manrope_700Bold",
  bodyExtraBold: "Manrope_800ExtraBold",
} as const;
```

> **Algarismos tabulares no React Native:** adicione `fontVariant: ["tabular-nums"]` em todo `Text` de preço, saldo, hora, caloria e cronômetro (equivalente à classe `.ui-num`).

---

## 5. Mapa de pastas e rotas (Expo Router)

Cada tela documentada em [`docs/telas/README.md`](telas/README.md) vira uma rota direta no **Expo Router**:

```text
conekta-app/
├── app/
│   ├── _layout.tsx                 carrega fontes, SafeAreaProvider e tema
│   ├── (tabs)/
│   │   ├── _layout.tsx             barra inferior com 6 abas + botão central "+"
│   │   ├── index.tsx               Tela 01 · Resumo
│   │   ├── agenda.tsx              Tela 03 · Agenda
│   │   ├── rotina.tsx              Rotina e hábitos do dia
│   │   ├── listas.tsx              Tela 07 · Casa e Listas
│   │   ├── dinheiro.tsx            Tela 04 · Meu Dinheiro
│   │   └── saude.tsx               Tela 02 · Saúde de hoje
│   ├── clima.tsx                   Tela 05 · Clima
│   ├── treino/[id].tsx             Tela 06 · Treino ativo
│   ├── sos.tsx                     Tela 08 · SOS / Emergência
│   ├── saude/refeicao.tsx          Tela 09 · Refeição (leitura de prato por IA)
│   ├── assessor.tsx                Telas 10 a 13 · Captura rápida e confirmação de IA
│   └── familia.tsx                 Painel de permissões (quem vê o quê)
├── components/
│   ├── UiCard.tsx                  .ui-card
│   ├── UiRing.tsx                  .ui-ring (react-native-svg)
│   ├── UiMeter.tsx                 .ui-meter
│   ├── UiAvatar.tsx                .ui-av (com cor da pessoa)
│   ├── UiCheck.tsx                 .ui-check / .ui-check--sq
│   ├── UiReplyCard.tsx             .ui-reply (proposta de IA + Confirmar/Alterar)
│   └── TabBar.tsx                  .ui-tabs com botão "+" central elevado
├── theme/
│   └── tokens.ts                   valores vindos de assets/css/tokens.css
├── assets/
│   ├── img/3d/                     copiar os 24 ícones .webp deste repositório
│   └── pwa/                        ícones PNG 192, 512, maskable e apple-touch-icon
└── public/                         (usado no build Web/PWA)
    ├── manifest.webmanifest
    └── sw.js
```

---

## 6. Mapeamento do kit `.ui-*` (`screens.css`) para React Native

| Peça web (`screens.css`) | Equivalente em Expo / React Native | Observações |
|---|---|---|
| `.ui-status` + `.ui-home` | `SafeAreaView` (`react-native-safe-area-context`) | Nunca desenhar hora ou bateria falsas no app real |
| `.ui-bar` + `.ui-space` | Cabeçalho fixo com `Pressable` e ícone `#a-baixo` | Alvo mínimo de toque: `44 × 44 px` |
| `.ui-next` / `.ui-sos` / `.ui--sky` | `LinearGradient` (`expo-linear-gradient`) | Mesmas cores de `tokens.css` |
| `.ui-ring` / `.ui-chart` | `Svg`, `Circle`, `Path` (`react-native-svg`) | Animação apenas de `opacity` / `transform` |
| `.ui-tabs` + `.ui-add` | Custom `tabBar` no `<Tabs>` do Expo Router | 6 abas (Resumo, Agenda, Rotina, Listas, Dinheiro, Saúde) + FAB `+` central |
| `.ui-check` / `.toggle` | `Pressable` com `accessibilityRole="checkbox"` / `"switch"` | Feedback imediato com `Haptics.selectionAsync()` |
| `.ui-reply` (IA) | Componente reutilizável `<UiReplyCard />` | Sempre termina em pergunta + `Confirmar` e `Alterar` |
| Carteira com PIN/biometria | `expo-local-authentication` (`authenticateAsync`) | Opcional; avisar que proteção de acesso não é criptografia de ponta a ponta |
| Integração Google Agenda / Gmail | `expo-auth-session/providers/google` | Login na tela oficial do Google, sem pedir senha no app |

---

## 7. Como garantir que o aplicativo TAMBÉM seja PWA

### 7.1 Neste site estático (já configurado e pronto)
Este repositório já entrega a página de apresentação como **PWA instalável**:
- **Manifesto:** [`manifest.webmanifest`](../manifest.webmanifest) (`display: "standalone"`, `lang: "pt-BR"`, `start_url: "./"`, ícones `192`, `512` e `maskable`).
- **Ícones PNG:** `assets/img/pwa/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` e `apple-touch-icon.png` (180 × 180 para iOS).
- **Service Worker:** [`sw.js`](../sw.js) (cache do shell essencial, estratégia *network-first* para HTML e *stale-while-revalidate* para `assets/`, com limpeza automática de versões antigas).
- **Registro seguro:** feito em `assets/js/main.js` após o evento `load`, somente em `https:` ou `localhost`, sem bloquear a pintura inicial nem quebrar abertura local via `file://`.
- **Metatags móveis:** `manifest`, `apple-touch-icon`, `theme-color`, `apple-mobile-web-app-capable` e `mobile-web-app-capable` já estão em `index.html`.

### 7.2 No projeto Expo (`expo export --platform web` como PWA)
Para que o aplicativo criado em Expo também seja instalável como **PWA** no Chrome, Edge, Android e Safari (iOS):

1. Configure o `app.json` do projeto Expo com saída estática para web e metadados do manifesto:

```json
{
  "expo": {
    "name": "Conekta",
    "slug": "conekta",
    "scheme": "conekta",
    "orientation": "portrait",
    "icon": "./assets/pwa/icon-512.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/pwa/icon-512.png",
      "resizeMode": "contain",
      "backgroundColor": "#0b57f0"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "app.conekta.all"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/pwa/icon-maskable-512.png",
        "backgroundColor": "#0b57f0"
      },
      "package": "app.conekta.all"
    },
    "web": {
      "bundler": "metro",
      "output": "static",
      "favicon": "./assets/pwa/icon-192.png",
      "name": "Conekta",
      "shortName": "Conekta",
      "description": "Agenda, dinheiro, saúde, rotina e família em um só aplicativo.",
      "lang": "pt-BR",
      "display": "standalone",
      "backgroundColor": "#ffffff",
      "themeColor": "#d6e6ff"
    }
  }
}
```

2. Copie `manifest.webmanifest`, `sw.js` e a pasta `assets/img/pwa/` deste repositório para a pasta `public/` do projeto Expo, e adicione as tags `<link rel="manifest">` e `<link rel="apple-touch-icon">` no arquivo `app/+html.tsx`.
3. Registre `./sw.js` em `app/_layout.tsx` somente quando `Platform.OS === "web"`.
4. Gere o build web/PWA com:

```bash
npx expo export --platform web
```

5. Publique a pasta `dist/` em qualquer hospedagem com **HTTPS** obrigatório (Cloudflare Pages, Vercel, Netlify ou GitHub Pages). Sem HTTPS (exceto `localhost`), o navegador não habilita Service Worker nem o botão "Instalar aplicativo".

### 7.3 Conferência de PWA antes de publicar
- [ ] HTTPS ativo (ou `http://localhost:4173` em teste local).
- [ ] Chrome DevTools → **Application → Manifest**: sem erros, ícones `192 × 192`, `512 × 512` e `maskable` carregados.
- [ ] Chrome DevTools → **Application → Service Workers**: `sw.js` ativo e controlando a página.
- [ ] Teste offline: marque *Offline* no DevTools e recarregue — a página continua abrindo sem tela de erro do navegador.
- [ ] iOS Safari: toque em *Compartilhar → Adicionar à Tela de Início* e confira o ícone (`apple-touch-icon.png`) e o nome `Conekta`.
- [ ] Lighthouse (aba PWA / Boas práticas / Desempenho) em modo celular.

---

## 8. Limites do Expo Go vs. publicação nas lojas (EAS Build)

O **Expo Go** é perfeito para desenvolver e testar rapidamente todas as 13 telas no seu celular, mas tem limites conhecidos quando o app for para a App Store e Google Play:

| Recurso | Funciona no Expo Go? | Quando migrar para Development Build / EAS |
|---|---|---|
| Navegação, tokens, telas, SVG, gradientes, animações | Sim | — |
| Câmera/galeria, PDF, localização, haptics, biometria | Sim | — |
| OAuth Google (tela oficial do Google) | Sim (com proxy/redirect configurado) | Recomendado em Dev Build para URI nativo próprio |
| Notificações push remotas em produção (Android SDK 53+) | Limitado | Usar `eas build --profile development` |
| Widgets de tela inicial / Share Extension (receber PDF do WhatsApp direto no app) | Não | Requer **EAS Build** (`eas build --platform all`) |

Resumo prático: **comece e valide todo o fluxo no Expo Go + PWA**; quando fechar o MVP com usuários reais, gere o *Development Build* e os binários das lojas com `npx eas-cli build`.
