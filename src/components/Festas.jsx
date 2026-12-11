import { WHATSAPP } from '../data/site'
import { Arrow } from './Logo'
import Roll from './Roll'

const askLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá! Vim pelo site e gostaria de reservar a ceia de fim de ano da Cantina Pôr do Sol.')}`

// o mesmo cardápio serve a ceia de Natal e a de Ano Novo
const MENU = [
  ['Entradas · Canapés', [
    ['Gorgonzola e pera', 'Pão branco com creme de ricota e gorgonzola, pera, nozes e um fio de mel.'],
    ['Caponata', 'Pão de grãos com caponata de berinjela.'],
    ['Burrata e presunto cru', 'Pão preto com creme de burrata, presunto cru e redução de balsâmico.'],
  ]],
  ['Saladas e pratos frios', [
    ['Carpaccio tradicional', 'Alcaparras, cebola roxa picada, parmesão ralado e molho de azeite e limão.'],
    ['Maionese de massa verde', 'Com castanhas de caju.'],
    ['Salada Caprese', 'Fatias de tomate fresco, muçarela fresca e pesto de manjericão.'],
  ]],
  ['Acompanhamentos', [
    ['Arroz natalino', 'Arroz branco com tirinhas finas de cenoura crua, uvas-passas e amêndoas laminadas tostadas.'],
    ['Farofa tropical', 'Farofa de abacaxi com bacon.'],
    ['Batatas rústicas', 'Batatas pequenas assadas com manteiga e ervas frescas.'],
  ]],
  ['Pratos principais', [
    ['Tender natalino', 'Glaceado de mel, laranja e mostarda, decorado com pêssegos em calda.'],
    ['Peru assado', 'Tradicional ou recheado, acompanhado de molho do próprio assado.'],
    ['Lombo suíno assado', 'Com molho de vinho branco e alecrim.'],
    ['Pernil assado', ''],
  ]],
  ['Sobremesas', [
    ['Rabanadas tradicionais', 'Finalizadas com açúcar e canela.'],
    ['Tiramisù clássico', 'Mascarpone, café, biscoitos savoiardi e cacau.'],
    ['Salada de frutas frescas', 'Seleção de frutas da estação.'],
  ]],
]

export default function Festas() {
  return (
    <section id="festas" className="gutter bg-basalto py-24 text-cal md:py-36">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-5 md:grid-cols-12">
          <p data-fade className="flex items-baseline gap-3 text-[15px] font-medium md:col-span-4">
            <span className="text-ouro">Fim de ano</span>
            <span>Natal e Réveillon</span>
          </p>
          <div className="md:col-span-8">
            <h2 data-split className="text-[clamp(34px,4.4vw,62px)]">Ceias de Natal e de Ano Novo na cantina</h2>
            <p data-fade className="serif mt-6 max-w-[620px] text-[clamp(20px,1.8vw,24px)] leading-[1.4] text-cal/85">
              Para fechar o ano à mesa: canapés, pratos frios, assados e sobremesas da casa, com a vista do vale ao fundo.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-12 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {MENU.map(([title, items]) => (
            <div key={title} data-reveal>
              <h3 className="border-b border-ouro/60 pb-3 text-[13px] font-semibold uppercase tracking-[0.22em] text-ouro">{title}</h3>
              <ul>
                {items.map(([name, text]) => (
                  <li key={name} className="border-b border-cal/15 py-4">
                    <p className="serif text-[22px] leading-tight">{name}</p>
                    {text && <p className="mt-1 text-[15px] text-cal/65">{text}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-14 btn-row flex flex-wrap gap-2.5">
          <a href={askLink} target="_blank" rel="noopener" className="btn btn-ouro">
            <Roll>Reservar a ceia</Roll>
            <span className="sq" aria-hidden="true"><Arrow /></span>
          </a>
          <a href="./cardapios/ceia-de-natal.pdf" target="_blank" rel="noopener" className="btn btn-linha-clara">
            <Roll>Cardápio de Natal (PDF)</Roll>
          </a>
          <a href="./cardapios/ceia-de-ano-novo.pdf" target="_blank" rel="noopener" className="btn btn-linha-clara">
            <Roll>Cardápio de Ano Novo (PDF)</Roll>
          </a>
        </div>
      </div>
    </section>
  )
}
