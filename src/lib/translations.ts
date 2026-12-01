import { Market } from './config';

export interface Translations {
  announcement: string;
  nav: {
    shop: string;
    howToUse: string;
    specs: string;
    faq: string;
    contact: string;
    selectCountry: string;
    cart: string;
  };
  countryModal: {
    title: string;
    subtitle: string;
    spainLabel: string;
    spainDesc: string;
    portugalLabel: string;
    portugalDesc: string;
    confirmBtn: string;
    changeAnytime: string;
  };
  hero: {
    badge: string;
    headline: string;
    description: string;
    cta: string;
    freeShippingBadge: string;
    codBadge: string;
    selectColorLabel: string;
    bottleIndexLabel: string;
    inStock: string;
  };
  trustStrip: {
    freeShippingTitle: string;
    freeShippingDesc: string;
    codTitle: string;
    codDesc: string;
    supportTitle: string;
    supportDesc: string;
  };
  benefits: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
  };
  howToUse: {
    title: string;
    subtitle: string;
    steps: Array<{
      stepNumber: string;
      title: string;
      desc: string;
    }>;
  };
  gallery: {
    title: string;
    subtitle: string;
  };
  specs: {
    title: string;
    subtitle: string;
    nameLabel: string;
    colorLabel: string;
    colorValue: string;
    useLabel: string;
    useValue: string;
    dimensionsLabel: string;
    dimensionsValue: string;
    weightLabel: string;
    weightValue: string;
    includesLabel: string;
    includesValue: string;
  };
  bundles: {
    title: string;
    subtitle: string;
    saveBadge: string;
    shippingFree: string;
    colorCustomization: string;
    totalLabel: string;
    cta: string;
  };
  reviews: {
    title: string;
    subtitle: string;
    notice: string;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  finalCta: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  footer: {
    tagline: string;
    linksTitle: string;
    legalTitle: string;
    contactTitle: string;
    shipping: string;
    returns: string;
    privacy: string;
    terms: string;
    contact: string;
    rightsReserved: string;
    changeCountry: string;
    supportEmail: string;
  };
  stickyCta: {
    cta: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    orderSummary: string;
    freeShipping: string;
    total: string;
    shippingDetails: string;
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    phoneHelp: string;
    address: string;
    addressPlaceholder: string;
    city: string;
    cityPlaceholder: string;
    postalCode: string;
    postalCodePlaceholder: string;
    notes: string;
    notesPlaceholder: string;
    paymentMethodTitle: string;
    paymentMethodBadge: string;
    paymentMethodDesc: string;
    submitOrder: string;
    submitting: string;
    secureNotice: string;
    errors: {
      required: string;
      invalidPhone: string;
      invalidPostal: string;
      genericError: string;
    };
  };
  confirmation: {
    title: string;
    message: string;
    orderReference: string;
    deliveryNotice: string;
    orderSummary: string;
    quantity: string;
    bottleColors: string;
    paymentMethod: string;
    total: string;
    backToHome: string;
    contactSupport: string;
  };
  policies: {
    shipping: {
      title: string;
      intro: string;
      points: Array<{ title: string; content: string }>;
    };
    returns: {
      title: string;
      intro: string;
      points: Array<{ title: string; content: string }>;
    };
    privacy: {
      title: string;
      intro: string;
      points: Array<{ title: string; content: string }>;
    };
    terms: {
      title: string;
      intro: string;
      points: Array<{ title: string; content: string }>;
    };
    contact: {
      title: string;
      intro: string;
      emailLabel: string;
      hoursLabel: string;
      hoursValue: string;
      formNotice: string;
    };
  };
}

export const TRANSLATIONS: Record<Market, Translations> = {
  es: {
    announcement: 'Envío gratuito en España · Pago contra reembolso',
    nav: {
      shop: 'Comprar',
      howToUse: 'Modo de uso',
      specs: 'Especificaciones',
      faq: 'Preguntas frecuentes',
      contact: 'Contacto',
      selectCountry: 'España (ES)',
      cart: 'Mi pedido',
    },
    countryModal: {
      title: '¿Desde dónde realizas tu pedido?',
      subtitle: 'Selecciona tu país para ajustar la moneda, el idioma y las condiciones de envío gratuito con pago contra reembolso.',
      spainLabel: 'España',
      spainDesc: 'Envío gratuito a toda España · Pago contra reembolso en efectivo',
      portugalLabel: 'Portugal',
      portugalDesc: 'Envio grátis para todo o país · Pagamento à cobrança na entrega',
      confirmBtn: 'Continuar a la tienda',
      changeAnytime: 'Puedes cambiar de país en cualquier momento desde la cabecera o el pie de página.',
    },
    hero: {
      badge: 'Organizador de viaje 4 en 1',
      headline: 'Tu rutina de cuidado personal, siempre contigo',
      description: 'Organiza tus productos de cuidado personal y disfruta de una forma más práctica de viajar.',
      cta: 'Comprar ahora',
      freeShippingBadge: 'Envío gratuito',
      codBadge: 'Pago contra reembolso',
      selectColorLabel: 'Selecciona el color:',
      bottleIndexLabel: 'Botella',
      inStock: 'En stock para entrega inmediata',
    },
    trustStrip: {
      freeShippingTitle: 'Envío gratuito',
      freeShippingDesc: 'Sin gastos ocultos en toda España peninsular e islas.',
      codTitle: 'Pago contra reembolso',
      codDesc: 'Paga cómodamente en efectivo cuando recibas tu paquete en mano.',
      supportTitle: 'Atención al cliente',
      supportDesc: 'Soporte directo antes y después de tu entrega.',
    },
    benefits: {
      title: 'Diseñado para tu comodidad en cada escapada',
      subtitle: 'Una solución refinada para llevar tus productos de higiene sin complicaciones ni desorden.',
      items: [
        {
          title: 'Todo organizado para tus viajes',
          desc: 'Un diseño compacto que te ayuda a mantener tus productos de cuidado personal organizados en un solo lugar.',
        },
        {
          title: 'Cuatro dispensadores en uno',
          desc: 'Integra cuatro recipientes interiores recargables en una única estructura cilíndrica fácil de empacar.',
        },
        {
          title: 'Recargable y reutilizable',
          desc: 'Rellena fácilmente tus recipientes con champú, gel de ducha, acondicionador o crema corporal.',
        },
        {
          title: 'Conveniente en cada rutina',
          desc: 'Perfecto para escapadas de fin de semana, viajes de negocios, visitas al gimnasio o estancias en hotel.',
        },
      ],
    },
    howToUse: {
      title: 'Modo de uso sencillo en 3 pasos',
      subtitle: 'Comienza a viajar de manera más práctica y ordenada.',
      steps: [
        {
          stepNumber: '01',
          title: 'Rellena cada compartimento',
          desc: 'Extrae los dispensadores interiores y rellénalos con tu champú, gel de baño o producto favorito.',
        },
        {
          stepNumber: '02',
          title: 'Cierra y ajusta el cabezal',
          desc: 'Coloca los frascos en su posición y gira la tapa superior para alinear el dispensador del producto que deseas utilizar.',
        },
        {
          stepNumber: '03',
          title: 'Listo para viajar',
          desc: 'Guárdalo directamente en tu neceser o maleta y llévalo contigo a donde vayas sin desorden.',
        },
      ],
    },
    gallery: {
      title: 'Elegancia y practicidad en cada detalle',
      subtitle: 'Fotografías reales del dispensador Travéa en entornos de viaje y cuidado personal.',
    },
    specs: {
      title: 'Especificaciones del producto',
      subtitle: 'Información técnica verificada del dispensador Travéa 4 en 1.',
      nameLabel: 'Nombre del producto',
      colorLabel: 'Colores disponibles',
      colorValue: 'Blanco / Verde',
      useLabel: 'Uso recomendado',
      useValue: 'Champú y gel de ducha',
      dimensionsLabel: 'Dimensiones',
      dimensionsValue: '17,3 × 6,5 × 6,5 cm',
      weightLabel: 'Peso en vacío',
      weightValue: '208 g',
      includesLabel: 'Contenido del paquete',
      includesValue: '1 botella exterior dispensadora con 4 frascos interiores recargables y pegatinas identificativas en inglés.',
    },
    bundles: {
      title: 'Elige tu pack Travéa',
      subtitle: 'Todos los packs incluyen envío gratuito y pago contra reembolso al recibir.',
      saveBadge: 'Ahorras',
      shippingFree: 'Envío gratuito incluido',
      colorCustomization: 'Personaliza los colores de tu pack:',
      totalLabel: 'Total a pagar:',
      cta: 'Seleccionar este pack',
    },
    reviews: {
      title: 'Opiniones y comentarios de clientes',
      subtitle: 'La satisfacción de quienes ya viajan con Travéa.',
      notice: 'Nuestra sección de valoraciones se actualizará próximamente con las reseñas verificadas de compradores reales.',
    },
    faq: {
      title: 'Preguntas frecuentes',
      subtitle: 'Respuestas claras a las dudas más comunes sobre Travéa y el proceso de compra.',
      items: [
        {
          q: '¿Qué incluye el producto?',
          a: 'El paquete incluye 1 botella dispensadora Travéa 4 en 1 con 4 frascos interiores recargables para champú y gel de ducha, además de pegatinas identificativas en inglés.',
        },
        {
          q: '¿Qué colores están disponibles?',
          a: 'Está disponible en color Blanco y color Verde. Ambos cuentan con el mismo acabado minimalista.',
        },
        {
          q: '¿Puedo elegir el color de cada botella?',
          a: 'Sí, en los packs de 2 y 3 botellas puedes seleccionar individualmente el color de cada una antes de completar tu pedido.',
        },
        {
          q: '¿Cómo funciona el pago contra reembolso?',
          a: 'No tienes que pagar nada con tarjeta por adelantado. Realizas tu pedido con tus datos de envío y abonas el importe exacto en efectivo al repartidor en el momento de la entrega.',
        },
        {
          q: '¿Cuánto cuesta el envío?',
          a: 'El envío es completamente gratuito a toda España peninsular e islas en todos los packs.',
        },
        {
          q: '¿Cuánto tarda la entrega?',
          a: 'El plazo estimado de entrega se confirmará durante la gestión y procesamiento de tu pedido. Nuestro equipo se pondrá en contacto contigo para verificar los detalles.',
        },
        {
          q: '¿Puedo devolver mi pedido?',
          a: 'Sí. Dispones de un plazo de desistimiento legal de 14 días naturales desde la recepción de tu compra, siempre que el producto conserve su estado original y sin usar.',
        },
      ],
    },
    finalCta: {
      headline: 'Prepárate para viajar con Travéa',
      subheadline: 'Elige tu pack y realiza tu pedido en pocos pasos.',
      cta: 'Realizar pedido',
    },
    footer: {
      tagline: 'Organización refinada y elegante para tus productos de cuidado personal en viaje.',
      linksTitle: 'Enlaces rápidos',
      legalTitle: 'Información legal',
      contactTitle: 'Atención al cliente',
      shipping: 'Política de envío',
      returns: 'Política de devoluciones',
      privacy: 'Política de privacidad',
      terms: 'Términos y condiciones',
      contact: 'Contacto',
      rightsReserved: 'Travéa — Travel smarter. Feel beautiful. Todos los derechos reservados.',
      changeCountry: 'Cambiar de país',
      supportEmail: 'admin@toumitrading.org',
    },
    stickyCta: {
      cta: 'Comprar ahora',
    },
    checkout: {
      title: 'Finalizar pedido contra reembolso',
      subtitle: 'Pagas en efectivo al recibir tu paquete. Envío gratuito en España.',
      orderSummary: 'Resumen de tu pedido',
      freeShipping: 'Gratis',
      total: 'Total a abonar en la entrega:',
      shippingDetails: 'Datos de entrega',
      fullName: 'Nombre y apellidos',
      fullNamePlaceholder: 'Ej. Laura Martínez Gómez',
      phone: 'Número de teléfono',
      phonePlaceholder: '612 345 678',
      phoneHelp: 'El repartidor te llamará antes de la entrega para confirmar el horario.',
      address: 'Dirección completa (calle, número, piso/puerta)',
      addressPlaceholder: 'Ej. Calle Gran Vía 24, 3º B',
      city: 'Ciudad o localidad',
      cityPlaceholder: 'Ej. Madrid',
      postalCode: 'Código postal',
      postalCodePlaceholder: '28013',
      notes: 'Instrucciones adicionales para el repartidor (opcional)',
      notesPlaceholder: 'Ej. Dejar en conserjería o llamar al interfono',
      paymentMethodTitle: 'Método de pago',
      paymentMethodBadge: 'Pago contra reembolso',
      paymentMethodDesc: 'Pagarás en efectivo el importe total al repartidor al recibir tu pedido en tu domicilio.',
      submitOrder: 'Confirmar pedido contra reembolso',
      submitting: 'Procesando tu pedido...',
      secureNotice: 'Tus datos solo se utilizarán para la gestión y entrega de tu pedido.',
      errors: {
        required: 'Este campo es obligatorio.',
        invalidPhone: 'Por favor, introduce un número de teléfono válido de España (9 dígitos).',
        invalidPostal: 'Por favor, introduce un código postal válido (5 dígitos).',
        genericError: 'Ha ocurrido un error al tramitar tu pedido. Por favor, inténtalo de nuevo.',
      },
    },
    confirmation: {
      title: '¡Gracias por tu pedido!',
      message: 'Hemos recibido tu pedido correctamente. Nuestro equipo se pondrá en contacto contigo para confirmar los detalles de la entrega.',
      orderReference: 'Referencia del pedido',
      deliveryNotice: 'Importante: Prepara el importe en efectivo para abonar al repartidor en la entrega.',
      orderSummary: 'Detalles del pedido',
      quantity: 'Cantidad',
      bottleColors: 'Colores seleccionados',
      paymentMethod: 'Forma de pago',
      total: 'Total a pagar en la entrega',
      backToHome: 'Volver a la tienda',
      contactSupport: '¿Tienes alguna duda sobre tu entrega?',
    },
    policies: {
      shipping: {
        title: 'Política de Envío — España',
        intro: 'En Travéa nos esforzamos por ofrecer un servicio de entrega transparente, cómodo y seguro.',
        points: [
          {
            title: 'Envío gratuito',
            content: 'El envío es gratuito en España en todos los pedidos realizados a través de nuestra web. No aplicamos cargos adicionales de transporte.',
          },
          {
            title: 'Plazo de entrega estimado',
            content: 'El envío es gratuito en España. El plazo estimado de entrega se confirmará durante la gestión del pedido por parte de nuestro equipo de atención al cliente.',
          },
          {
            title: 'Modalidad de pago contra reembolso',
            content: 'Todos los pedidos se gestionan mediante pago contra reembolso. El cliente abona el importe exacto en efectivo al mensajero en el momento de la entrega física.',
          },
          {
            title: 'Contacto para consultas de envío',
            content: 'Si necesitas consultar el estado de tu envío o realizar alguna modificación en tu dirección, escríbenos a admin@toumitrading.org.',
          },
        ],
      },
      returns: {
        title: 'Política de Devoluciones y Desistimiento',
        intro: 'De conformidad con la legislación española y europea en materia de defensa de los consumidores y usuarios (Real Decreto Legislativo 1/2007).',
        points: [
          {
            title: 'Derecho de desistimiento (14 días)',
            content: 'Dispones de un plazo legal de 14 días naturales a partir de la fecha de recepción del producto para desistir de tu compra sin necesidad de justificación.',
          },
          {
            title: 'Condiciones de devolución e higiene',
            content: 'Por razones de protección de la salud y de higiene, los dispensadores de viaje no podrán devolverse si han sido desprecintados, llenados o utilizados con líquidos cosméticos tras la entrega. El producto debe encontrarse sin usar, en su embalaje original y con todos sus accesorios.',
          },
          {
            title: 'Procedimiento de solicitud',
            content: 'Para ejercer tu derecho de desistimiento, contacta con nuestro servicio de atención al cliente en admin@toumitrading.org indicando tu número de referencia de pedido y te indicaremos las instrucciones para la devolución.',
          },
          {
            title: 'Reembolso',
            content: 'Una vez recibido e inspeccionado el producto en nuestras instalaciones para verificar su estado, procederemos al reembolso mediante transferencia bancaria acordada con el cliente en un plazo máximo de 14 días.',
          },
          {
            title: 'Productos defectuosos o incidencias',
            content: 'Si tu pedido llega con algún defecto de fabricación o daño sufrido durante el transporte, ponte en contacto con nosotros en un plazo de 48 horas tras la entrega para gestionar su sustitución gratuita.',
          },
        ],
      },
      privacy: {
        title: 'Política de Privacidad y Protección de Datos',
        intro: 'En cumplimiento del Reglamento General de Protección de Datos (RGPD UE 2016/679) y la Ley Orgánica 3/2018 (LOPDGDD).',
        points: [
          {
            title: 'Responsable del tratamiento',
            content: 'La marca Travéa y la empresa gestora Toumi Trading. Para cualquier consulta sobre tus datos personales puedes contactar en admin@toumitrading.org.',
          },
          {
            title: 'Datos recopilados y finalidad',
            content: 'Recopilamos únicamente los datos necesarios para la gestión, tramitación y entrega física de tus pedidos contra reembolso: nombre y apellidos, número de teléfono, dirección postal completa y notas de entrega.',
          },
          {
            title: 'Base legal para el tratamiento',
            content: 'La ejecución del contrato de compraventa y prestación del servicio de entrega solicitado por el usuario.',
          },
          {
            title: 'Comunicación de datos a terceros',
            content: 'Tus datos de contacto y entrega se comunican exclusivamente a las empresas de transporte y mensajería encargadas de realizar la entrega y el cobro contra reembolso.',
          },
          {
            title: 'Derechos del usuario',
            content: 'Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación y oposición en cualquier momento enviando un correo a admin@toumitrading.org.',
          },
        ],
      },
      terms: {
        title: 'Términos y Condiciones Generales de Venta',
        intro: 'Las presentes condiciones regulan la compra de productos Travéa a través de este sitio web.',
        points: [
          {
            title: 'Ámbito de aplicación',
            content: 'Las presentes condiciones son aplicables a las ventas realizadas a clientes particulares residentes en España.',
          },
          {
            title: 'Precios y ofertas',
            content: 'Todos los precios indicados en la web están expresados en euros (€) e incluyen los impuestos aplicables. El envío es gratuito.',
          },
          {
            title: 'Procedimiento de compra y pago',
            content: 'El pedido se formaliza a través del formulario web seleccionando el pack deseado. El pago se efectúa íntegramente contra reembolso en efectivo en el momento de la entrega.',
          },
          {
            title: 'Confirmación y compromiso de entrega',
            content: 'Al realizar el pedido, el cliente se compromete a recibir el envío y abonar su importe al transportista en la dirección facilitada.',
          },
          {
            title: 'Contacto y resolución de litigios',
            content: 'Para cualquier reclamación o discrepancia, el cliente puede dirigirse por escrito a admin@toumitrading.org.',
          },
        ],
      },
      contact: {
        title: 'Atención al Cliente Travéa',
        intro: 'Estamos a tu disposición para ayudarte con cualquier consulta sobre tu pedido o sobre el producto.',
        emailLabel: 'Correo electrónico de contacto',
        hoursLabel: 'Horario de atención',
        hoursValue: 'Lunes a viernes de 09:00 a 18:00',
        formNotice: 'Respondemos a todas las solicitudes en un plazo habitual de 24 horas laborables.',
      },
    },
  },
  pt: {
    announcement: 'Envio grátis em Portugal · Pagamento à cobrança',
    nav: {
      shop: 'Comprar',
      howToUse: 'Como usar',
      specs: 'Especificações',
      faq: 'Perguntas frequentes',
      contact: 'Contacto',
      selectCountry: 'Portugal (PT)',
      cart: 'A minha encomenda',
    },
    countryModal: {
      title: 'De onde está a fazer a sua encomenda?',
      subtitle: 'Selecione o seu país para configurar o idioma, a moeda e as condições de envio gratuito com pagamento à cobrança.',
      spainLabel: 'Espanha',
      spainDesc: 'Envio gratuito para toda a Espanha · Pagamento em numerário na entrega',
      portugalLabel: 'Portugal',
      portugalDesc: 'Envio grátis em Portugal · Pagamento à cobrança no momento da entrega',
      confirmBtn: 'Continuar para a loja',
      changeAnytime: 'Pode alterar o país a qualquer momento no cabeçalho ou no rodapé.',
    },
    hero: {
      badge: 'Dispensador de viagem 4 em 1',
      headline: 'A sua rotina de cuidados, sempre consigo',
      description: 'Organize os seus produtos de cuidado pessoal e viaje com mais praticidade.',
      cta: 'Comprar agora',
      freeShippingBadge: 'Envio grátis',
      codBadge: 'Pagamento à cobrança',
      selectColorLabel: 'Selecione a cor:',
      bottleIndexLabel: 'Garrafa',
      inStock: 'Em stock para entrega imediata',
    },
    trustStrip: {
      freeShippingTitle: 'Envio grátis',
      freeShippingDesc: 'Sem qualquer custo adicional em todo o território de Portugal.',
      codTitle: 'Pagamento à cobrança',
      codDesc: 'Pague comodamente em numerário no momento em que recebe a encomenda.',
      supportTitle: 'Apoio ao cliente',
      supportDesc: 'Apoio dedicado antes e após a entrega da sua encomenda.',
    },
    benefits: {
      title: 'Concebido para simplificar as suas viagens',
      subtitle: 'Uma solução inteligente e refinada para transportar os seus produtos essenciais.',
      items: [
        {
          title: 'Tudo organizado para as suas viagens',
          desc: 'Um design compacto que ajuda a manter os seus produtos de cuidado pessoal organizados num só lugar.',
        },
        {
          title: 'Quatro dispensadores num só',
          desc: 'Combina quatro frascos interiores recarregáveis numa estrutura cilíndrica prática e elegante.',
        },
        {
          title: 'Recarregável e reutilizável',
          desc: 'Encha facilmente com o seu champô, gel de banho, amaciador ou loção favorita.',
        },
        {
          title: 'Prático em qualquer rotina',
          desc: 'Ideal para viagens de fim de semana, trabalho, idas ao ginásio ou utilização diária.',
        },
      ],
    },
    howToUse: {
      title: 'Modo de utilização simples em 3 passos',
      subtitle: 'Comece a viajar com maior organização e tranquilidade.',
      steps: [
        {
          stepNumber: '01',
          title: 'Encha cada frasco',
          desc: 'Retire os recipientes interiores e preencha cada um com o seu produto de higiene habitual.',
        },
        {
          stepNumber: '02',
          title: 'Feche e selecione a tampa',
          desc: 'Encaixe os frascos na garrafa e rode o topo para selecionar o produto que pretende utilizar.',
        },
        {
          stepNumber: '03',
          title: 'Pronto a viajar',
          desc: 'Guarde no seu nécessaire ou mala de viagem e leve a sua rotina consigo para todo o lado.',
        },
      ],
    },
    gallery: {
      title: 'Elegância e praticidade em cada detalhe',
      subtitle: 'Imagens reais do dispensador Travéa em ambiente de viagem e cuidados diários.',
    },
    specs: {
      title: 'Especificações do produto',
      subtitle: 'Informações técnicas verificadas da garrafa Travéa 4 em 1.',
      nameLabel: 'Nome do produto',
      colorLabel: 'Cores disponíveis',
      colorValue: 'Branco / Verde',
      useLabel: 'Utilização recomendada',
      useValue: 'Champô e gel de banho',
      dimensionsLabel: 'Dimensões',
      dimensionsValue: '17,3 × 6,5 × 6,5 cm',
      weightLabel: 'Peso vazio',
      weightValue: '208 g',
      includesLabel: 'Conteúdo da embalagem',
      includesValue: '1 garrafa exterior dispensadora com 4 frascos interiores recarregáveis e etiquetas adesivas em inglês.',
    },
    bundles: {
      title: 'Escolha o seu pack Travéa',
      subtitle: 'Todos os packs incluem envio grátis e pagamento apenas no ato da entrega.',
      saveBadge: 'Poupança de',
      shippingFree: 'Envio gratuito incluído',
      colorCustomization: 'Personalize as cores do seu pack:',
      totalLabel: 'Total a pagar:',
      cta: 'Selecionar este pack',
    },
    reviews: {
      title: 'Avaliações e comentários de clientes',
      subtitle: 'A experiência de quem já viaja com Travéa.',
      notice: 'A secção de avaliações será atualizada brevemente com opiniões verificadas de clientes reais.',
    },
    faq: {
      title: 'Perguntas frequentes',
      subtitle: 'Respostas claras às dúvidas mais frequentes sobre Travéa e o processo de encomenda.',
      items: [
        {
          q: 'O que está incluído no produto?',
          a: 'O conjunto inclui 1 garrafa dispensadora Travéa 4 em 1 com 4 frascos interiores recarregáveis para champô e gel de banho, além de etiquetas adesivas em inglês.',
        },
        {
          q: 'Que cores estão disponíveis?',
          a: 'Está disponível nas cores Branco e Verde, ambas com o mesmo acabamento minimalista.',
        },
        {
          q: 'Posso escolher a cor de cada garrafa?',
          a: 'Sim, nos packs de 2 e 3 garrafas pode selecionar individualmente a cor pretendida para cada unidade antes de concluir a sua encomenda.',
        },
        {
          q: 'Como funciona o pagamento à cobrança?',
          a: 'Não precisa de pagar nada com cartão online. Preenche os dados de entrega e paga o valor exato em numerário diretamente ao estafeta no momento em que recebe a encomenda.',
        },
        {
          q: 'Quanto custa o envio?',
          a: 'O envio é totalmente gratuito para todo o território de Portugal em todos os packs.',
        },
        {
          q: 'Quanto tempo demora a entrega?',
          a: 'O prazo estimado de entrega será confirmado durante o processamento da encomenda pela nossa equipa de apoio ao cliente.',
        },
        {
          q: 'Posso devolver a minha encomenda?',
          a: 'Sim. Dispõe de um prazo legal de 14 dias a contar da receção da encomenda para exercer o direito de livre resolução, nos termos da lei de proteção do consumidor.',
        },
      ],
    },
    finalCta: {
      headline: 'Prepare-se para viajar com Travéa',
      subheadline: 'Escolha o seu pack e faça a sua encomenda em poucos passos.',
      cta: 'Fazer encomenda',
    },
    footer: {
      tagline: 'Organização prática e elegante para os seus produtos de cuidado pessoal em viagem.',
      linksTitle: 'Links rápidos',
      legalTitle: 'Informações legais',
      contactTitle: 'Apoio ao cliente',
      shipping: 'Política de envio',
      returns: 'Política de devoluções',
      privacy: 'Política de privacidade',
      terms: 'Termos e condições',
      contact: 'Contacto',
      rightsReserved: 'Travéa — Travel smarter. Feel beautiful. Todos os direitos reservados.',
      changeCountry: 'Alterar país',
      supportEmail: 'admin@toumitrading.org',
    },
    stickyCta: {
      cta: 'Comprar agora',
    },
    checkout: {
      title: 'Concluir encomenda à cobrança',
      subtitle: 'Paga apenas quando receber a encomenda. Envio grátis em Portugal.',
      orderSummary: 'Resumo da sua encomenda',
      freeShipping: 'Grátis',
      total: 'Total a pagar na entrega:',
      shippingDetails: 'Dados de entrega',
      fullName: 'Nome completo',
      fullNamePlaceholder: 'Ex: Sofia Mendes Ferreira',
      phone: 'Número de telefone',
      phonePlaceholder: '912 345 678',
      phoneHelp: 'O estafeta entrará em contacto antes da entrega para confirmar o horário.',
      address: 'Morada completa (rua, número, andar)',
      addressPlaceholder: 'Ex: Avenida da Liberdade 120, 2º Dto',
      city: 'Cidade ou localidade',
      cityPlaceholder: 'Ex: Lisboa',
      postalCode: 'Código postal',
      postalCodePlaceholder: '1000-001',
      notes: 'Instruções adicionais de entrega (opcional)',
      notesPlaceholder: 'Ex: Entregar na portaria ou ligar para o intercomunicador',
      paymentMethodTitle: 'Método de pagamento',
      paymentMethodBadge: 'Pagamento à cobrança',
      paymentMethodDesc: 'Pagará o valor total em numerário diretamente ao estafeta no momento da entrega.',
      submitOrder: 'Confirmar encomenda à cobrança',
      submitting: 'A processar a encomenda...',
      secureNotice: 'Os seus dados são utilizados exclusivamente para o envio e entrega da sua encomenda.',
      errors: {
        required: 'Este campo é de preenchimento obrigatório.',
        invalidPhone: 'Por favor, introduza um número de telefone válido de Portugal (9 dígitos).',
        invalidPostal: 'Por favor, introduza um código postal válido (ex: 1000-001).',
        genericError: 'Ocorreu um erro ao processar a encomenda. Por favor, tente novamente.',
      },
    },
    confirmation: {
      title: 'Obrigado pela sua encomenda!',
      message: 'Recebemos a sua encomenda. A nossa equipa entrará em contacto consigo para confirmar os detalhes da entrega.',
      orderReference: 'Referência da encomenda',
      deliveryNotice: 'Importante: Tenha preparado o valor em numerário para pagar ao estafeta no ato da entrega.',
      orderSummary: 'Detalhes da encomenda',
      quantity: 'Quantidade',
      bottleColors: 'Cores selecionadas',
      paymentMethod: 'Método de pagamento',
      total: 'Total a pagar na entrega',
      backToHome: 'Voltar à loja',
      contactSupport: 'Tem alguma dúvida sobre a entrega?',
    },
    policies: {
      shipping: {
        title: 'Política de Envio — Portugal',
        intro: 'Na Travéa esforçamo-nos por proporcionar um serviço de entrega cómodo, fiável e transparente.',
        points: [
          {
            title: 'Envio gratuito',
            content: 'O envio é totalmente gratuito em Portugal em todas as encomendas realizadas na nossa loja online. Não cobramos quaisquer taxas de expedição.',
          },
          {
            title: 'Prazo estimado de entrega',
            content: 'O envio é gratuito em Portugal. O prazo estimado de entrega será confirmado durante o processamento da encomenda pela nossa equipa de apoio ao cliente.',
          },
          {
            title: 'Modalidade de pagamento à cobrança',
            content: 'Todas as encomendas são enviadas com pagamento à cobrança. O cliente liquida o valor total em numerário diretamente ao estafeta no momento da receção.',
          },
          {
            title: 'Contacto para informações de expedição',
            content: 'Para qualquer esclarecimento relativo à entrega da sua encomenda, contacte-nos através do endereço admin@toumitrading.org.',
          },
        ],
      },
      returns: {
        title: 'Política de Devoluções e Direito de Livre Resolução',
        intro: 'Em conformidade com a legislação portuguesa e comunitária aplicável (Decreto-Lei n.º 24/2014, de 14 de fevereiro).',
        points: [
          {
            title: 'Direito de livre resolução (14 dias)',
            content: 'O cliente tem o direito de resolver o contrato sem incorrer em quaisquer custos e sem necessidade de indicar o motivo, no prazo de 14 dias a contar do dia em que recebe o produto.',
          },
          {
            title: 'Exceções por motivos de higiene e saúde',
            content: 'Por razões de proteção da saúde ou de higiene, não são aceites devoluções de dispensadores de viagem cujos selos tenham sido violados ou que tenham sido enchidos e utilizados com produtos cosméticos. O artigo deve encontrar-se novo, selado e na embalagem original.',
          },
          {
            title: 'Como solicitar a devolução',
            content: 'Para exercer o seu direito de devolução, envie uma mensagem para admin@toumitrading.org indicando a referência da sua encomenda para receber as instruções de devolução.',
          },
          {
            title: 'Reembolso',
            content: 'Após a receção e validação do estado do artigo nas nossas instalações, o reembolso será processado por transferência bancária no prazo máximo de 14 dias.',
          },
          {
            title: 'Artigos danificados ou com defeito',
            content: 'Caso a encomenda apresente qualquer anomalia de fabrico ou danos de transporte, informe-nos no prazo de 48 horas após a entrega para procedermos à substituição sem qualquer custo adicional.',
          },
        ],
      },
      privacy: {
        title: 'Política de Privacidade e Tratamento de Dados',
        intro: 'Nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD - Regulamento UE 2016/679).',
        points: [
          {
            title: 'Responsável pelo tratamento',
            content: 'Marca Travéa e entidade Toumi Trading. Para quaisquer questões relativas à proteção de dados pessoais, pode contactar-nos em admin@toumitrading.org.',
          },
          {
            title: 'Dados recolhidos e finalidade',
            content: 'Apenas recolhemos os dados estritamente necessários para a preparação, expedição e entrega física das encomendas à cobrança: nome completo, telefone, morada e código postal.',
          },
          {
            title: 'Licitude do tratamento',
            content: 'O tratamento dos dados baseia-se na execução do contrato de compra e venda a pedido do titular dos dados.',
          },
          {
            title: 'Transmissão de dados a terceiros',
            content: 'Os dados de entrega são transmitidos exclusivamente aos parceiros de transporte e distribuição responsáveis pelo transporte e pela cobrança do valor.',
          },
          {
            title: 'Direitos do titular',
            content: 'Pode solicitar a qualquer momento o acesso, retificação ou eliminação dos seus dados enviando um pedido para admin@toumitrading.org.',
          },
        ],
      },
      terms: {
        title: 'Termos e Condições Gerais de Venda',
        intro: 'Condições gerais que regem a compra de produtos na loja Travéa.',
        points: [
          {
            title: 'Âmbito',
            content: 'As presentes condições aplicam-se às vendas efetuadas a consumidores finais residentes em território português.',
          },
          {
            title: 'Preços e promoções',
            content: 'Todos os preços apresentados estão em euros (€) com IVA incluído à taxa legal em vigor. O envio é gratuito.',
          },
          {
            title: 'Processo de encomenda e pagamento',
            content: 'A encomenda é submetida através do formulário do website. O pagamento é efetuado integralmente no momento da entrega em numerário ao estafeta.',
          },
          {
            title: 'Compromisso de receção',
            content: 'Ao submeter a encomenda, o comprador compromete-se a receber o envio e liquidar o montante devido na morada indicada.',
          },
          {
            title: 'Resolução de litígios',
            content: 'Em caso de litígio de consumo, o cliente pode recorrer às entidades oficiais de resolução alternativa de litígios ou contactar admin@toumitrading.org.',
          },
        ],
      },
      contact: {
        title: 'Apoio ao Cliente Travéa',
        intro: 'A nossa equipa está disponível para o ajudar com qualquer questão sobre a sua encomenda ou o produto.',
        emailLabel: 'Email de apoio ao cliente',
        hoursLabel: 'Horário de atendimento',
        hoursValue: 'Segunda a sexta-feira, das 09:00 às 18:00',
        formNotice: 'Respondemos a todas as mensagens com a maior brevidade possível, habitualmente em 24 horas úteis.',
      },
    },
  },
};
