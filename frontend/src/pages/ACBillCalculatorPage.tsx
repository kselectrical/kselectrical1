import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Droplets,
  HelpCircle,
  MessageCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { servicesData } from '../data';
import type { TechnicalService } from '../types';

interface ACBillCalculatorPageProps {
  services?: TechnicalService[];
  onAddToCart?: (service: TechnicalService, brand?: string) => void;
}

type TonnageOption = '1.0' | '1.5' | '2.0';
type AcTypeOption = '5star' | '3star' | 'non-inverter';
type CoilCondition = 'clean' | 'dirty';

// Average running kW load accounting for realistic compressor cycling / inverter modulation
const AVG_KW_MATRIX: Record<TonnageOption, Record<AcTypeOption, number>> = {
  '1.0': {
    '5star': 0.58,
    '3star': 0.72,
    'non-inverter': 0.95,
  },
  '1.5': {
    '5star': 0.86,
    '3star': 1.08,
    'non-inverter': 1.42,
  },
  '2.0': {
    '5star': 1.18,
    '3star': 1.46,
    'non-inverter': 1.92,
  },
};

const AC_TYPE_LABELS: Record<AcTypeOption, { short: string; detail: string }> = {
  '5star': { short: '5-Star Inverter', detail: 'Lowest power draw' },
  '3star': { short: '3-Star Inverter', detail: 'Balanced efficiency' },
  'non-inverter': { short: 'Non-Inverter / Window', detail: 'Fixed-speed compressor' },
};

const DIRTY_COIL_PENALTY = 0.18; // +18% higher electricity usage
const JET_WASH_COST = 499;
const SEASON_MONTHS = 5;

const SAVING_TIPS = [
  {
    title: 'Set temperature to 24°C',
    desc: 'Every 1°C raised between 18°C and 24°C cuts AC electricity usage by roughly 4–6%.',
  },
  {
    title: 'Clean mesh filters every 2–3 weeks',
    desc: 'In dusty Greater Noida West towers, rinsed filters keep airflow smooth and reduce compressor load.',
  },
  {
    title: 'Book deep jet wash twice a year',
    desc: 'Waterproof jacket jet cleaning clears indoor blower dirt and choked outdoor condenser fins before peak summer.',
  },
  {
    title: 'Keep curtains drawn during peak afternoon',
    desc: 'Blocking direct sunlight lowers room heat gain so your inverter AC throttles down faster.',
  },
];

const CALCULATOR_FAQS = [
  {
    q: 'How accurate is this AC electricity bill calculator?',
    a: 'It uses realistic average running loads (kW) that account for compressor cycling and inverter modulation across 1.0, 1.5, and 2.0 Ton models. Actual monthly bills vary slightly depending on room insulation, sun exposure, ambient summer heat, set temperature, and your utility slab rate.',
  },
  {
    q: 'Why do dusty AC coils increase electricity bills by around 18%?',
    a: 'When dust and grease coat the indoor evaporator fins, blower drum, or outdoor condenser coil, heat transfer drops sharply. The compressor stays on longer at high amps to reach the same room temperature, consuming 15–20% extra units.',
  },
  {
    q: 'What is the typical electricity rate per unit in Greater Noida West & Noida Extension?',
    a: 'Most residential NPCL and high-rise society prepaid meters in Gaur City, Noida Extension, and Greater Noida West fall between ₹7.5 and ₹10.5 per unit (kWh), so ₹8.5/unit is used as a balanced default.',
  },
  {
    q: 'How fast does a ₹499 Split AC Jet Wash recover its cost?',
    a: 'If your AC runs 8 hours daily on dusty coils, extra wasted electricity typically adds ₹350–₹550 per month. Restoring clean airflow helps our ₹499 jet wash pay for itself in roughly 1 to 1.5 months of summer use.',
  },
];

export const ACBillCalculatorPage: React.FC<ACBillCalculatorPageProps> = ({
  services = servicesData,
  onAddToCart,
}) => {
  const navigate = useNavigate();

  const [tonnage, setTonnage] = useState<TonnageOption>('1.5');
  const [acType, setAcType] = useState<AcTypeOption>('3star');
  const [dailyHours, setDailyHours] = useState<number>(8);
  const [unitRate, setUnitRate] = useState<number>(8.5);
  const [coilCondition, setCoilCondition] = useState<CoilCondition>('dirty');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const metrics = useMemo(() => {
    const baseKw = AVG_KW_MATRIX[tonnage][acType];
    const cleanDailyUnits = baseKw * dailyHours;
    const cleanMonthlyUnits = cleanDailyUnits * 30;
    const cleanMonthlyBill = cleanMonthlyUnits * unitRate;

    const dirtyDailyUnits = cleanDailyUnits * (1 + DIRTY_COIL_PENALTY);
    const dirtyMonthlyUnits = dirtyDailyUnits * 30;
    const dirtyMonthlyBill = dirtyMonthlyUnits * unitRate;

    const extraMonthlyUnits = dirtyMonthlyUnits - cleanMonthlyUnits;
    const extraMonthlyCost = dirtyMonthlyBill - cleanMonthlyBill;
    const extraSeasonCost = extraMonthlyCost * SEASON_MONTHS;

    const activeDailyUnits = coilCondition === 'dirty' ? dirtyDailyUnits : cleanDailyUnits;
    const activeMonthlyUnits = coilCondition === 'dirty' ? dirtyMonthlyUnits : cleanMonthlyUnits;
    const activeMonthlyBill = coilCondition === 'dirty' ? dirtyMonthlyBill : cleanMonthlyBill;

    const paybackMonths = extraMonthlyCost > 0 ? JET_WASH_COST / extraMonthlyCost : 0;

    return {
      activeDailyUnits,
      activeMonthlyUnits,
      activeMonthlyBill,
      cleanMonthlyBill,
      dirtyMonthlyBill,
      extraMonthlyUnits,
      extraMonthlyCost,
      extraSeasonCost,
      paybackMonths,
    };
  }, [tonnage, acType, dailyHours, unitRate, coilCondition]);

  const paybackLabel =
    metrics.paybackMonths <= 1.25
      ? '~1 month'
      : `~${metrics.paybackMonths.toFixed(1)} months`;

  const handleBookJetWash = () => {
    const jetWashService =
      services.find((s) => s.id === 'ac-wet-clean') ||
      servicesData.find((s) => s.id === 'ac-wet-clean');

    if (onAddToCart && jetWashService) {
      onAddToCart(jetWashService);
      navigate('/checkout');
    } else {
      navigate('/services/ac-service');
    }
  };

  const whatsappShareUrl = useMemo(() => {
    const coilLabel =
      coilCondition === 'dirty' ? 'Not Cleaned (6+ months / Dusty)' : 'Cleaned (< 3 months)';
    const msg = [
      `My AC Electricity Bill Estimate (KS Electrical):`,
      `• AC: ${tonnage} Ton ${AC_TYPE_LABELS[acType].short}`,
      `• Usage: ${dailyHours} hrs/day @ ₹${unitRate.toFixed(1)}/unit`,
      `• Coil Status: ${coilLabel}`,
      `• Daily Units: ${metrics.activeDailyUnits.toFixed(1)} kWh`,
      `• Estimated Monthly Bill: ₹${Math.round(metrics.activeMonthlyBill).toLocaleString('en-IN')}`,
      `• Dirty Coil Extra Cost: ₹${Math.round(metrics.extraMonthlyCost).toLocaleString('en-IN')}/mo (₹${Math.round(metrics.extraSeasonCost).toLocaleString('en-IN')} / 5-month season)`,
      ``,
      `Calculate yours: https://www.kselectrical.in/ac-bill-calculator`,
    ].join('\n');
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  }, [tonnage, acType, dailyHours, unitRate, coilCondition, metrics]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CALCULATOR_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <>
      <Helmet>
        <title>AC Electricity Bill &amp; Savings Calculator | KS Electrical &amp; AC Services</title>
        <meta
          name="description"
          content="Calculate your monthly Split or Window AC electricity bill in Greater Noida West & NCR. See how much dusty coils add (+18%) and check payback on a ₹499 AC jet wash."
        />
        <link rel="canonical" href="https://www.kselectrical.in/ac-bill-calculator" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Breadcrumbs items={[{ label: 'AC Service', path: '/services/ac-service' }, { label: 'AC Bill Calculator' }]} />

      {/* Header */}
      <section className="bg-slate-950 text-white py-10 sm:py-14 px-4 sm:px-6 text-left font-sans border-b border-slate-800">
        <div className="max-w-5xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[10px] font-black uppercase tracking-wider">
            <Zap size={12} />
            <span>Free Interactive Tool</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            AC Electricity Bill &amp; Savings Calculator
          </h1>
          <p className="text-xs sm:text-base text-slate-300 font-medium max-w-2xl leading-relaxed">
            Estimate daily units and monthly AC bills for 1.0, 1.5, and 2.0 Ton ACs in Gaur City,
            Noida Extension &amp; Greater Noida West—no typing needed.
          </p>
        </div>
      </section>

      {/* Main Calculator Grid */}
      <section className="bg-slate-50 py-10 sm:py-12 px-4 sm:px-6 border-b border-slate-200 font-sans text-left">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Inputs Panel */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-6">
            {/* 1. AC Tonnage */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs sm:text-sm font-black text-slate-900">
                  1. AC Tonnage
                </label>
                <span className="text-[11px] font-bold text-slate-500">Selected: {tonnage} Ton</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {(['1.0', '1.5', '2.0'] as TonnageOption[]).map((val) => {
                  const active = tonnage === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setTonnage(val)}
                      aria-pressed={active}
                      className={`py-3 px-2 rounded-xl border text-xs sm:text-sm font-black transition-all cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-300'
                      }`}
                    >
                      {val} Ton
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. AC Type */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs sm:text-sm font-black text-slate-900">
                  2. AC Type &amp; Star Rating
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(['5star', '3star', 'non-inverter'] as AcTypeOption[]).map((key) => {
                  const active = acType === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setAcType(key)}
                      aria-pressed={active}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-blue-50 hover:border-blue-300'
                      }`}
                    >
                      <span className="block text-xs font-black leading-snug">
                        {AC_TYPE_LABELS[key].short}
                      </span>
                      <span
                        className={`block text-[10px] font-semibold mt-0.5 ${
                          active ? 'text-blue-100' : 'text-slate-500'
                        }`}
                      >
                        {AC_TYPE_LABELS[key].detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Daily Usage Slider */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label htmlFor="daily-hours-slider" className="text-xs sm:text-sm font-black text-slate-900">
                  3. Daily Usage
                </label>
                <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-black">
                  {dailyHours} {dailyHours === 1 ? 'hr' : 'hrs'} / day
                </span>
              </div>
              <input
                id="daily-hours-slider"
                type="range"
                min={1}
                max={16}
                step={1}
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>1 hr</span>
                <span>8 hrs</span>
                <span>16 hrs</span>
              </div>
            </div>

            {/* 4. Electricity Rate Slider */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="unit-rate-slider" className="text-xs sm:text-sm font-black text-slate-900">
                  4. Electricity Rate (₹/unit)
                </label>
                <span className="px-2.5 py-1 rounded-lg bg-amber-100 border border-amber-200 text-amber-900 text-xs font-black whitespace-nowrap">
                  ₹{unitRate.toFixed(1)} / unit
                </span>
              </div>
              <input
                id="unit-rate-slider"
                type="range"
                min={5}
                max={15}
                step={0.5}
                value={unitRate}
                onChange={(e) => setUnitRate(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>₹5</span>
                <span>₹8.5 (NPCL / Society avg)</span>
                <span>₹15</span>
              </div>
            </div>

            {/* 5. Coil Condition Toggle */}
            <div className="space-y-2.5">
              <label className="text-xs sm:text-sm font-black text-slate-900 block">
                5. AC Coil &amp; Filter Condition
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setCoilCondition('clean')}
                  aria-pressed={coilCondition === 'clean'}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    coilCondition === 'clean'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
                  }`}
                >
                  <span className="block text-xs font-black">Cleaned (&lt; 3 months)</span>
                  <span
                    className={`block text-[10px] font-semibold mt-0.5 ${
                      coilCondition === 'clean' ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    Normal rated efficiency
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setCoilCondition('dirty')}
                  aria-pressed={coilCondition === 'dirty'}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    coilCondition === 'dirty'
                      ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-rose-50 hover:border-rose-300'
                  }`}
                >
                  <span className="block text-xs font-black">Not Cleaned (6+ months / Dusty)</span>
                  <span
                    className={`block text-[10px] font-semibold mt-0.5 ${
                      coilCondition === 'dirty' ? 'text-rose-100' : 'text-rose-600'
                    }`}
                  >
                    +18% higher electricity usage
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Live Results Panel */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-md space-y-5 border border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-300">
                  Live Bill Estimate
                </span>
                <span
                  className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                    coilCondition === 'dirty'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                  }`}
                >
                  {coilCondition === 'dirty' ? '+18% Dusty Coil Load' : 'Clean Coil'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-3.5">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Daily Units (kWh)
                  </span>
                  <span className="block text-2xl font-black text-sky-300 mt-1">
                    {metrics.activeDailyUnits.toFixed(1)}
                  </span>
                  <span className="block text-[10px] font-semibold text-slate-400 mt-0.5">
                    {Math.round(metrics.activeMonthlyUnits)} kWh / month
                  </span>
                </div>
                <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-3.5">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Monthly Bill
                  </span>
                  <span className="block text-2xl font-black text-white mt-1">
                    ₹{Math.round(metrics.activeMonthlyBill).toLocaleString('en-IN')}
                  </span>
                  <span className="block text-[10px] font-semibold text-slate-400 mt-0.5">
                    30 days estimate
                  </span>
                </div>
              </div>

              {/* Extra Cost from Dirty Coils */}
              <div className="bg-rose-950/60 border border-rose-500/30 rounded-2xl p-4 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-rose-300 block">
                  Extra Cost from Dirty Coils (+18%)
                </span>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <span className="block text-xl font-black text-rose-200">
                      ₹{Math.round(metrics.extraMonthlyCost).toLocaleString('en-IN')}
                      <span className="text-xs font-bold text-rose-300"> / month</span>
                    </span>
                    <span className="block text-[11px] font-semibold text-rose-200/80">
                      +{metrics.extraMonthlyUnits.toFixed(0)} extra units wasted each month
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block text-[10px] font-bold text-rose-300 uppercase">
                      5-Month Season
                    </span>
                    <span className="block text-lg font-black text-amber-300">
                      ₹{Math.round(metrics.extraSeasonCost).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Smart Payback Box */}
              <div className="bg-emerald-950/70 border border-emerald-500/40 rounded-2xl p-4 flex items-start gap-3">
                <Sparkles size={18} className="text-emerald-300 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-semibold text-emerald-100 leading-relaxed">
                  <strong>Smart Payback:</strong> KS Electrical Split AC Jet Wash costs{' '}
                  <strong>₹499</strong> — recovers its cost in <strong>{paybackLabel}</strong>{' '}
                  through lower bills!
                </p>
              </div>

              {/* 2 Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleBookJetWash}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white px-4 py-3.5 text-xs font-black uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
                >
                  <Droplets size={14} />
                  <span>Book ₹499 Jet Wash</span>
                </button>
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3.5 text-xs font-black uppercase tracking-wider shadow-sm transition-colors"
                >
                  <MessageCircle size={14} />
                  <span>Share on WhatsApp</span>
                </a>
              </div>

              <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                * Estimates assume typical NCR summer cycling and room load. Actual bills vary by
                set temperature (24°C recommended), insulation, and utility slab tariff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Saving Tips + FAQs */}
      <section className="bg-white py-12 sm:py-14 px-4 sm:px-6 text-left font-sans">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Tips */}
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Practical AC Bill Saving Tips
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Simple habits to cut peak summer bills across Greater Noida West apartments.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SAVING_TIPS.map((tip) => (
                <div
                  key={tip.title}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3"
                >
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900">{tip.title}</h3>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="space-y-4 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {CALCULATOR_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-slate-50/60 border border-slate-200 rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <span className="flex items-center gap-3 text-xs sm:text-sm font-extrabold text-slate-900">
                        <HelpCircle size={16} className="text-brand-orange shrink-0" />
                        <span>{faq.q}</span>
                      </span>
                      {isOpen ? (
                        <ChevronUp size={16} className="text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown size={16} className="text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed border-t border-slate-200/70 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick link back to full AC Rate Card */}
          <div className="pt-2">
            <Link
              to="/services/ac-service"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-brand-blue hover:underline"
            >
              <span>View Full AC Service &amp; Spare Parts Rate Card</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ACBillCalculatorPage;
