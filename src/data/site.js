// Conteúdo do site num lugar só. Para mudar horário, preço ou telefone, edite aqui.

export const WHATSAPP = '5549988637476'
export const PHONE_LABEL = '(49) 98863-7476'

export const ADDRESS = {
  line: 'Linha Santin, interior',
  city: 'Lajeado Grande – SC',
  cep: '89828-000',
  lat: -26.843514,
  lng: -52.5701725,
  placeId: 'ChIJVZyqfinR5JQR6HClEceIFrg',
  maps: 'https://www.google.com/maps/search/?api=1&query=Cantina+por+do+sol&query_place_id=ChIJVZyqfinR5JQR6HClEceIFrg',
  route: 'https://www.google.com/maps/dir/?api=1&destination=-26.843514,-52.5701725&destination_place_id=ChIJVZyqfinR5JQR6HClEceIFrg',
  embed: 'https://maps.google.com/maps?q=Cantina%20por%20do%20sol%2C%20Linha%20Santin%2C%20Lajeado%20Grande%20-%20SC&ll=-26.843514,-52.5701725&z=13&output=embed',
}

// fotos têm duas versões: 1440px e 800px (sufixo -800)
export const srcSet = (src) => `${src.replace('.webp', '-800.webp')} 800w, ${src} 1440w`

export const SOCIAL = {
  instagram: 'https://www.instagram.com/cantina_pordosol/',
  instagramLabel: '@cantina_pordosol',
  facebook: 'https://www.facebook.com/cantinapordosol.gmail.com.br',
}

// Nas refeições, crianças de 6 a 9 anos pagam metade.
export const KIDS = 'Crianças de 6 a 9 anos pagam metade'

// Experiências com reserva (o painel de reserva e o servidor usam estas regras).
// weekdays: 0 = domingo ... 6 = sábado. prices: valor por pessoa em cada dia.
// slotsByDay: horários de reserva de um dia específico, quando diferem de `slots`.
export const CAFE = {
  id: 'cafe',
  name: 'Café colonial',
  days: 'Sábado e domingo',
  hours: 'sáb 14h às 17h; dom 8h às 10h30 e 15h às 18h',
  weekdays: [0, 6],
  slots: ['08:00', '08:30', '09:00', '09:30', '15:00', '15:30', '16:00', '16:30', '17:00'],
  slotsByDay: { 6: ['14:00', '14:30', '15:00', '15:30', '16:00'] },
  // datas em que o café não acontece (formato AAAA-MM-DD)
  closedDates: ['2026-12-12', '2026-12-13'],
  slot: '09:00',
  prices: [
    { label: 'Sábado', on: 'no sábado', weekdays: [6], price: 'R$ 59,90' },
    { label: 'Domingo', on: 'no domingo', weekdays: [0], price: 'R$ 59,90' },
  ],
}

export const ALMOCO = {
  id: 'almoco',
  name: 'Almoço',
  days: 'Aos domingos',
  hours: '11h às 14h30',
  weekdays: [0],
  slots: ['11:00', '11:30', '12:00', '12:30', '13:00', '13:30'],
  slot: '12:00',
  prices: [{ label: 'Domingo', on: 'no domingo', weekdays: [0], price: 'R$ 69,90' }],
}

export const PIZZA = {
  id: 'pizza',
  name: 'Rodízio de pizzas',
  days: 'De quinta a sábado',
  hours: '18h30 à meia-noite',
  weekdays: [4, 5, 6],
  slots: ['18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
  slot: '19:30',
  prices: [
    { label: 'Quinta e sexta', on: 'na quinta e na sexta', weekdays: [4, 5], price: 'R$ 90,00' },
    { label: 'Sábado', on: 'no sábado', weekdays: [6], price: 'R$ 100,00' },
  ],
}

// hoje, no fuso de quem visita (AAAA-MM-DD)
const d0 = new Date()
const TODAY = `${d0.getFullYear()}-${String(d0.getMonth() + 1).padStart(2, '0')}-${String(d0.getDate()).padStart(2, '0')}`

// Café suspenso: enquanto houver data fechada à frente (até a última de closedDates),
// o site esconde tudo do café e não deixa reservar. Depois volta sozinho.
export const CAFE_OFF = TODAY <= (CAFE.closedDates?.at(-1) ?? '')

export const EXPERIENCES = CAFE_OFF ? [ALMOCO, PIZZA] : [CAFE, ALMOCO, PIZZA]

// valor da experiência num dia da semana (ou undefined se ela não acontece nesse dia)
export const priceOn = (exp, weekday) => exp.prices.find((p) => p.weekdays.includes(weekday))

// horários de reserva da experiência num dia da semana
export const slotsFor = (exp, weekday) => exp.slotsByDay?.[weekday] ?? exp.slots

// a experiência está fechada nesta data ('AAAA-MM-DD')?
export const isClosedOn = (exp, date) => Boolean(exp.closedDates?.includes(date))

// Aviso temporário no topo do site. Aparece até o fim do dia `until` e some sozinho depois.
export const AVISO = {
  until: '2026-12-13',
  text: 'Neste fim de semana (12 e 13/12) o almoço de domingo e o rodízio de pizzas seguem normalmente. Os cafés voltam no próximo fim de semana, dias 19 e 20/12.',
}

// O domingo, na ordem do dia
const SUNDAY_ALL = [
  {
    exp: CAFE,
    name: 'Café colonial da manhã',
    short: 'Café da manhã',
    day: 'Domingo',
    from: '8h',
    to: '10h30',
    text: 'A mesa posta logo cedo, com pão caseiro ainda morno, cucas, geleias da casa e café fresquinho para começar o domingo devagar.',
  },
  {
    exp: ALMOCO,
    name: 'Almoço',
    short: 'Almoço',
    day: 'Domingo',
    from: '11h',
    to: '14h30',
    text: 'Comida quente feita na cozinha da casa, com tempero de família e a calma de quem almoça olhando para o vale.',
  },
  {
    exp: CAFE,
    name: 'Café colonial da tarde',
    short: 'Café da tarde',
    day: 'Domingo',
    from: '15h',
    to: '18h',
    text: 'A mesa se enche de novo para a tarde: bolos, cucas, empadas e frios, até o sol começar a baixar no horizonte.',
  },
]
export const SUNDAY = CAFE_OFF ? SUNDAY_ALL.filter((m) => m.exp !== CAFE) : SUNDAY_ALL

// O sábado à tarde, antes do rodízio (null enquanto o café estiver suspenso)
const SATURDAY_CAFE = {
  exp: CAFE,
  name: 'Café colonial de sábado',
  short: 'Café da tarde',
  day: 'Sábado',
  from: '14h',
  to: '17h',
  text: 'A mesa colonial também é servida no sábado à tarde: bolos, cucas, empadas e frios com a vista do vale, antes do rodízio da noite.',
}
export const SATURDAY = CAFE_OFF ? null : SATURDAY_CAFE

// o que vai à mesa do café colonial
export const MESA = ['Cucas', 'Pão caseiro', 'Empadas', 'Geleias', 'Bolos', 'Frios e salames', 'Bruschettas', 'Frutas']

export const VISITA = {
  name: 'Visitação',
  price: 'R$ 20,00',
  text: 'Quer só conhecer a casa, caminhar pelo jardim e ver o vale do alto? A visitação é por pessoa e pode ser combinada pelo WhatsApp.',
}

// resumo de horários usado no topo, no menu e no rodapé
export const HOURS = CAFE_OFF
  ? [
      { label: PIZZA.name, when: `${PIZZA.days}, ${PIZZA.hours}` },
      { label: 'Almoço', when: 'Domingos, 11h às 14h30' },
    ]
  : [
      { label: PIZZA.name, when: `${PIZZA.days}, ${PIZZA.hours}` },
      { label: 'Café colonial e almoço', when: 'Domingos, 8h às 18h' },
      { label: 'Café colonial de sábado', when: 'Sábados, 14h às 17h' },
    ]

const FAQ_ALL = [
  {
    q: 'Preciso reservar?',
    a: 'Recomendamos. A reserva é feita pelo WhatsApp: escolha a experiência, o dia e quantas pessoas vêm, e a gente confirma por lá.',
  },
  {
    q: 'Quanto custa?',
    a: `O café colonial custa ${CAFE.prices[0].price} por pessoa, no sábado e no domingo, e o almoço de domingo ${ALMOCO.prices[0].price}. O rodízio de pizzas custa ${PIZZA.prices[0].price} na quinta e na sexta e ${PIZZA.prices[1].price} no sábado. ${KIDS}. A visitação custa ${VISITA.price} por pessoa.`,
  },
  {
    q: 'Quais são os horários?',
    a: 'Rodízio de pizzas de quinta a sábado, das 18h30 à meia-noite. Aos sábados, café colonial das 14h às 17h. Aos domingos: café colonial das 8h às 10h30, almoço das 11h às 14h30 e café colonial de novo das 15h às 18h.',
  },
  {
    q: 'O que é servido no café colonial?',
    a: 'Uma experiência completa e farta, com pães, cucas, empadas, bolos, geleias, frutas e frios. Cerca de 95% dos nossos produtos são de fabricação própria.',
  },
  {
    q: 'Posso ir só para conhecer?',
    a: `Pode. A visitação custa ${VISITA.price} por pessoa. Mande uma mensagem pelo WhatsApp para combinar o melhor horário.`,
  },
  {
    q: 'Como é a pizza?',
    a: 'Massa artesanal maturada por 24 horas, ingredientes frescos e forno a lenha, com uma ampla variedade de sabores passando à vontade.',
  },
  {
    q: 'Onde fica?',
    a: `${ADDRESS.line}, ${ADDRESS.city}. O mapa logo acima abre a rota no Google Maps.`,
  },
]

// enquanto o café estiver suspenso, as respostas falam só do almoço e do rodízio
const FAQ_SEM_CAFE = {
  'Quanto custa?': `O almoço de domingo custa ${ALMOCO.prices[0].price} por pessoa. O rodízio de pizzas custa ${PIZZA.prices[0].price} na quinta e na sexta e ${PIZZA.prices[1].price} no sábado. ${KIDS}. A visitação custa ${VISITA.price} por pessoa.`,
  'Quais são os horários?': 'Rodízio de pizzas de quinta a sábado, das 18h30 à meia-noite. Aos domingos, almoço das 11h às 14h30.',
}
export const FAQ = CAFE_OFF
  ? FAQ_ALL.filter((f) => f.q !== 'O que é servido no café colonial?').map((f) => (FAQ_SEM_CAFE[f.q] ? { ...f, a: FAQ_SEM_CAFE[f.q] } : f))
  : FAQ_ALL
