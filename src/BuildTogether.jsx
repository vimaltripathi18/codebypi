import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { whatsappProjectLink } from './contactLinks';
import './build-together.css';

function BuildIllustration() {
  return <div className="build-art" aria-hidden="true">
    <div className="build-art-label"><span>CBP / BUILD SYSTEM</span><span>FIG. 06</span></div>
    <svg viewBox="0 0 420 330" role="presentation">
      <defs><pattern id="build-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#29272a" strokeOpacity=".12" strokeWidth="1"/></pattern></defs>
      <rect width="420" height="330" fill="url(#build-grid)" />
      <g fill="none" stroke="#252329" strokeOpacity=".35" strokeDasharray="4 5"><path d="M210 20V309M75 236L210 310 345 236M75 236L210 160 345 236"/></g>
      <g className="build-layer layer-bottom"><path d="M75 220L210 146 345 220 210 294Z" fill="#28282d" stroke="#222126" strokeWidth="2"/><path d="M75 220L210 294V307L75 233Z" fill="#4b4140"/><path d="M210 294L345 220V233L210 307Z" fill="#17191d"/><path d="M95 220L210 157 325 220 210 283Z" fill="none" stroke="#f1c5a7" strokeOpacity=".6"/></g>
      <g className="build-layer layer-middle"><path d="M93 161L210 97 327 161 210 225Z" fill="#f4e6d3" stroke="#28262a" strokeWidth="2"/><path d="M93 161L210 225V237L93 173Z" fill="#c2a68d" stroke="#28262a"/><path d="M210 225L327 161V173L210 237Z" fill="#8d7667" stroke="#28262a"/><path d="M115 161L210 109 305 161 210 213Z" fill="none" stroke="#a08471"/><path d="M150 161L210 128 270 161 210 194Z" fill="none" stroke="#a08471" strokeDasharray="4 4"/></g>
      <g className="build-layer layer-top"><path d="M125 99L210 52 295 99 210 146Z" fill="#5273ed" stroke="#252329" strokeWidth="2"/><path d="M125 99L210 146V157L125 110Z" fill="#344bb2" stroke="#252329"/><path d="M210 146L295 99V110L210 157Z" fill="#253888" stroke="#252329"/><path d="M145 99L210 63 275 99 210 135Z" fill="none" stroke="#d9e1ff" strokeWidth="1.5"/><path d="M187 99L210 86 233 99 210 112Z" fill="#f3efe6" stroke="#252329"/></g>
    </svg>
    <div className="build-art-label build-art-bottom"><span>IDEA → PRODUCT</span><span>● READY</span></div>
  </div>;
}

export default function BuildTogether() {
  return <section className="contact-section section-wrap story-chapter build-together" id="contact">
    <div className="contact-grid-glow" />
    <div className="section-kicker reveal"><span>06</span><span>LET’S WORK TOGETHER</span></div>
    <div className="build-layout">
      <div className="build-copy reveal">
        <h2 className="contact-title">Let’s build<br/><em>together.</em></h2>
        <p>Have a project in mind? Tell us about your idea and we’ll find the best way to bring it to life.</p>
        <div className="build-actions"><a className="build-primary" href={whatsappProjectLink} target="_blank" rel="noopener noreferrer">Start a project <ArrowUpRight size={19} aria-hidden="true"/></a><a className="build-secondary" href="#estimate">Explore pricing <ArrowRight size={16} aria-hidden="true"/></a></div>
      </div>
      <BuildIllustration />
    </div>
    <div className="contact-details reveal"><a href="mailto:hello@codebypii.com">hello@codebypii.com</a><span>We respond to all enquiries within 1–2 business days.</span></div>
  </section>;
}
