'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Market,
  MARKETS,
  BundleId,
  ColorId,
  BUNDLE_OFFERS,
  PRODUCT_COLORS,
  getBundleById,
  formatPrice,
} from '@/lib/config';
import { TRANSLATIONS } from '@/lib/translations';
import { validatePhone, validatePostalCode } from '@/lib/utils';
import Header from './Header';
import Footer from './Footer';

interface CheckoutPageProps {
  market: Market;
}

function normalizeColorsForQuantity(colorsParam: string | null, quantity: number): ColorId[] {
  const parsed = colorsParam
    ? colorsParam.split(',').filter((c): c is ColorId => c === 'white' || c === 'green')
    : [];

  const result: ColorId[] = [];
  for (let i = 0; i < quantity; i++) {
    if (parsed[i]) {
      result.push(parsed[i]);
    } else if (parsed.length === 1) {
      result.push(parsed[0]);
    } else {
      result.push(i % 2 === 0 ? 'green' : 'white');
    }
  }
  return result;
}

export default function CheckoutPage({ market }: CheckoutPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = TRANSLATIONS[market].checkout;
  const marketInfo = MARKETS[market];
  const isEs = market === 'es';

  // Resolve and validate bundle from URL query params; deliberate fallback to first offer (bundle-1)
  const rawBundleParam = searchParams.get('bundle');
  const rawColorsParam = searchParams.get('colors');
  const initialBundle = (rawBundleParam ? getBundleById(rawBundleParam) : null) || BUNDLE_OFFERS[0];

  const [selectedBundleId, setSelectedBundleId] = useState<BundleId>(initialBundle.id);
  const [selectedColors, setSelectedColors] = useState<ColorId[]>(() =>
    normalizeColorsForQuantity(rawColorsParam, initialBundle.quantity)
  );

  // Sync state when URL query params resolve after hydration or navigation
  useEffect(() => {
    const resolvedBundle = (rawBundleParam ? getBundleById(rawBundleParam) : null) || BUNDLE_OFFERS[0];
    const resolvedColors = normalizeColorsForQuantity(rawColorsParam, resolvedBundle.quantity);

    setSelectedBundleId(resolvedBundle.id);
    setSelectedColors(resolvedColors);
  }, [rawBundleParam, rawColorsParam]);

  const bundle = getBundleById(selectedBundleId) || BUNDLE_OFFERS[0];

  // Customer Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const submissionKeyRef = useRef<string>('');

  const syncCheckoutUrl = (nextBundleId: BundleId, nextColors: ColorId[]) => {
    router.replace(`/${market}/checkout?bundle=${nextBundleId}&colors=${nextColors.join(',')}`, {
      scroll: false,
    });
  };

  // Sync colors and URL when bundle changes inside checkout
  const handleBundleChange = (newBundleId: BundleId) => {
    submissionKeyRef.current = '';
    setSelectedBundleId(newBundleId);
    const newBundle = getBundleById(newBundleId) || BUNDLE_OFFERS[0];
    const nextColors: ColorId[] = [];
    for (let i = 0; i < newBundle.quantity; i++) {
      nextColors.push(selectedColors[i] || (i % 2 === 0 ? 'green' : 'white'));
    }
    setSelectedColors(nextColors);
    syncCheckoutUrl(newBundleId, nextColors);
  };

  const handleColorChange = (index: number, color: ColorId) => {
    submissionKeyRef.current = '';
    const next = [...selectedColors];
    next[index] = color;
    setSelectedColors(next);
    syncCheckoutUrl(selectedBundleId, next);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    submissionKeyRef.current = '';
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t.errors.required;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t.errors.required;
    } else if (!validatePhone(formData.phone, market)) {
      newErrors.phone = t.errors.invalidPhone;
    }

    if (!formData.address.trim()) {
      newErrors.address = t.errors.required;
    }

    if (!formData.city.trim()) {
      newErrors.city = t.errors.required;
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = t.errors.required;
    } else if (!validatePostalCode(formData.postalCode, market)) {
      newErrors.postalCode = t.errors.invalidPostal;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) {
      return;
    }
    setApiError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      if (!submissionKeyRef.current) {
        submissionKeyRef.current =
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `idemp_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      }
      const idempotencyKey = submissionKeyRef.current;

      const res = await fetch('/api/submit-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          market,
          bundleId: selectedBundleId,
          colors: selectedColors,
          customer: {
            fullName: formData.fullName,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            postalCode: formData.postalCode,
            notes: formData.notes,
          },
          idempotencyKey,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setApiError(data?.error || t.errors.genericError);
        setIsSubmitting(false);
        return;
      }

      const confirmationPayload = {
        orderRef: data.orderRef,
        market,
        bundleLabel: bundle.label[market],
        quantity: bundle.quantity,
        colors: selectedColors,
        total: formatPrice(bundle.price),
        customerName: formData.fullName,
        city: formData.city,
      };
      sessionStorage.setItem('travea_last_order', JSON.stringify(confirmationPayload));

      router.push(`/${market}/order-confirmation?ref=${encodeURIComponent(data.orderRef)}`);
    } catch (err: any) {
      console.error('Order submission error:', err);
      setApiError(t.errors.genericError);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans">
      <Header market={market} />

      <main className="flex-grow py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Return Link & Title */}
          <div className="mb-8 sm:mb-12 text-center sm:text-left">
            <Link
              href={`/${market}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-olive hover:underline mb-3"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>{isEs ? 'Volver a la tienda' : 'Voltar à loja'}</span>
            </Link>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-charcoal font-serif">
              {t.title}
            </h1>
            <p className="text-sm sm:text-base text-charcoal-muted mt-2">
              {t.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Customer Form Column (Left) */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-borderLight p-6 sm:p-9 shadow-card">
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                <div>
                  <h2 className="text-xl font-normal text-charcoal mb-4 font-serif flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-olive text-white text-xs font-bold flex items-center justify-center font-sans">
                      1
                    </span>
                    <span>{t.shippingDetails}</span>
                  </h2>

                  <div className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 font-mono">
                        {t.fullName} *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder={t.fullNamePlaceholder}
                        disabled={isSubmitting}
                        className={`w-full px-4 py-3.5 rounded-xl border bg-ivory/40 text-charcoal text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.fullName ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-borderLight focus:border-olive'
                        }`}
                      />
                      {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 font-mono">
                        {t.phone} *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-charcoal-muted text-sm font-semibold">
                          {marketInfo.flag} {marketInfo.defaultPhonePrefix}
                        </div>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder={t.phonePlaceholder}
                          disabled={isSubmitting}
                          className={`w-full pl-22 pr-4 py-3.5 rounded-xl border bg-ivory/40 text-charcoal text-sm transition-all focus:bg-white focus:outline-none ${
                            errors.phone ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-borderLight focus:border-olive'
                          }`}
                        />
                      </div>
                      <p className="text-xs text-charcoal-muted mt-1">{t.phoneHelp}</p>
                      {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                    </div>

                    {/* Address */}
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 font-mono">
                        {t.address} *
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder={t.addressPlaceholder}
                        disabled={isSubmitting}
                        className={`w-full px-4 py-3.5 rounded-xl border bg-ivory/40 text-charcoal text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.address ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-borderLight focus:border-olive'
                        }`}
                      />
                      {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                    </div>

                    {/* City & Postal Code */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 font-mono">
                          {t.city} *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder={t.cityPlaceholder}
                          disabled={isSubmitting}
                          className={`w-full px-4 py-3.5 rounded-xl border bg-ivory/40 text-charcoal text-sm transition-all focus:bg-white focus:outline-none ${
                            errors.city ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-borderLight focus:border-olive'
                          }`}
                        />
                        {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 font-mono">
                          {t.postalCode} *
                        </label>
                        <input
                          type="text"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          placeholder={t.postalCodePlaceholder}
                          disabled={isSubmitting}
                          className={`w-full px-4 py-3.5 rounded-xl border bg-ivory/40 text-charcoal text-sm transition-all focus:bg-white focus:outline-none ${
                            errors.postalCode ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-borderLight focus:border-olive'
                          }`}
                        />
                        {errors.postalCode && <p className="text-xs text-red-600 mt-1">{errors.postalCode}</p>}
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div>
                      <label className="block text-xs font-bold text-charcoal uppercase tracking-wider mb-1.5 font-mono">
                        {t.notes}
                      </label>
                      <textarea
                        name="notes"
                        rows={2}
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder={t.notesPlaceholder}
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 rounded-xl border border-borderLight bg-ivory/40 text-charcoal text-sm transition-all focus:bg-white focus:border-olive focus:outline-none resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method Notice — Fixed COD */}
                <div className="pt-5 border-t border-borderLight">
                  <h2 className="text-xl font-normal text-charcoal mb-3.5 font-serif flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-olive text-white text-xs font-bold flex items-center justify-center font-sans">
                      2
                    </span>
                    <span>{t.paymentMethodTitle}</span>
                  </h2>

                  <div className="p-5 rounded-2xl bg-sage/30 border-2 border-olive flex items-start gap-4 shadow-subtle">
                    <div className="w-5 h-5 rounded-full border-2 border-olive bg-olive text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-charcoal text-base">
                          {t.paymentMethodBadge}
                        </span>
                        <span className="text-xs bg-olive text-white px-2.5 py-0.5 rounded-full font-bold">
                          {isEs ? 'En efectivo al recibir' : 'Em numerário na entrega'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-charcoal-muted mt-1 leading-relaxed">
                        {t.paymentMethodDesc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* API Error Alert */}
                {apiError && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2.5">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{apiError}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-olive hover:bg-olive-hover text-white font-bold py-4.5 px-6 rounded-2xl shadow-elevated active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-base cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        <span>{t.submitting}</span>
                      </>
                    ) : (
                      <>
                        <span>{t.submitOrder}</span>
                        <span>·</span>
                        <span className="font-serif text-lg">{formatPrice(bundle.price)}</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-charcoal-muted mt-3.5 flex items-center justify-center gap-1.5">
                    <span>🔒 {t.secureNotice}</span>
                  </p>
                </div>
              </form>
            </div>

            {/* Order Summary Column (Right) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl border border-borderLight p-6 sm:p-8 shadow-card space-y-6">
                <h3 className="text-xl font-normal text-charcoal font-serif border-b border-borderLight pb-4">
                  {t.orderSummary}
                </h3>

                {/* Bundle Options Switcher in Checkout */}
                <div className="space-y-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal-muted font-mono">
                    {isEs ? 'Modificar oferta:' : 'Alterar oferta:'}
                  </span>
                  {BUNDLE_OFFERS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => handleBundleChange(b.id)}
                      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between cursor-pointer ${
                        b.id === selectedBundleId
                          ? 'border-olive bg-sage/20 ring-1 ring-olive/20'
                          : 'border-borderLight bg-ivory/50 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            b.id === selectedBundleId ? 'border-olive bg-olive text-white' : 'border-borderLight'
                          }`}
                        >
                          {b.id === selectedBundleId && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                        <span className="text-sm font-bold text-charcoal">
                          {b.label[market]}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-olive font-serif">
                        {formatPrice(b.price)}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Per-Bottle Color Selection in Checkout */}
                <div className="pt-4 border-t border-borderLight space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal-muted font-mono">
                    {isEs ? 'Color de cada botella:' : 'Cor de cada garrafa:'}
                  </span>
                  <div className="space-y-2">
                    {Array.from({ length: bundle.quantity }).map((_, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-ivory border border-borderLight">
                        <span className="font-bold text-charcoal">
                          {isEs ? 'Botella' : 'Garrafa'} {idx + 1}:
                        </span>
                        <div className="flex items-center gap-1.5">
                          {PRODUCT_COLORS.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => handleColorChange(idx, c.id)}
                              className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-all ${
                                selectedColors[idx] === c.id
                                  ? 'bg-olive text-white border-olive shadow-subtle'
                                  : 'bg-white text-charcoal border-borderLight hover:bg-sand/30'
                              }`}
                            >
                              {c.label[market]}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="pt-4 border-t border-borderLight space-y-2.5 text-sm">
                  <div className="flex justify-between text-charcoal-muted">
                    <span>{isEs ? 'Subtotal' : 'Subtotal'}</span>
                    <span>{formatPrice(bundle.price)}</span>
                  </div>
                  <div className="flex justify-between text-olive font-bold">
                    <span>{isEs ? 'Envío a domicilio' : 'Envio ao domicílio'}</span>
                    <span>{t.freeShipping}</span>
                  </div>
                  {bundle.savings[market] && (
                    <div className="flex justify-between text-xs text-olive bg-sage p-2.5 rounded-xl font-bold">
                      <span>{isEs ? 'Ahorro aplicado:' : 'Poupança aplicada:'}</span>
                      <span>{bundle.savings[market]}</span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-borderLight flex justify-between text-base font-bold text-charcoal">
                    <span>{t.total}</span>
                    <span className="text-2xl text-olive font-serif">{formatPrice(bundle.price)}</span>
                  </div>
                </div>

                {/* Product Thumbnail representation */}
                <div className="flex items-center gap-3.5 pt-2">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-borderLight bg-ivory flex-shrink-0">
                    <Image
                      src="/images/products/travea-main-product.jpg"
                      alt="Travéa 3-in-1"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-xs text-charcoal-muted leading-relaxed">
                    <p className="font-bold text-charcoal text-sm">Travéa Travel Dispenser Bottle</p>
                    <p>{bundle.quantity} {bundle.quantity === 1 ? (isEs ? 'unidad' : 'unidade') : (isEs ? 'unidades' : 'unidades')} · {isEs ? 'Envío gratis en España' : 'Envio grátis em Portugal'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer market={market} />
    </div>
  );
}
