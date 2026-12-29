# Outra Rotina

App de reflexão e prevenção de comportamentos aditivos: álcool, cigarro e outras drogas, medicamentos, apostas, videogames e pornografia.

Projeto da disciplina Atividade Extensionista II (CST em Análise e Desenvolvimento de Sistemas), ligado aos ODS 3 e 10.

## O que o app faz

1. A pessoa escolhe um tema e responde 9 perguntas.
2. O app explica os sinais que ela marcou.
3. Ela monta um plano: mantém a deixa e a recompensa e troca a rotina.
4. O app mostra onde buscar ajuda gratuita.
5. O botão "Estou com vontade agora" abre uma respiração guiada.
6. A área "Entenda o hábito" explica como o hábito nasce e os problemas de cada tema, sempre com a fonte.
7. Um formulário opcional recolhe a opinião sobre o app.

O app não faz diagnóstico. As perguntas e a regra do resultado foram escritas para este projeto e não são um teste clínico validado.

## Privacidade

As respostas e o plano ficam só na memória do aparelho e somem ao fechar o app. Só o formulário de opinião é enviado.

## Como rodar no computador

Precisa ter Python instalado. Na pasta do projeto:

```
python -m http.server 8000
```

Depois abra http://localhost:8000. O envio do formulário só funciona com o app publicado no Netlify.

## Organização

| Arquivo | Para que serve |
| --- | --- |
| `index.html` | Estrutura da página e formulário de opinião |
| `js/conteudo.js` | Perguntas, textos, contatos de ajuda e referências |
| `js/app.js` | Telas, navegação, resultado e plano |
| `css/estilo.css` | Visual, com modo claro e escuro |
| `marca/` e `fontes/` | Símbolo do app, logotipo da Marineli Systems e fontes Montserrat e Inter (licença OFL) |
| `sw.js` e `manifest.webmanifest` | Instalação no celular e uso sem internet |
| `netlify.toml` | Publicação e regras de segurança |

Feito com HTML, CSS e JavaScript, sem bibliotecas.

## Referências

- DUHIGG, Charles. **O poder do hábito**: por que fazemos o que fazemos na vida e nos negócios. Tradução: Rafael Mantovani. Rio de Janeiro: Objetiva, 2012.
- LEMBKE, Anna. **Nação dopamina**: por que o excesso de prazer está nos deixando infelizes e o que podemos fazer para mudar. Tradução: Elisa Nazarian. São Paulo: Vestígio, 2022.
- DWECK, Carol S. **Mindset**: a nova psicologia do sucesso. Tradução: S. Duarte. Rio de Janeiro: Objetiva, 2017.
