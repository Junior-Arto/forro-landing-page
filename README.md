# Júnior Arto — Aulas particulares de forró em Itaúnas

Página de divulgação das aulas particulares de forró de Júnior Arto, com doze
anos de experiência na Europa desde a chegada à Polônia em 2012.

## Idiomas

| Idioma | URL |
|--------|-----|
| Português (padrão) | `/` |
| English | `/en/` |
| Polski | `/pl/` |
| Español | `/es/` |

## Estrutura

```
index.html        página em português
en/index.html     versão em inglês
pl/index.html     versão em polonês
es/index.html     versão em espanhol
assets/css/       folha de estilos única
assets/js/        config.js (dados reais) + main.js (comportamentos)
assets/img/       pôsteres, favicon e textura de grão
```

## Como editar

Os dados de contato ficam todos em [`assets/js/config.js`](assets/js/config.js):

- `whatsapp` — número com código do país e DDD, só dígitos
- `instagram` / `facebook` — links reais
- `messages` — mensagem pré-preenchida do WhatsApp, por idioma

O repositório é estático, sem build: basta publicar a pasta inteira em
qualquer host de site estático (Netlify, Vercel, GitHub Pages, Cloudflare
Pages).

## Observações

- As imagens atuais são pôsteres SVG abstratos, temporários — o material real
  (fotos e vídeos de Júnior) substitui os arquivos em `assets/img/` sem
  alterar o código.
- Os anos e marcos da timeline estão em cada `index.html` — ajuste os textos
  conforme a realidade.
