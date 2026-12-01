'use client';

import React from 'react';
import Image from 'next/image';
import { Market } from '@/lib/config';

interface ReviewsSectionProps {
  market: Market;
}

const REVIEWS_DATA = [
  {
    image: '/images/review1.jpg',
    name: { es: 'Elena M.', pt: 'Beatriz S.' },
    city: { es: 'Madrid', pt: 'Porto' },
    date: { es: 'Hace 3 días', pt: 'Há 3 dias' },
    title: {
      es: '«Un antes y un después para mis viajes»',
      pt: '«Uma mudança total para as minhas viagens»',
    },
    comment: {
      es: 'Viajo con frecuencia por trabajo y siempre era un lío llevar botes sueltos en el neceser. Con Travéa tengo mi champú y mi gel en una sola botella súper compacta. El material se nota resistente y no gotea nada.',
      pt: 'Viajo com frequência em trabalho e era sempre uma confusão levar frascos soltos no nécessaire. Com o Travéa tenho o meu champô e gel num só produto super compacto. O material é muito resistente e não derrama.',
    },
    rating: 5,
    package: { es: 'Pack 2 Botellas (Verde + Blanco)', pt: 'Pack 2 Garrafas (Verde + Branco)' },
  },
  {
    image: '/images/review2.jpg',
    name: { es: 'Carmen R.', pt: 'Inês M.' },
    city: { es: 'Valencia', pt: 'Lisboa' },
    date: { es: 'Hace 1 semana', pt: 'Há 1 semana' },
    title: {
      es: '«Elegante, práctico y muy fácil de rellenar»',
      pt: '«Elegante, prático e muito fácil de encher»',
    },
    comment: {
      es: 'Compré el pack dúo para mi hermana y para mí. Nos encanta el diseño y lo fácil que es cambiar entre un compartimento y otro con solo girar el cabezal. Además, el pago contra reembolso me dio muchísima tranquilidad.',
      pt: 'Comprei o pack duplo para mim e para a minha irmã. Adorámos o design e a facilidade com que se roda a tampa para selecionar o produto pretendido. O pagamento à cobrança deu-me total tranquilidade.',
    },
    rating: 5,
    package: { es: 'Pack 2 Botellas (Recomendado)', pt: 'Pack 2 Garrafas (Recomendado)' },
  },
  {
    image: '/images/review3.jpg',
    name: { es: 'Lucía T.', pt: 'Mariana C.' },
    city: { es: 'Sevilla', pt: 'Coimbra' },
    date: { es: 'Hace 2 semanas', pt: 'Há 2 semanas' },
    title: {
      es: '«Genial tanto para avión como para el gimnasio»',
      pt: '«Excelente tanto para avião como para o ginásio»',
    },
    comment: {
      es: 'Lo utilizo a diario para la bolsa del gimnasio y los fines de semana de escapada. Ahorra muchísimo espacio en la maleta. La entrega fue rapidísima y pagué en efectivo al repartidor al recibirlo en casa.',
      pt: 'Uso diariamente no saco de ginásio e nos fins de semana fora. Poupa imenso espaço na mala. A entrega foi muito rápida e paguei diretamente ao estafeta no momento da receção.',
    },
    rating: 5,
    package: { es: 'Pack 3 Botellas (Familiar)', pt: 'Pack 3 Garrafas (Familiar)' },
  },
];

export default function ReviewsSection({ market }: ReviewsSectionProps) {
  const isEs = market === 'es';

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-ivory border-t border-borderLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-olive bg-sage/60 px-4 py-1.5 rounded-full inline-block mb-3">
            {isEs ? 'Experiencias de viajeras' : 'Experiências de clientes'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal font-serif tracking-tight">
            {isEs ? 'Lo que dicen nuestras clientas' : 'O que dizem as nossas clientes'}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex text-amber-500 text-lg">★★★★★</div>
            <span className="text-sm font-bold text-charcoal">4.9 / 5</span>
            <span className="text-sm text-charcoal-muted">
              ({isEs ? 'Opiniones de clientas verificadas' : 'Avaliações de clientes verificadas'})
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS_DATA.map((rev, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-borderLight shadow-card flex flex-col justify-between hover:shadow-elevated transition-all"
            >
              <div>
                {/* Photo + Customer Header */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-sage flex-shrink-0 shadow-subtle">
                    <Image
                      src={rev.image}
                      alt={rev.name[market]}
                      fill
                      className="object-cover object-top"
                      sizes="56px"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal text-base leading-tight">
                      {rev.name[market]}
                    </h4>
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      {rev.city[market]} · <span className="text-olive font-medium">✓ {isEs ? 'Compradora verificada' : 'Cliente verificada'}</span>
                    </p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-500 text-sm mb-3">
                  {'★'.repeat(rev.rating)}
                </div>

                {/* Title & Comment */}
                <h5 className="font-bold text-charcoal font-serif text-base mb-2">
                  {rev.title[market]}
                </h5>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {rev.comment[market]}
                </p>
              </div>

              {/* Package Tag & Date */}
              <div className="mt-6 pt-4 border-t border-borderLight/60 flex items-center justify-between text-xs text-charcoal/60">
                <span className="font-medium text-olive">{rev.package[market]}</span>
                <span>{rev.date[market]}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Footnote */}
        <div className="mt-12 text-center text-xs text-charcoal/60 max-w-lg mx-auto leading-relaxed">
          {isEs
            ? 'Nos aseguramos de que cada valoración provenga de usuarias que han realizado pedidos en España y Portugal.'
            : 'Garantimos que cada avaliação resulta de clientes que efetuaram encomendas em Portugal e Espanha.'}
        </div>
      </div>
    </section>
  );
}
