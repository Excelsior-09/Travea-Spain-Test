import os
import shutil

base = r"C:\Users\Excelsior\Desktop\Bottle-Project\travea-store\src\app"

# Helper templates
def home_page(m):
    title = "Travéa | Botella Dispensadora de Viaje 4 en 1 — España" if m == 'es' else "Travéa | Garrafa Dispensadora de Viagem 4 em 1 — Portugal"
    desc = "Organiza tus productos de cuidado personal y viaja con total comodidad." if m == 'es' else "Organize os seus produtos de cuidado pessoal e viaje com mais praticidade."
    return f"""import type {{ Metadata }} from 'next';
import StoreLandingPage from '@/components/StoreLandingPage';

export const metadata: Metadata = {{
  title: '{title}',
  description: '{desc}',
}};

export default function Page() {{
  return <StoreLandingPage market="{m}" />;
}}
"""

def checkout_page(m):
    title = "Finalizar Pedido Contra Reembolso — Travéa España" if m == 'es' else "Concluir Encomenda à Cobrança — Travéa Portugal"
    return f"""import {{ Suspense }} from 'react';
import type {{ Metadata }} from 'next';
import CheckoutPage from '@/components/CheckoutPage';

export const metadata: Metadata = {{
  title: '{title}',
}};

export default function Page() {{
  return (
    <Suspense fallback={{<div className="min-h-screen bg-ivory" />}}>
      <CheckoutPage market="{m}" />
    </Suspense>
  );
}}
"""

def confirmation_page(m):
    title = "¡Pedido Confirmado! — Travéa España" if m == 'es' else "Encomenda Confirmada! — Travéa Portugal"
    return f"""import {{ Suspense }} from 'react';
import type {{ Metadata }} from 'next';
import OrderConfirmationPage from '@/components/OrderConfirmationPage';

export const metadata: Metadata = {{
  title: '{title}',
  robots: {{ index: false, follow: false }},
}};

export default function Page() {{
  return (
    <Suspense fallback={{<div className="min-h-screen bg-ivory" />}}>
      <OrderConfirmationPage market="{m}" />
    </Suspense>
  );
}}
"""

def policy_page(m, policy_type):
    titles = {
        'shipping': ('Política de Envío — Travéa España', 'Política de Envio — Travéa Portugal'),
        'returns': ('Política de Devoluciones y Desistimiento — Travéa España', 'Política de Devoluções e Livre Resolução — Travéa Portugal'),
        'privacy': ('Política de Privacidad — Travéa España', 'Política de Privacidade — Travéa Portugal'),
        'terms': ('Términos y Condiciones Generales — Travéa España', 'Termos e Condições Gerais de Venda — Travéa Portugal'),
    }
    title = titles[policy_type][0] if m == 'es' else titles[policy_type][1]
    return f"""import type {{ Metadata }} from 'next';
import PolicyPage from '@/components/PolicyPage';
import {{ TRANSLATIONS }} from '@/lib/translations';

export const metadata: Metadata = {{
  title: '{title}',
}};

export default function Page() {{
  const policy = TRANSLATIONS['{m}'].policies.{policy_type};
  return <PolicyPage market="{m}" title={{policy.title}} intro={{policy.intro}} points={{policy.points}} />;
}}
"""

def contact_page(m):
    title = "Atención al Cliente y Contacto — Travéa España" if m == 'es' else "Apoio ao Cliente e Contacto — Travéa Portugal"
    return f"""import type {{ Metadata }} from 'next';
import ContactPage from '@/components/ContactPage';

export const metadata: Metadata = {{
  title: '{title}',
}};

export default function Page() {{
  return <ContactPage market="{m}" />;
}}
"""

for m in ['es', 'pt']:
    # Home
    m_dir = os.path.join(base, m)
    os.makedirs(m_dir, exist_ok=True)
    with open(os.path.join(m_dir, "page.tsx"), "w", encoding="utf-8") as f:
        f.write(home_page(m))

    # Checkout
    co_dir = os.path.join(m_dir, "checkout")
    os.makedirs(co_dir, exist_ok=True)
    with open(os.path.join(co_dir, "page.tsx"), "w", encoding="utf-8") as f:
        f.write(checkout_page(m))

    # Order confirmation
    conf_dir = os.path.join(m_dir, "order-confirmation")
    os.makedirs(conf_dir, exist_ok=True)
    with open(os.path.join(conf_dir, "page.tsx"), "w", encoding="utf-8") as f:
        f.write(confirmation_page(m))

    # Shipping, Returns, Privacy, Terms
    for p in ['shipping', 'returns', 'privacy', 'terms']:
        p_dir = os.path.join(m_dir, p)
        os.makedirs(p_dir, exist_ok=True)
        with open(os.path.join(p_dir, "page.tsx"), "w", encoding="utf-8") as f:
            f.write(policy_page(m, p))

    # Contact
    contact_dir = os.path.join(m_dir, "contact")
    os.makedirs(contact_dir, exist_ok=True)
    with open(os.path.join(contact_dir, "page.tsx"), "w", encoding="utf-8") as f:
        f.write(contact_page(m))

print("Created all explicit routes for /es and /pt")

# Remove [locale] directory
locale_dir = os.path.join(base, "[locale]")
if os.path.exists(locale_dir):
    shutil.rmtree(locale_dir)
    print("Removed [locale] directory")
