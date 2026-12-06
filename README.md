# Complexo Escolar Privado Gustave Eiffel

Site institucional responsivo em Next.js, React e TypeScript, com conteúdo em português.

## Desenvolvimento

Instale as dependências com `npm install` e inicie o servidor com `npm run dev`. Abra o endereço local apresentado no terminal. Para verificar a versão de produção, execute `npm run build` e depois `npm start`.

## Personalização

- Defina `NEXT_PUBLIC_SITE_URL` com o endereço público canónico do site (por exemplo, `https://www.seudominio.ao`) antes de publicar. Este valor é usado em `sitemap.xml` e `robots.txt`.
- As fotografias remotas do Unsplash são ilustrativas e devem ser substituídas por imagens autorizadas da escola.
- O símbolo gráfico e os textos institucionais são propostas iniciais; substitua-os pela identidade e pelas informações oficiais da escola.
- Adicione a morada, os contactos e os detalhes reais de admissão antes da publicação.
- A página de admissões apresenta orientações provisórias: atualize as perguntas frequentes, os prazos, os requisitos e o processo de candidatura com informações oficiais. Não existe ainda um formulário de candidatura ou canal de contacto integrado.
- Os cartões da página de aprendizagem usam fundos gráficos provisórios; as imagens poderão ser acrescentadas após a seleção pela escola. O texto deve ser confirmado com a proposta pedagógica oficial.
- Para adicionar fotografias ao carrossel de aprendizagem, coloque-as em `public` e acrescente os respetivos caminhos e descrições à lista `photos` em `app/aprendizagem/galeria.tsx`. As setas ficam ativas quando existir mais de uma fotografia.