'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Market } from '@/lib/config';

interface StorytellingSectionsProps {
  market: Market;
}

export default function StorytellingSections({ market }: StorytellingSectionsProps) {
  const isEs = market === 'es';

  return (
    <div className="space-y-0">
      {/* ==============================================================
          SECTION A: TRAVEL CONVENIENCE — Warm Ivory & Editorial Split
      ============================================================== */}
      <section className="py-20 sm:py-28 bg-ivory border-t border-borderLight overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Text Side */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-olive bg-sage/60 px-3.5 py-1.5 rounded-full">
                {isEs ? 'Comodidad en viaje' : 'Conveniência em viagem'}
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal font-serif tracking-tight leading-tight">
                {isEs
                  ? 'Diseñado para acompañarte en cada escapada'
                  : 'Concebido para acompanhar cada escapadinha'}
              </h2>

              <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
                {isEs
                  ? 'Olvídate de cargar con botellas pesadas de tamaño completo o pequeños botes desechables desordenados. Travéa reúne tus productos esenciales de higiene y cuidado en un diseño cilíndrico, estilizado y ligero.'
                  : 'Esqueça os frascos pesados de tamanho normal ou embalagens descartáveis desorganizadas. O Travéa reúne os seus produtos essenciais de higiene e cuidado num design cilíndrico, sofisticado e leve.'}
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-olive text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal text-base">
                      {isEs ? 'Ahorro de espacio inmediato' : 'Poupança de espaço imediata'}
                    </h4>
                    <p className="text-sm text-charcoal-muted mt-0.5">
                      {isEs
                        ? 'Ocupa menos de la mitad del espacio habitual en tu neceser o bolso de mano.'
                        : 'Ocupa menos de metade do espaço habitual no seu nécessaire ou mala de mão.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-olive text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal text-base">
                      {isEs ? 'Acceso rápido con un giro' : 'Acesso rápido com um simples rodar'}
                    </h4>
                    <p className="text-sm text-charcoal-muted mt-0.5">
                      {isEs
                        ? 'Gira la boquilla superior para dosificar champú, acondicionador, gel o loción al instante.'
                        : 'Rode a tampa para dosear champô, amaciador, gel ou loção num instante.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href={`/${market}#offers`}
                  className="inline-flex items-center gap-2.5 bg-olive hover:bg-olive-hover text-white font-bold px-7 py-3.5 rounded-2xl shadow-card transition-all active:scale-95 cursor-pointer text-sm sm:text-base"
                >
                  <span>{isEs ? 'Ver ofertas disponibles' : 'Ver ofertas disponíveis'}</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Image Side */}
            <div className="lg:col-span-6 relative aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden shadow-elevated border border-borderLight bg-sand/30 group">
              <Image
                src="/images/products/travea-travel-product.png"
                alt="Travéa en bolsa de viaje"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-borderLight shadow-card flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-olive font-mono">
                    Travéa · Travel Edition
                  </p>
                  <p className="text-sm font-bold text-charcoal mt-0.5">
                    {isEs ? 'El dispensador pensado para la mujer viajera' : 'O dispensador pensado para a mulher viajante'}
                  </p>
                </div>
                <span className="text-2xl">✨</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          SECTION B: EVERYDAY ORGANIZATION — Soft Sage Background (#DDE5D6)
      ============================================================== */}
      <section id="benefits" className="py-20 sm:py-28 bg-sage border-y border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-olive bg-white/80 px-4 py-1.5 rounded-full inline-block mb-3">
              {isEs ? 'Beneficios para tu día a día' : 'Vantagens para o seu dia a dia'}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal font-serif tracking-tight">
              {isEs ? 'Tu rutina de cuidado, siempre contigo' : 'A sua rotina de cuidados, sempre consigo'}
            </h2>
            <p className="text-base sm:text-lg text-charcoal/80 mt-4 leading-relaxed">
              {isEs
                ? 'Mantén tus fórmulas personales favoritas a mano sin derrames en el bolso, maleta de cabina o taquilla.'
                : 'Mantenha os seus produtos de beleza preferidos sempre à mão, sem derrames na mala de viagem ou no saco de treino.'}
            </p>
          </div>

          {/* 4 Feature Cards with Pure White backgrounds */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-3xl p-7 border border-sage-border shadow-card hover:shadow-elevated transition-all flex flex-col justify-between group">
              <div>
                <div className="w-13 h-13 rounded-2xl bg-sage-light text-olive flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-xl font-normal text-charcoal font-serif mb-2">
                  {isEs ? 'Todo en uno' : 'Tudo num só'}
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {isEs
                    ? 'Reemplaza hasta 4 botes individuales con una sola botella organizada y compacta.'
                    : 'Substitui até 4 frascos individuais por uma única garrafa compacta e elegante.'}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-borderLight/60 text-xs font-bold text-olive">
                {isEs ? 'Sin desorden' : 'Sem desorganização'}
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-3xl p-7 border border-sage-border shadow-card hover:shadow-elevated transition-all flex flex-col justify-between group">
              <div>
                <div className="w-13 h-13 rounded-2xl bg-sage-light text-olive flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <h3 className="text-xl font-normal text-charcoal font-serif mb-2">
                  {isEs ? '100% Recargable' : '100% Recarregável'}
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {isEs
                    ? 'Rellénalo una y otra vez con tu champú, acondicionador, gel corporal o loción favorita.'
                    : 'Encha vezes sem conta com o seu champô, gel de banho, amaciador ou loção preferida.'}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-borderLight/60 text-xs font-bold text-olive">
                {isEs ? 'Reutilizable y práctico' : 'Reutilizável e prático'}
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-3xl p-7 border border-sage-border shadow-card hover:shadow-elevated transition-all flex flex-col justify-between group">
              <div>
                <div className="w-13 h-13 rounded-2xl bg-sage-light text-olive flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-normal text-charcoal font-serif mb-2">
                  {isEs ? 'Dosificación fácil' : 'Dosagem precisa'}
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {isEs
                    ? 'Basta con presionar la bomba dispensadora superior para obtener la cantidad justa de producto.'
                    : 'Basta pressionar o doseador superior para obter a quantidade exata de produto.'}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-borderLight/60 text-xs font-bold text-olive">
                {isEs ? 'Cero derroches' : 'Sem desperdício'}
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-3xl p-7 border border-sage-border shadow-card hover:shadow-elevated transition-all flex flex-col justify-between group">
              <div>
                <div className="w-13 h-13 rounded-2xl bg-sage-light text-olive flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-normal text-charcoal font-serif mb-2">
                  {isEs ? 'Viajes y rutinas' : 'Viagens e rotinas'}
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {isEs
                    ? 'Perfecto para escapadas de fin de semana, hoteles, sesiones de gimnasio o tu rutina diaria.'
                    : 'Ideal para fins de semana fora, hotéis, idas ao ginásio ou a sua rotina diária.'}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-borderLight/60 text-xs font-bold text-olive">
                {isEs ? 'Versatilidad total' : 'Versatilidade total'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          SECTION C: ELEGANT DETAILS — Dusty Peach Accent (#E8CFC2)
      ============================================================== */}
      <section className="py-20 sm:py-28 bg-peach text-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual Frame */}
            <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-elevated border border-peach-dark/30 bg-white group">
              <Image
                src="/images/products/travea-lifestyle-interior.jpg"
                alt="Travéa en tocador elegante"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-olive border border-borderLight shadow-subtle">
                Travéa Aesthetic
              </div>
            </div>

            {/* Editorial Quote & Pitch */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-olive bg-white/70 px-4 py-1.5 rounded-full inline-block">
                {isEs ? 'Estética y funcionalidad' : 'Estética e funcionalidade'}
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal font-serif tracking-tight leading-tight">
                {isEs
                  ? 'Una experiencia refinada antes de cada salida'
                  : 'Uma experiência refinada antes de cada viagem'}
              </h2>

              <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
                {isEs
                  ? 'Empacar tus productos de belleza ya no tiene por qué ser una tarea engorrosa. Con un diseño pensado para lucir tan bien en el baño del hotel como en tu bolso de viaje, Travéa convierte el orden en parte de tu bienestar.'
                  : 'Preparar os seus produtos de beleza deixa de ser uma complicação. Com um design pensado para ficar tão bem na bancada do hotel como na sua mala, o Travéa transforma a organização numa extensão do seu bem-estar.'}
              </p>

              <div className="p-6 bg-white/90 rounded-2xl border border-peach-dark/20 shadow-card">
                <p className="text-sm sm:text-base italic text-charcoal font-serif">
                  {isEs
                    ? '«El dispensador definitivo para tener siempre a mano tu champú y gel sin desorden ni botes sueltos en el neceser.»'
                    : '«O dispensador indispensável para ter sempre o seu champô e gel à mão, sem desordem nem embalagens soltas.»'}
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-olive mt-3 font-mono">
                  — Travéa Travel Smarter
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          SECTION D: REAL LIFE GALLERY — Lifestyle Mosaic
      ============================================================== */}
      <section className="py-20 sm:py-28 bg-ivory border-t border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-olive bg-sage/50 px-4 py-1.5 rounded-full inline-block mb-3">
              {isEs ? 'En la vida real' : 'Na vida real'}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal font-serif tracking-tight">
              {isEs ? 'Pensado para tu día a día' : 'Pensado para o seu dia a dia'}
            </h2>
            <p className="text-base text-charcoal-muted mt-3">
              {isEs
                ? 'Imágenes reales de Travéa en habitaciones de hotel, cuartos de baño y escapadas de fin de semana.'
                : 'Imagens reais do Travéa em quartos de hotel, casas de banho e viagens de fim de semana.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-card border border-borderLight bg-white group">
              <Image
                src="/images/products/travea-lifestyle-use-01.jpg"
                alt="Travéa uso en viaje"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent flex items-end p-6">
                <span className="text-xs font-semibold text-white bg-olive/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full">
                  {isEs ? 'Dosificación limpia y precisa' : 'Dosagem limpa e precisa'}
                </span>
              </div>
            </div>

            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-card border border-borderLight bg-white group">
              <Image
                src="/images/products/travea-lifestyle-use-02.jpg"
                alt="Travéa cuidado personal"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent flex items-end p-6">
                <span className="text-xs font-semibold text-white bg-olive/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full">
                  {isEs ? 'Higiene diaria sin botes pesados' : 'Higiene diária sem frascos pesados'}
                </span>
              </div>
            </div>

            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-card border border-borderLight bg-white group sm:col-span-2 lg:col-span-1">
              <Image
                src="/images/products/travea-lifestyle-care.jpg"
                alt="Travéa botellas de cuidado"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent flex items-end p-6">
                <span className="text-xs font-semibold text-white bg-olive/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full">
                  {isEs ? 'Para champú, gel y acondicionador' : 'Para champô, gel e amaciador'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
