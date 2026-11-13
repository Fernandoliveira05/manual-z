# Manual Z — Existe um jeito de ser jovem?

Site editorial estático para uma grande reportagem sobre hábitos de lazer, relacionamentos, redes sociais e valores da geração Z.

## Estrutura

```text
manual-z/
├── index.html       # Estrutura e conteúdo da reportagem
├── styles.css       # Identidade visual, layout e responsividade
├── script.js        # Progresso de leitura, menu mobile e animações
├── assets/
│   └── videos/      # Vídeos MP4 usados no capítulo 01
└── README.md        # Este guia
```

## Como executar

1. Extraia a pasta `manual-z`.
2. Abra `index.html` no navegador.

Para desenvolvimento local, também é possível iniciar um servidor simples na pasta:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Navegação e experiência

- A reportagem está organizada em quatro capítulos sequenciais.
- Ao final de cada capítulo, há um bloco de chamada para avançar ao próximo.
- Os gráficos foram posicionados junto aos capítulos tematicamente relacionados.
- O título inicial tem um efeito glitch sutil; fundos e elementos gráficos têm movimento contínuo.
- As animações respeitam a preferência do sistema por movimento reduzido.

## Tecnologias

- HTML5 semântico
- CSS3 (layout responsivo, animações e identidade visual)
- JavaScript puro (sem framework ou dependências de build)
- Google Fonts: Space Grotesk, DM Sans e DM Mono

## Observações editoriais

- O conteúdo da publicação foi aproveitado até o encerramento do artigo.
- O trecho “Caderno de produção multimídia — separado do texto de publicação” e tudo o que vem depois dele foram excluídos.
- Os três blocos de dados usam os números e ressalvas apresentados no texto-base. As visualizações são representações editoriais, não bases estatísticas adicionais.
- Não foram inventadas fotografias, cenas documentais ou imagens de personagens. A direção de arte utiliza tipografia e grafismos originais em CSS.
- As fontes e metodologias citadas no texto devem ser conferidas editorialmente antes da publicação definitiva, conforme as ressalvas do próprio material.

## Personalização

- Cores: variáveis CSS no início de `styles.css`.
- Texto e capítulos: `index.html`.
- Comportamentos: `script.js`.


## Vídeos do capítulo 01

Os dois vídeos enviados foram convertidos para MP4 (H.264) para funcionar melhor em navegadores diferentes e já estão na pasta `assets/videos/`. Para adicionar os demais, coloque versões MP4 com estes nomes exatos na mesma pasta:

- `IMG_7020.mp4`
- `IMG_8769.mp4`
- `video-05.mp4` (substitua pelo nome indicado no HTML caso queira usar outro nome)

Os espaços de vídeos opcionais são ocultados automaticamente enquanto os arquivos não existirem. Se os arquivos originais estiverem em `.MOV`, converta-os para MP4/H.264 antes de adicioná-los. Não renomeie apenas a extensão.
