# AgendaClínica — Web responsivo para agendamento de consultas
 
Aplicação Next.js para buscar profissionais e horários disponíveis, confirmar consultas e acompanhar a agenda do paciente. O site consome a API Spring Boot (`agenda-clinica-api`) e funciona em computador, tablet e celular.
 
## Executar localmente
 
Requer Node.js 18.17 ou superior (o `Dockerfile` usa Node 20).
 
```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```
 
Defina `NEXT_PUBLIC_API_URL=http://localhost:8080/api` em `.env.local` e mantenha `http://localhost:3000` liberada em `APP_CORS_ALLOWED_ORIGINS` no back-end (já é o padrão local). A API precisa estar no ar com o banco de dados; os passos (`docker compose up -d` e `.\mvnw spring-boot:run`) e a criação automática do catálogo de profissionais estão descritos no README do back-end.
 
Build de produção:
 
```powershell
npm run build
npm start
```
 
Também é possível executar pelo Docker. A URL da API é incorporada durante o build:
 
```powershell
docker build --build-arg NEXT_PUBLIC_API_URL=http://localhost:8080/api -t agenda-clinica-front .
docker run -p 3000:3000 agenda-clinica-front
```
 
## Publicar na Vercel
 
O projeto usa o runtime padrão do Next.js e pode ser importado na Vercel sem configuração de exportação estática. Ao criar o projeto, mantenha o preset Next.js e as configurações padrão de build.
 
Configure a variável `NEXT_PUBLIC_API_URL` no ambiente **Production** da Vercel com a URL HTTPS pública da API, incluindo `/api` (por exemplo, `https://agenda-clinica-backend.onrender.com/api`). O valor do `.env.example` é apenas para desenvolvimento local. Como essa variável é incorporada ao bundle durante o build, faça um novo deploy depois de alterá-la.
 
A API também precisa aceitar, em `APP_CORS_ALLOWED_ORIGINS`, o domínio publicado do front-end, exatamente como aparece no navegador e sem barra no final (por exemplo, `https://agenda-clinica-frontend.vercel.app`). Não há suporte a curinga, então os deploys de preview da Vercel, que têm endereços próprios, só funcionam se forem adicionados à lista, separados por vírgula.
 
Após o deploy, confirme que `/api/health` responde no domínio da API e que a tela de busca lista os profissionais. Em planos gratuitos de hospedagem, a API pode levar cerca de 50 segundos para responder na primeira requisição depois de um período sem uso.
 
## Estrutura principal
 
```text
src/
  app/
    page.tsx            início: filtros, convênios, especialidades e depoimentos
    buscar/             busca de profissionais e horários disponíveis
    confirmar/          revisão e confirmação da consulta (exige login)
    agenda/             minha agenda: calendário, lista, remarcar e cancelar (exige login)
    entrar/ cadastro/   login e criação de conta do paciente
    ajuda/              central de ajuda e perguntas frequentes
    icon.svg            favicon (também favicon.ico e apple-icon.png)
  assets/images/        foto principal, ilustrações e logos dos convênios
  components/           cabeçalho, filtros, calendário, modais e cards
  lib/                  sessão (auth.ts), datas, máscaras, constantes e imagens
  services/api.ts       cliente HTTP da API
  types/                tipos do front-end
```
 
Todas as chamadas à API passam por `src/services/api.ts`, que traduz os DTOs do back-end (em inglês) para os tipos do front-end (em português) e repassa as mensagens de erro da API às telas, como horário já ocupado. Profissionais, horários e convênios vêm sempre da API; nenhum dado de consulta é guardado no navegador.
 
A sessão fica no `localStorage` (chave `agenda.sessao`, com token e nome) e o token é enviado no cabeçalho `Authorization: Bearer`. Telas que exigem login redirecionam para `/entrar` e, depois do acesso, voltam para a página pedida. No celular, o cabeçalho vira um menu em formato hambúrguer e as listas e o calendário se ajustam à largura da tela.
 
## Perfis e funcionalidades
 
- **Visitante:** busca profissionais por tipo de atendimento (presencial ou teleconsulta), cidade, bairro/região, local, convênio e especialidade, vê os próximos horários e consulta a central de ajuda. Ao escolher um horário ou abrir a minha agenda, precisa entrar ou criar uma conta.
- **Paciente:** confirma consultas depois de revisar profissional, local e horário, acompanha o calendário e o histórico, remarca e cancela consultas.
