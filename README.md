# AgendaClínica — Front-end (Next.js + Tailwind)

    cp .env.example .env.local   # aponta para a API (padrão http://localhost:8080/api)
    npm install
    npm run dev                  # http://localhost:3000

Suba antes a API (`agenda-clinica-api`): `docker compose up -d` e `./mvnw spring-boot:run`.

Telas: `/cadastro` e `/entrar` (conta do paciente), `/` início, `/buscar`, `/confirmar`, `/agenda` (calendário + lista, cancelar e remarcar), `/ajuda`.

Todas as chamadas à API ficam em `src/services/api.ts` (traduz os DTOs do back para os tipos de `src/types`).
Mensagens de erro do back (ex.: horário ocupado) aparecem nas telas.
