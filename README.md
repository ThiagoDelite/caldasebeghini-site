# Site Caldas & Beghini Advogados Associados

Site estático em HTML, CSS e JavaScript puro. Não precisa de build, Node ou Lovable.

## Estrutura

```
index.html                         Página inicial
politica-de-privacidade/index.html Política de Privacidade (LGPD)
404.html                           Página de erro
assets/css/style.css               Estilos (cores, fontes, layout)
assets/js/main.js                  Menu mobile e envio do formulário para o WhatsApp
assets/img/                        Logos (branca e preta)
CNAME                              Domínio caldasebeghini.com
robots.txt / sitemap.xml           SEO
.nojekyll                          Faz o GitHub Pages servir os arquivos como estão
```

## Publicação

O site é publicado pelo GitHub Pages deste repositório (Settings > Pages > Deploy from a branch > `main`, pasta raiz), no domínio `caldasebeghini.com`, com "Enforce HTTPS" ativo.

DNS do domínio (gerenciado na Squarespace, pelo Google Workspace):

| Tipo  | Nome | Valor |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | thiagodelite.github.io |

Os registros de e-mail do Google Workspace (MX, SPF, DKIM) ficam no mesmo painel e não devem ser alterados ao mexer no site.

Para atualizar o site, basta editar os arquivos e fazer push na branch `main`. O GitHub publica em cerca de 1 minuto.

## Pendências de conteúdo

- `OAB/GO [nº]` de cada sócio e `OAB/GO nº [nº da sociedade]` (index.html, rodapé das três páginas).
- Fotos dos sócios: salvar em `assets/img/jorge.jpg` e `assets/img/david.jpg` (proporção 4:5) e trocar o ícone pelo `<img>` indicado no comentário do HTML.
- Minibios dos sócios (`[minibio a ser enviada]`).
- Validar com os sócios a lista de serviços do bloco Direito Imobiliário.

## Regras editoriais

- Conteúdo segue o Provimento 205/2021 da OAB: sem CTA comercial, sem promessa de resultado, sem menção a honorários.
- Não usar travessão em nenhum texto.
