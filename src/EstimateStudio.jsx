import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Code2, Globe, Layers3, Minus, Plus, Smartphone, Sparkles, RotateCcw } from 'lucide-react';
import './estimate-studio.css';
import { whatsappLink } from './contactLinks';

const types = [
  { id: 'website', name: 'Website', hint: 'Marketing and business sites', icon: Globe },
  { id: 'webApp', name: 'Web application', hint: 'Dashboards and SaaS tools', icon: Code2 },
  { id: 'mobileApp', name: 'Mobile app', hint: 'iOS and Android experiences', icon: Smartphone },
  { id: 'designOnly', name: 'Creative design', hint: 'Campaigns and digital assets', icon: Sparkles },
];
const initial = { type: 'website', count: 5, design: true, admin: false, features: [], creative: {}, revisions: '1-5' };
const steps = ['Project type', 'Features', 'Creative & revisions'];

export default function EstimateStudio({ rates, featureOptions, deliverableOptions, revisionRates, formatINR }) {
  const [scope, setScope] = useState(initial);
  const [step, setStep] = useState(0);
  const update = (patch) => setScope((current) => ({ ...current, ...patch }));
  const activeType = types.find((type) => type.id === scope.type);
  const rows = useMemo(() => {
    const result = [];
    const add = (key, quantity, label) => {
      if (quantity > 0) result.push({ label: label || rates[key].label, min: rates[key].min * quantity, max: rates[key].max * quantity });
    };
    if (scope.type !== 'designOnly') {
      const unit = scope.type === 'website' ? 'pages' : 'screens';
      add({ website: 'websitePage', webApp: 'webAppScreen', mobileApp: 'mobileAppScreen' }[scope.type], scope.count, `${activeType.name} development · ${scope.count} ${unit}`);
      if (scope.design) add('uiDesignScreen', scope.count, `UI/UX design · ${scope.count} ${unit}`);
      if (scope.admin) add('adminPanel', 1);
      scope.features.forEach((key) => add(key, 1));
    }
    deliverableOptions.forEach((key) => add(key, scope.creative[key] || 0, `${rates[key].label} · ${scope.creative[key] || 0}`));
    return result;
  }, [scope, rates, deliverableOptions, activeType]);
  const base = rows.reduce((total, row) => ({ min: total.min + row.min, max: total.max + row.max }), { min: 0, max: 0 });
  const surcharge = revisionRates[scope.revisions];
  const total = { min: Math.round(base.min * (1 + surcharge / 100)), max: Math.round(base.max * (1 + surcharge / 100)) };
  const toggleFeature = (key) => update({ features: scope.features.includes(key) ? scope.features.filter((item) => item !== key) : [...scope.features, key] });
  const changeCreative = (key, value) => update({ creative: { ...scope.creative, [key]: Math.min(100, Math.max(0, Math.trunc(Number(value) || 0))) } });
  const reset = () => { setScope(initial); setStep(0); };
  const estimateMessage = [
    'Hello CodeByPii! I’d like to discuss this project estimate.', '', `Project type: ${activeType.name}`,
    ...(scope.type !== 'designOnly' ? [`Number of ${scope.type === 'website' ? 'pages' : 'screens'}: ${scope.count}`, `UI/UX design: ${scope.design ? 'Yes' : 'No'}`, `Admin dashboard: ${scope.admin ? 'Yes' : 'No'}`, `Features: ${scope.features.map((key) => rates[key].label).join(', ') || 'None'}`] : []),
    'Creative deliverables:',
    ...deliverableOptions.filter((key) => scope.creative[key] > 0).map((key) => `• ${rates[key].label}: ${scope.creative[key]}`),
    ...(deliverableOptions.every((key) => !scope.creative[key]) ? ['None'] : []),
    `Revision rounds: ${scope.revisions}`, '', 'Price breakdown:',
    ...rows.map((row) => `• ${row.label}: ${formatINR(row.min)}–${formatINR(row.max)}`),
    ...(surcharge > 0 ? [`• Revision allowance (${surcharge}%): ${formatINR(total.min - base.min)}–${formatINR(total.max - base.max)}`] : []),
    `Indicative total: ${formatINR(total.min)}–${formatINR(total.max)}`,
  ].join('\n');
  const estimateLink = whatsappLink(estimateMessage);
  const next = () => setStep((current) => Math.min(2, current + 1));

  return <section className="estimate-section section-wrap story-chapter estimate-studio" id="estimate">
    <div className="section-kicker"><span>05</span><span>PROJECT ESTIMATE</span></div>
    <div className="estimate-studio-heading">
      <h2 className="section-title">Shape your <span>project.</span></h2>
      <p>Explore the pieces of your project and get a live price range before we talk.</p>
    </div>
    <div className="scope-workspace">
      <div className="scope-editor">
        <div className="scope-toolbar"><span><i/> SCOPE BUILDER</span><button type="button" onClick={reset}><RotateCcw size={14}/> Reset</button></div>
        <div className="scope-steps" aria-label="Estimate steps">
          {steps.map((name, index) => <button type="button" key={name} className={step === index ? 'active' : ''} aria-current={step === index ? 'step' : undefined} onClick={() => setStep(index)}><span>{String(index + 1).padStart(2, '0')}</span>{name}</button>)}
        </div>
        <div className="scope-content" key={step}>
          {step === 0 && <>
            <div className="scope-intro"><span>01 / 03</span><h3>What are we building?</h3><p>Choose the format that fits your idea.</p></div>
            <div className="scope-type-grid">{types.map(({ id, name, hint, icon: Icon }) => <label className={`scope-type ${scope.type === id ? 'chosen' : ''}`} key={id}>
              <input type="radio" name="estimateType" checked={scope.type === id} onChange={() => update({ type: id })}/>
              <Icon size={24} strokeWidth={1.6}/><strong>{name}</strong><small>{hint}</small><span className="scope-check">{scope.type === id && <Check size={13}/>}</span>
            </label>)}</div>
            {scope.type !== 'designOnly' && <div className="scope-settings">
              <div className="scope-count"><div><strong>Number of {scope.type === 'website' ? 'pages' : 'screens'}</strong><small>Adjust the size of your project</small></div><div className="scope-stepper"><button type="button" aria-label="Decrease count" disabled={scope.count <= 1} onClick={() => update({ count: scope.count - 1 })}><Minus size={16}/></button><output>{scope.count}</output><button type="button" aria-label="Increase count" disabled={scope.count >= 100} onClick={() => update({ count: scope.count + 1 })}><Plus size={16}/></button></div></div>
              <label className="scope-toggle"><input type="checkbox" checked={scope.design} onChange={(e) => update({ design: e.target.checked })}/><span><strong>Include UI/UX design</strong><small>Visual design for each page or screen</small></span></label>
            </div>}
          </>}
          {step === 1 && <>
            <div className="scope-intro"><span>02 / 03</span><h3>Choose the extras.</h3><p>Add the tools your project needs.</p></div>
            {scope.type === 'designOnly' ? <p className="scope-empty"><Layers3 size={20}/> Creative assets can be added in the next step.</p> : <div className="scope-feature-grid">
              <label className="scope-toggle"><input type="checkbox" checked={scope.admin} onChange={(e) => update({ admin: e.target.checked })}/><span><strong>Admin dashboard</strong><small>Manage content, users or orders</small></span></label>
              {featureOptions.map((key) => <label className="scope-toggle" key={key}><input type="checkbox" checked={scope.features.includes(key)} onChange={() => toggleFeature(key)}/><span><strong>{rates[key].label}</strong><small>{formatINR(rates[key].min)}–{formatINR(rates[key].max)}</small></span></label>)}
            </div>}
          </>}
          {step === 2 && <>
            <div className="scope-intro"><span>03 / 03</span><h3>Finish the details.</h3><p>Add creative assets and your expected revision rounds.</p></div>
            <div className="scope-creative-list">{deliverableOptions.map((key) => <div className="scope-count" key={key}><div><strong>{rates[key].label}</strong><small>{formatINR(rates[key].min)}–{formatINR(rates[key].max)} each</small></div><div className="scope-stepper"><button type="button" aria-label={`Remove ${rates[key].label}`} disabled={!scope.creative[key]} onClick={() => changeCreative(key, (scope.creative[key] || 0) - 1)}><Minus size={15}/></button><output>{scope.creative[key] || 0}</output><button type="button" aria-label={`Add ${rates[key].label}`} disabled={scope.creative[key] >= 100} onClick={() => changeCreative(key, (scope.creative[key] || 0) + 1)}><Plus size={15}/></button></div></div>)}</div>
            <label className="scope-revisions">Revision rounds<select value={scope.revisions} onChange={(e) => update({ revisions: e.target.value })}><option value="1-5">1–5 rounds</option><option value="6-10">6–10 rounds (+10%)</option><option value="11-15">11–15 rounds (+20%)</option><option value="16+">16+ rounds (+30%)</option></select></label>
          </>}
        </div>
        <div className="scope-navigation"><button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeft size={16}/> Back</button>{step < 2 ? <button className="scope-next" type="button" onClick={next}>Next step <ArrowRight size={16}/></button> : <button className="scope-next" type="button" onClick={() => setStep(0)}>Review scope <ArrowRight size={16}/></button>}</div>
      </div>
      <aside className="scope-receipt">
        <div className="receipt-top"><span><i/> LIVE ESTIMATE</span><span>CBP / 01</span></div>
        <div className="receipt-visual" aria-hidden="true"><div className="receipt-orbit orbit-one"/><div className="receipt-orbit orbit-two"/><div className="receipt-orbit orbit-three"/><activeType.icon size={33} strokeWidth={1.4}/><b className="orbit-dot"/></div>
        <div className="receipt-price" aria-live="polite"><span>Indicative project range</span>{rows.length ? <strong>{formatINR(total.min)} <i>–</i> {formatINR(total.max)}</strong> : <strong>Awaiting scope</strong>}<small>One-time estimate · INR</small></div>
        <div className="receipt-lines">{rows.length ? rows.map((row) => <div key={row.label}><span>{row.label}</span><b>{formatINR(row.min)}–{formatINR(row.max)}</b></div>) : <p>Add a creative deliverable to see your estimate.</p>}
          {surcharge > 0 && rows.length > 0 && <div><span>Revision allowance ({surcharge}%)</span><b>{formatINR(total.min - base.min)}–{formatINR(total.max - base.max)}</b></div>}
        </div>
        {rows.length > 0 ? <a className="receipt-action" href={estimateLink} target="_blank" rel="noopener noreferrer">Discuss this estimate <ArrowUpRight size={18}/></a> : <button className="receipt-action" disabled>Discuss this estimate <ArrowUpRight size={18}/></button>}
        <p className="receipt-note">Final pricing follows a conversation about your scope.</p>
      </aside>
    </div>
  </section>;
}
