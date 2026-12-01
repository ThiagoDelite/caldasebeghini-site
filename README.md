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
CNAME                              Domínio caldasebeghini.adv.br
robots.txt / sitemap.xml           SEO
.nojekyll                          Faz o GitHub Pages servir os arquivos como estão
```

## Publicar no GitHub Pages

1. Criar um repositório novo (ex.: `caldasebeghini-site`) e subir todos os arquivos desta pasta na raiz.
2. No repositório: Settings > Pages > Source: "Deploy from a branch" > Branch `main`, pasta `/ (root)`.
3. Em Settings > Pages > Custom domain, confirmar `caldasebeghini.adv.br` e marcar "Enforce HTTPS".
4. Desativar o GitHub Pages do repositório antigo (Lovable), para o domínio não ficar em dois lugares.

O DNS do domínio já aponta para o GitHub Pages, então não precisa mudar nada no registro.br, desde que o novo repositório fique na mesma conta do GitHub.

## Pendências de conteúdo

- `OAB/GO [nº]` de cada sócio e `OAB/GO nº [nº da sociedade]` (index.html, rodapé das três páginas).
- Fotos dos sócios: salvar em `assets/img/jorge.jpg` e `assets/img/david.jpg` (proporção 4:5) e trocar o ícone pelo `<img>` indicado no comentário do HTML.
- Minibios dos sócios (`[minibio a ser enviada]`).
- Validar com os sócios a lista de serviços do bloco Direito Imobiliário.

## Regras editoriais

- Conteúdo segue o Provimento 205/2021 da OAB: sem CTA comercial, sem promessa de resultado, sem menção a honorários.
- Não usar travessão em nenhum texto.
