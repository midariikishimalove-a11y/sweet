# Sab & Sweet — Eternal Love

Site romântico estático em português, com introdução cinematográfica, partículas, galeria, cartas, constelação, música e contador. Edição visual revisada, com prólogo, navegação por capítulos e progresso de leitura. Sem dependências de build.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (por exemplo `sab-sweet`).
2. Extraia o ZIP e envie **o conteúdo** da pasta para a raiz do repositório: `index.html`, `styles.css`, `js/`, `assets/`, `.nojekyll` e `README.md`.
3. Faça commit na branch `main`.
4. Abra Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` → `/ (root)` → Save.
5. O GitHub mostrará o endereço publicado na mesma página. Normalmente é `https://SEU-USUARIO.github.io/sab-sweet/`.

## Testar localmente
Na pasta do projeto, execute `python3 -m http.server 8000` e abra http://localhost:8000.

## Personalização
Edite `js/config.js` para alterar datas, textos, cartas, imagens e músicas. A arte do prólogo está em `assets/f3.webp` (referência em `styles.css`). As imagens e o MP3 originais foram preservados. A fonte externa é opcional; há fontes de fallback.

## Privacidade e direitos
O site contém conteúdo pessoal e pede aos buscadores para não indexar. Isso NÃO impede acesso público. GitHub Pages normalmente publica o site para qualquer pessoa com o endereço. Verifique se tem autorização para publicar as imagens e a música; remova ou substitua arquivos sem licença apropriada antes de enviar. Não coloque senhas ou informações privadas no repositório.
