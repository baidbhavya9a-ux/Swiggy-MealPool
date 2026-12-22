import React from 'react';
import { Info } from 'lucide-react';

const STEPS = [
  {
    num: 1,
    title: 'Choose your meal',
    desc: 'Pick any participating restaurant and build your own individual order for the active meal window.'
  },
  {
    num: 2,
    title: 'Your order joins campus demand',
    desc: 'Demand is grouped strictly by Campus + Restaurant + Meal Window. Payments remain completely separate.'
  },
  {
    num: 3,
    title: 'Batch confirmation triggers prep',
    desc: 'Once enough student orders accumulate (minimum threshold), the restaurant prepares the batch together.'
  },
  {
    num: 4,
    title: 'Swiggy coordinates fulfilment',
    desc: 'Orders are tagged individually and dispatched together only where routes and drop zones make operational sense.'
  }
];

export default function HowItWorks() {
  return (
    <section className="how-section" aria-labelledby="how-heading">
      <div className="how-header">
        <div>
          <h2 id="how-heading" className="section-heading">How MealPool works</h2>
          <p className="section-sub">
            Campus-specific demand aggregation and coordinated fulfilment — not shared carts or group bills.
          </p>
        </div>
        <span className="demand-sim-pill">Pilot concept · Demo flow</span>
      </div>

      <div className="how-grid">
        {STEPS.map((step) => (
          <div key={step.num} className="how-step">
            <span className="how-step-num">{step.num}</span>
            <h3 className="how-step-title">{step.title}</h3>
            <p className="how-step-desc">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="disclaimer-strip">
        <Info size={16} />
        <div>
          <strong>What if a batch doesn&apos;t hit its threshold?</strong> It remains in{' '}
          <em>Building demand</em>. Before preparation starts, you can cancel your demo order with no charge
          or switch to an already-confirmed restaurant. Delivery fees and applicable GST still apply to
          individual orders — MealPool improves predictability and kitchen/delivery efficiency rather than
          making delivery free.
        </div>
      </div>
    </section>
  );
}

