export const PACIENTE = 'Marlene da Silva';
export const CONVENIOS = [
  { nome: 'Unimed', tag: 'Mais escolhido', desc: 'Ver clínicas e horários com Unimed.', destaque: true },
  { nome: 'Amil', tag: 'Disponível em várias unidades', desc: 'Filtre por Unidades e veja horários próximos de você.' },
  { nome: 'Bradesco Saúde', tag: 'Rede ampliada', desc: 'Encontre profissionais da especialidade desejada.' },
  { nome: 'SulAmérica', tag: 'Atendimento rápido', desc: 'Horários com agendamento direto pelo site.' },
];
export const ESPECIALIDADES: [string, string][] = [
  ['Cardiologia', 'Coração e vasos'], ['Neurologia', 'Sistema nervoso'], ['Hematologia', 'Sangue e doenças'], ['Pneumologia', 'Respiração'],
  ['Ortopedia', 'Osso e movimento'], ['Endocrinologia', 'Hormônios'], ['Oftalmologia', 'Visão'], ['Odontologia', 'Saúde bucal'],
  ['Pediatria', 'Crianças'], ['Gastroenterologia', 'Sistema digestivo'], ['Clínica Geral', 'Avaliação inicial'], ['Dermatologia', 'Pele e alergias'],
];
export const DEPOIMENTOS = [
  { nome: 'Camila, 31 anos', texto: 'Achei rápido. Filtrei por convênio e especialidade e consegui escolher o horário sem complicação.' },
  { nome: 'Marlene, 58 anos', texto: 'Os botões são bem claros e o site não fica confuso. Consegui entender onde clicar.' },
  { nome: 'Rafael, recepcionista', texto: 'A busca por disponibilidade ajuda muito. Dá para organizar melhor a agenda da clínica.' },
  { nome: 'Carlos, 45 anos', texto: 'Gostei do resumo antes de confirmar. Tudo fica explicado em português.' },
];
export const FAQ = [
  { p: 'Como sei se a minha consulta foi realmente confirmada?', r: 'Ao confirmar a consulta, confira o comprovante na tela: profissional, data, horário e local. Em Minha agenda, verifique o status da consulta.\nO lembrete por WhatsApp ou e-mail, quando habilitado pela clínica e com seu contato atualizado, ajuda você a lembrar. Ele não substitui a confirmação na tela.' },
  { p: 'Como faço para remarcar ou cancelar uma consulta?', r: 'Abra Minha agenda, escolha a consulta e use Remarcar ou Cancelar consulta. Nada muda até você confirmar. Se só precisa mudar o horário, prefira remarcar.' },
  { p: 'O que acontece se o horário que eu queria já foi ocupado?', r: 'Avisamos na hora e você escolhe outro horário disponível. Ao remarcar, o horário atual é mantido até você confirmar o novo.' },
  { p: 'Preciso pagar ou fazer teleconsulta pelo site?', r: 'O site serve para agendar. Pagamentos seguem as regras do seu convênio e da clínica. Na teleconsulta, o link de acesso fica disponível em Minha agenda, no dia da consulta.' },
  { p: 'Como a clínica organiza os horários e o status das consultas?', r: 'Cada consulta tem um status: Agendada, Confirmada, Concluída ou Cancelada. Você vê todos em Minha agenda, no calendário ou na lista.' },
  { p: 'Não encontrei meu convênio. O que faço?', r: 'Tente limpar os filtros para ver todas as opções. Se o convênio não aparecer, fale com a clínica pelo contato informado na unidade.' },
];
