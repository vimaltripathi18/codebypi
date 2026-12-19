import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Bookmark, Heart, Menu, MessageCircle, Minus, MoreHorizontal, Plus, Send, X } from "lucide-react";
import EstimateStudio from './EstimateStudio';
import BuildTogether from './BuildTogether';
import { whatsappProjectLink } from './contactLinks';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { title: "FilmyKart Art Teaser", type: "Design", category: "Graphic design", summary: "A portrait-led teaser with a dramatic gallery-inspired visual.", image: "filmykart-art-teaser.jpeg", alt: "FilmyKart Art Teaser campaign artwork" },
  { title: "United Institute", type: "Development", category: "Website development", summary: "A conference and institutional website for United Group of Institutions.", image: "united-institute.png", alt: "United Institute website" },
  { title: "FilmyKart Dance Campaign", type: "Design", category: "Graphic design", summary: "A campaign graphic bringing dance, drama, and rhythm together.", image: "filmykart-dance-campaign.jpeg", alt: "FilmyKart Dance Campaign artwork" },
  { title: "SkillMatcher", type: "Development", category: "SaaS project", summary: "A skill matching platform connecting talent with the right opportunities.", image: "skillmatcher.png", alt: "SkillMatcher platform" },
  { title: "PiiWear Winter Campaign", type: "Design", category: "Graphic design", summary: "A winter apparel promotion centered on a bold product visual.", image: "piiwear-winter-campaign.png", alt: "PiiWear winter campaign" },
  { title: "Sangamlal Pandey Memorial Society", type: "Development", category: "NGO website", summary: "An accessible organisation website focused on activities and community support.", image: "sangamlal-pandey.png", alt: "Sangamlal Pandey Memorial Society website" },
  { title: "CADD Institute Summer Campaign", type: "Design", category: "Graphic design", summary: "A bright education campaign poster focused on summer learning.", image: "cadd-summer-campaign.png", alt: "CADD Institute Summer Campaign artwork" },
  { title: "CorporateMajdoor", type: "Development", category: "SaaS project", summary: "A corporate hiring and workforce platform for modern businesses.", image: "corporatemajdoor.png", alt: "CorporateMajdoor platform" },
  { title: "Mr. Coffee Shop", type: "Development", category: "E-commerce", summary: "A warm, modern food ordering website for a local coffee shop.", image: "mr-coffee-shop.png", alt: "Mr. Coffee Shop ordering website" },
];

const projectRoutes = {
  "United Institute": "united-institute",
  SkillMatcher: "skillmatcher",
  "Sangamlal Pandey Memorial Society": "ngo-sangamlal-pandey",
  CorporateMajdoor: "corporatemajdoor",
  "Mr. Coffee Shop": "mr-coffee-shop",
  "Listen Together": "listen-together",
  "HIT Hotels": "hit-hotel",
  "HIT Men Salon": "hit-men-salon",
  "HIT Films Production": "hit-films-production",
};

const services = [
  { name: "Creative Design", description: "Distinctive visual design for brands and campaigns across social media, short-form video, websites, and digital marketing.", items: ["Social media posts", "Reel and video creatives", "Web and landing page design", "Campaign and promotional graphics"] },
  { name: "Website Development", description: "Fast, accessible, and visually impressive websites built with modern technologies. From marketing sites to complex web platforms.", items: ["Responsive design", "Performance optimization", "CMS integration", "SEO foundation"] },
  { name: "UI/UX Design", description: "User interfaces designed with intention — combining strong visual craft with thoughtful user experience to create products people enjoy using.", items: ["User research", "Wireframes & prototypes", "Design system", "Usability testing"] },
  { name: "Custom Web Applications", description: "Bespoke web applications built to solve real business problems — from internal tools and dashboards to full-scale SaaS products.", items: ["Architecture planning", "API development", "Database design", "Admin interfaces"] },
  { name: "E-commerce Development", description: "High-converting online stores that make buying easy and managing effortless. Custom storefronts or enhanced platform solutions.", items: ["Product management", "Secure checkout", "Inventory systems", "Analytics integration"] },
  { name: "Digital Product Development", description: "End-to-end digital product development — from initial concept and design through to build, launch, and ongoing iteration.", items: ["Product strategy", "MVP development", "Iterative releases", "Growth support"] },
];

const processSteps = [
  { title: "Discover", description: "We start by deeply understanding your business, goals, users, and requirements. No assumptions — just focused listening and the right questions." },
  { title: "Design", description: "We shape the visual direction, user experience, and interface. Design and development thinking work together from the very beginning." },
  { title: "Develop", description: "We build, integrate, and test your digital product to a production standard — clean code, reliable infrastructure, and careful attention to detail." },
  { title: "Deliver", description: "We launch your project and handle the agreed handover and support — making sure you go live with confidence." },
];

const testimonials = [
  { quote: "We wanted to make room service easier for both our guests and our staff, and CodeByPii delivered exactly that.", name: "Kesarinandan Kesarwani", role: "Owner, HIT Hotels", client: "HIT Hotels", image: "hit-hotels.png" },
  { quote: "CodeByPii created our digital menu website, and we’re delighted with the result. It’s easy for our customers to use and looks clean on mobile.", name: "Mukesh Mishra", role: "Owner, Mr. Coffee Shop", client: "Mr. Coffee Shop", image: "mr-coffee-shop.png" },
  { quote: "CodeByPii built an incredible website for HIT Films Production. It clearly organizes our audition pages, junior artist hiring, and production services. The site is fast and easy to navigate, and it has made managing our business much easier.", name: "Saurabh Tiwari", role: "Owner, HIT Films Production", client: "HIT Films", image: "hit-films.png" },
  { quote: "The International Conference website was developed with great professionalism and attention to detail. CodeByPii understood our requirements and delivered a well-designed, user-friendly platform.", name: "Manmohan Mishra", role: "HOD MCA, UIM Prayagraj", client: "United Institute", image: "united-institute.png" },
  { quote: "CodeByPii helped us present the work of Sangamlal Pandey Memorial Society clearly online. The website makes it easier for visitors to understand our mission, explore our activities, and find ways to get involved. The team listened to our needs and delivered a thoughtful result.", name: "Anshul Pandey", role: "Sangamlal Pandey Memorial Society", client: "Sangamlal Pandey Society", image: "sangamlal-pandey.png" },
];

const chapters = [
  { id: "home", name: "Opening" },
  { id: "work", name: "Selected work" },
  { id: "services", name: "Capabilities" },
  { id: "process", name: "How we work" },
  { id: "studio", name: "The studio" },
  { id: "words", name: "Client notes" },
  { id: "estimate", name: "Project scope" },
  { id: "contact", name: "Next chapter" },
];

const rateTable = {
  websitePage: { label: "Website page development", min: 4000, max: 8000 },
  webAppScreen: { label: "Web application development", min: 7000, max: 14000 },
  mobileAppScreen: { label: "Mobile application development", min: 9000, max: 18000 },
  uiDesignScreen: { label: "UI/UX design", min: 2000, max: 4000 },
  adminPanel: { label: "Admin dashboard", min: 15000, max: 30000 },
  seo: { label: "SEO setup", min: 4000, max: 10000 },
  analytics: { label: "Google Analytics & Search Console", min: 2000, max: 5000 },
  cms: { label: "CMS / blog setup", min: 8000, max: 18000 },
  ecommerce: { label: "E-commerce functionality", min: 15000, max: 35000 },
  payment: { label: "Payment gateway integration", min: 5000, max: 12000 },
  booking: { label: "Booking / appointment system", min: 6000, max: 15000 },
  authentication: { label: "User accounts & authentication", min: 5000, max: 12000 },
  integrations: { label: "Third-party / API integrations", min: 5000, max: 20000 },
  socialPost: { label: "Social media posts", min: 500, max: 1200 },
  story: { label: "Stories", min: 400, max: 1000 },
  reelCover: { label: "Reel covers", min: 500, max: 1200 },
  reelEdit: { label: "Reel edits / motion designs", min: 1500, max: 4000 },
  webBanner: { label: "Website banners", min: 800, max: 2500 },
};

const featureOptions = ["seo", "analytics", "cms", "ecommerce", "payment", "booking", "authentication", "integrations"];
const deliverableOptions = ["socialPost", "story", "reelCover", "reelEdit", "webBanner"];
const revisionRates = { "1-5": 0, "6-10": 10, "11-15": 20, "16+": 30 };
const formatINR = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

function drawMonitorScreen(canvas, phase = 0, visibleCharacters = Infinity) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const slides = [
    { label: "BRAND EXPERIENCE", line1: "IDEAS", line2: "INTO ORBITS.", caption: "A universe, made for your brand." },
    { label: "DIGITAL PRODUCT", line1: "BUILT TO", line2: "FEEL ALIVE.", caption: "Thoughtful by design. Ready to scale." },
    { label: "CREATIVE CODE", line1: "MADE OF", line2: "POSSIBILITY.", caption: "Strategy   /   Design   /   Development" },
  ];
  const active = slides[phase % slides.length];
  ctx.fillStyle = "#131416";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(247,114,68,.14)";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 54) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke(); }
  for (let y = 0; y < height; y += 54) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke(); }

  ctx.fillStyle = "#f77244";
  ctx.fillRect(45, 49, 12, 12); ctx.fillRect(58, 62, 12, 12);
  ctx.font = "700 23px 'Space Grotesk', sans-serif";
  ctx.fillStyle = "#f6f0e4";
  ctx.fillText("CODEBYPII  /  STUDIO OS", 85, 70);
  ctx.font = "600 16px 'Inter', sans-serif";
  ctx.fillStyle = "#84a2ff";
  ctx.textAlign = "right";
  ctx.fillText("LIVE / 001", width - 48, 70);
  ctx.textAlign = "left";
  ctx.strokeStyle = "rgba(246,240,228,.2)";
  ctx.beginPath(); ctx.moveTo(45, 105); ctx.lineTo(width - 45, 105); ctx.stroke();

  ctx.font = "600 21px 'Inter', sans-serif";
  ctx.fillStyle = "#f77244";
  ctx.fillText(`// ${active.label}`, 52, 162);

  ctx.font = "700 120px 'Space Grotesk', sans-serif";
  ctx.fillStyle = "#f6f0e4";
  const firstLine = active.line1.slice(0, visibleCharacters);
  ctx.fillText(firstLine, 50, 335);
  ctx.fillStyle = "#f77244";
  const secondLine = active.line2.slice(0, Math.max(0, visibleCharacters - active.line1.length));
  ctx.fillText(secondLine, 50, 465);

  ctx.font = "500 22px 'Inter', sans-serif";
  ctx.fillStyle = "#c9c6bd";
  ctx.fillText(active.caption, 56, 560);
  ctx.fillStyle = "#f77244";
  ctx.fillRect(56, 632, 86, 8);
  ctx.fillStyle = "rgba(246,240,228,.2)";
  ctx.fillRect(142, 632, width - 198, 8);
  ctx.font = "600 16px 'Inter', sans-serif";
  ctx.fillStyle = "#b4b8c1";
  ctx.textAlign = "right";
  ctx.fillText("SELECT AN IDEA TO CONTINUE  ↗", width - 48, height - 26);
  ctx.textAlign = "left";

  ctx.fillStyle = "rgba(4,8,6,.14)";
  for (let y = 0; y < height; y += 5) ctx.fillRect(0, y, width, 1);
}

function MonitorScene() {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const motionTimelineRef = useRef(null);
  const motionPreferenceRef = useRef(true);
  const [fallback, setFallback] = useState(false);
  const [motionOn, setMotionOn] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const prefersReduced = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return undefined;

    prefersReduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced.current);
    if (prefersReduced.current) setMotionOn(false);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      setFallback(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, stage.clientWidth / stage.clientHeight, 0.1, 100);
    camera.position.set(0, 0.8, 10.5);
    camera.lookAt(0, 0.25, 0);

    scene.add(new THREE.AmbientLight(0xfff0db, 1.85));
    const keyLight = new THREE.DirectionalLight(0xffffff, 4.5);
    keyLight.position.set(-4, 7, 8);
    scene.add(keyLight);
    const coralLight = new THREE.PointLight(0xf77244, 35, 18);
    coralLight.position.set(4.7, 0.4, 5.2);
    scene.add(coralLight);
    const blueLight = new THREE.PointLight(0x5377ff, 12, 15);
    blueLight.position.set(-4.4, -1, 3.5);
    scene.add(blueLight);

    const device = new THREE.Group();
    scene.add(device);
    const frameMaterial = new THREE.MeshPhysicalMaterial({ color: 0xe75c38, metalness: 0.42, roughness: 0.24, clearcoat: 0.72, clearcoatRoughness: 0.2 });
    const edgeMaterial = new THREE.MeshStandardMaterial({ color: 0xffa16f, metalness: 0.68, roughness: 0.28 });
    const footMaterial = new THREE.MeshStandardMaterial({ color: 0x222328, metalness: 0.68, roughness: 0.32 });

    const monitorFrame = new THREE.Mesh(new RoundedBoxGeometry(6.58, 4.22, 0.32, 8, 0.14), frameMaterial);
    monitorFrame.position.set(0, 1.08, 0);
    device.add(monitorFrame);

    const screenWell = new THREE.Mesh(new RoundedBoxGeometry(6.15, 3.48, 0.06, 8, 0.09), new THREE.MeshStandardMaterial({ color: 0x050806, roughness: 0.18, metalness: 0.28 }));
    screenWell.position.set(0, 1.17, 0.185);
    device.add(screenWell);

    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 1600;
    screenCanvas.height = 900;
    let screenPhase = 0;
    let screenCharacters = prefersReduced.current ? "IDEAS".length + "INTO ORBITS.".length : 0;
    let screenHold = 0;
    drawMonitorScreen(screenCanvas, screenPhase, screenCharacters);
    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(6.02, 3.39), new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false }));
    screen.position.set(0, 1.17, 0.222);
    device.add(screen);

    const screenCycle = window.setInterval(() => {
      if (!motionPreferenceRef.current || prefersReduced.current) return;
      const screenLines = [
        ["IDEAS", "INTO ORBITS."],
        ["BUILT TO", "FEEL ALIVE."],
        ["MADE OF", "POSSIBILITY."],
      ][screenPhase];
      if (screenCharacters < screenLines[0].length + screenLines[1].length) screenCharacters += 1;
      else if (screenHold++ > 26) { screenPhase = (screenPhase + 1) % 3; screenCharacters = 0; screenHold = 0; }
      drawMonitorScreen(screenCanvas, screenPhase, screenCharacters);
      screenTexture.needsUpdate = true;
      render();
    }, 80);

    const logoDot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), new THREE.MeshBasicMaterial({ color: 0x87a0ff }));
    logoDot.position.set(0, -1.075, 0.17);
    device.add(logoDot);

    const neck = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.8, 0.3, 4, 0.1), edgeMaterial);
    neck.position.set(0, -1.44, -0.02);
    device.add(neck);
    const foot = new THREE.Mesh(new RoundedBoxGeometry(1.85, 0.16, 0.78, 6, 0.07), footMaterial);
    foot.position.set(0, -1.91, 0.03);
    device.add(foot);
    const footLine = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.025, 0.018), new THREE.MeshBasicMaterial({ color: 0x87a0ff }));
    footLine.position.set(0, -1.819, 0.43);
    device.add(footLine);

    const underside = new THREE.Mesh(new RoundedBoxGeometry(5.4, 0.1, 0.18, 5, 0.04), edgeMaterial);
    underside.position.set(0, -1.04, -0.09);
    device.add(underside);

    device.rotation.set(-0.035, -0.22, 0.005);
    device.position.set(0, -0.14, 0);

    const context = gsap.context(() => {
      gsap.fromTo(device.position, { y: -0.62 }, { y: -0.14, duration: 1.15, ease: "power4.out", delay: 0.12 });
      gsap.fromTo(device.rotation, { x: -0.09, y: -0.48, z: 0.012 }, { x: -0.035, y: -0.22, z: 0.005, duration: 1.3, ease: "power3.out", delay: 0.12 });
      const idleMotion = gsap.timeline({ repeat: -1, yoyo: true, paused: true, delay: 1.5 });
      idleMotion.to(device.rotation, { z: -0.018, duration: 2.3, ease: "sine.inOut" }, 0)
        .to(device.position, { y: -0.28, duration: 2.3, ease: "sine.inOut" }, 0)
        .to(device.rotation, { y: -0.3, duration: 2.3, ease: "sine.inOut" }, 0);
      motionTimelineRef.current = idleMotion;
      motionPreferenceRef.current = !prefersReduced.current;
      if (!prefersReduced.current) idleMotion.play();
    }, stage);

    let sceneVisible = true;
    let disposed = false;
    const render = () => { if (sceneVisible) renderer.render(scene, camera); };
    gsap.ticker.add(render);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      sceneVisible = entry.isIntersecting;
      if (!sceneVisible) motionTimelineRef.current?.pause();
      else if (motionPreferenceRef.current && !prefersReduced.current) motionTimelineRef.current?.resume();
      if (sceneVisible) render();
    }, { threshold: 0.05 });
    visibilityObserver.observe(stage);
    document.fonts?.ready?.then(() => {
      if (disposed) return;
      drawMonitorScreen(screenCanvas, screenPhase, screenCharacters);
      screenTexture.needsUpdate = true;
      render();
    });

    const resize = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width / height < 1 ? 10.5 + (1 - width / height) * 4 : 10.5;
      camera.updateProjectionMatrix();
      const fit = Math.min(1, Math.max(0.62, (width / height) / 1.18));
      device.scale.setScalar(fit);
      render();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    resize();

    let pointerX = null;
    let pointerY = null;
    const quickY = gsap.quickTo(device.rotation, "y", { duration: 0.8, ease: "power3.out" });
    const quickX = gsap.quickTo(device.rotation, "x", { duration: 0.8, ease: "power3.out" });
    const handleMove = (event) => {
      if (prefersReduced.current || !window.matchMedia("(pointer: fine)").matches) return;
      const rect = stage.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      quickY(-0.22 + pointerX * 0.18);
      quickX(-0.035 - pointerY * 0.13);
    };
    const handleLeave = () => {
      if (prefersReduced.current) return;
      pointerX = null;
      pointerY = null;
      quickY(-0.22);
      quickX(-0.035);
    };
    stage.addEventListener("pointermove", handleMove, { passive: true });
    stage.addEventListener("pointerleave", handleLeave, { passive: true });

    const motionChange = (event) => {
      prefersReduced.current = event.matches;
      setReducedMotion(event.matches);
      setMotionOn(!event.matches);
      motionPreferenceRef.current = !event.matches;
      if (event.matches) {
        screenCharacters = "IDEAS".length + "INTO ORBITS.".length;
        drawMonitorScreen(screenCanvas, screenPhase, screenCharacters);
        screenTexture.needsUpdate = true;
      }
      if (event.matches) motionTimelineRef.current?.pause();
      else motionTimelineRef.current?.resume();
    };
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener?.("change", motionChange);

    return () => {
      disposed = true;
      observer.disconnect();
      visibilityObserver.disconnect();
      stage.removeEventListener("pointermove", handleMove);
      stage.removeEventListener("pointerleave", handleLeave);
      motionQuery.removeEventListener?.("change", motionChange);
      gsap.ticker.remove(render);
      motionTimelineRef.current?.kill();
      motionTimelineRef.current = null;
      context.revert();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      screenTexture.dispose();
      window.clearInterval(screenCycle);
      renderer.dispose();
    };
  }, []);

  const toggleMotion = () => {
    if (reducedMotion) return;
    const next = !motionOn;
    setMotionOn(next);
    motionPreferenceRef.current = next;
    if (next) motionTimelineRef.current?.resume();
    else motionTimelineRef.current?.pause();
  };

  return (
    <div className={`monitor-stage ${fallback ? "has-fallback" : ""}`} ref={stageRef}>
      <canvas ref={canvasRef} className="monitor-canvas" aria-hidden="true" />
      {fallback && (
        <div className="monitor-fallback" aria-label="CodeByPii monitor display">
          <div className="fallback-screen">
            <div className="fallback-topline"><span className="fallback-live-dot" /> CODEBYPII / STUDIO OS <span>LIVE / 001</span></div>
            <p className="fallback-prompt">// DIGITAL PRODUCT</p>
            <p className="fallback-title">IDEAS<br /><em>INTO ORBITS.</em></p>
            <div className="fallback-footer">STRATEGY / DESIGN / DEVELOPMENT</div>
          </div>
          <div className="fallback-neck" /><div className="fallback-foot" />
        </div>
      )}
      <p className="sr-only">We turn ambitious ideas into digital experiences. Strategy, design, and development by CodeByPii.</p>
      <button className="motion-control" type="button" onClick={toggleMotion} aria-pressed={motionOn} aria-label={reducedMotion ? "Motion disabled by reduced motion preference" : motionOn ? "Pause monitor motion" : "Resume monitor motion"} disabled={reducedMotion}>
        <span className={`motion-indicator ${motionOn ? "is-on" : ""}`} />
        {motionOn ? "Motion on" : "Motion paused"}
      </button>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [["Work", "#work"], ["Services", "#services"], ["Pricing", "#estimate"], ["About", "#studio"], ["Contact", "#contact"]];
  return (
    <header className="site-header">
      <a className="brand-lockup" href="#home" aria-label="CodeByPii home">
        <img src="/assets/codebypii-logo.png" alt="" />
        <span>CodeBy<span>Pii</span></span>
      </a>
      <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        {navItems.map(([label, href], index) => <a key={label} href={href} onClick={() => setMenuOpen(false)}><span className="nav-index">0{index + 1}</span>{label}</a>)}
        <a className="nav-cta" href={whatsappProjectLink} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Start a project <span className="nav-cta-dot" /></a>
      </nav>
      <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}

function Hero() {
  const heroRef = useRef(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return undefined;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.fromTo(".hero-kicker", { y: 18, autoAlpha: 0, rotate: -2 }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.6 })
        .fromTo(".hero-copy-line", { yPercent: 110, rotate: 2, autoAlpha: 0 }, { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 0.95, stagger: 0.13, ease: "expo.out" }, "-=0.22")
        .fromTo(".hero-support, .hero-actions, .hero-service-line", { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.62, stagger: 0.1 }, "-=0.24")
        .fromTo(".hero-orbit-stamp", { scale: 0.3, rotate: -70, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.85, ease: "back.out(1.8)" }, "-=0.62");
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero section-wrap story-chapter" id="home" ref={heroRef}>
      <div className="hero-grid-glow" />
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><span className="eyebrow-line" />Independent digital studio <span className="hero-year">/ EST. 2024</span></p>
        <h1 className="hero-title" aria-label="Ideas move. We make them matter.">
          <span className="hero-title-line"><span className="hero-copy-line">Ideas move.</span></span>
          <span className="hero-title-line"><span className="hero-copy-line">We make</span></span>
          <span className="hero-title-line accent-line"><span className="hero-copy-line">them matter.</span></span>
        </h1>
        <p className="hero-support">We build digital experiences with a pulse — where thoughtful design, expressive technology, and your next big idea meet.</p>
        <div className="hero-actions">
          <a className="button button-lime" href="#work">Enter the studio <ArrowUpRight className="button-arrow" size={17} aria-hidden="true" /></a>
          <a className="text-link" href="#contact">Have a big idea? <span className="link-rule" /></a>
        </div>
        <div className="hero-service-line"><span>Strategy</span><i /><span>Design</span><i /><span>Development</span><span className="hero-scroll-hint">SCROLL TO EXPLORE ↓</span></div>
      </div>
      <div className="hero-device-wrap">
        <div className="hero-device-orbit orbit-one" /><div className="hero-device-orbit orbit-two" />
        <div className="hero-orbit-stamp" aria-hidden="true"><span>GOOD IDEAS</span><b>✳</b><span>GO PLACES</span><b>✳</b></div>
        <MonitorScene />
        <p className="device-caption"><span>CBP_STUDIO_OS // ONLINE</span><span>PRESS START TO MAKE SOMETHING</span></p>
      </div>
      <div className="hero-coordinate" aria-hidden="true">25°26'51.4"N<br />81°50'35.0"E</div>
    </section>
  );
}

function WorkSection() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((project) => project.type === filter);
  const countInView = filtered.length;
  return (
    <section className="work-section section-wrap story-chapter" id="work">
      <div className="section-heading-row reveal">
        <div><div className="section-kicker"><span>01</span><span>SELECTED WORK</span></div><h2 className="section-title">Thoughtful design.<br /><span>Careful engineering.</span></h2></div>
        <p className="section-intro">A few things we’ve made with people who care about what they put into the world.</p>
      </div>
      <div className="work-toolbar reveal">
        <p><span>{String(countInView).padStart(2, "0")}</span> projects / 2024—26</p>
        <div className="filter-tabs" role="group" aria-label="Filter projects">
          {["All", "Design", "Development"].map((item) => <button key={item} type="button" className={filter === item ? "active" : ""} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
        </div>
      </div>
      <div className="project-grid" aria-live="polite">
        {filtered.map((project, index) => (
          <a className={`project-card reveal project-device-${project.type === "Design" ? (index % 2 ? "phone" : "tablet") : (index % 3 === 0 ? "tablet" : "laptop")}`} href={project.type === "Design" ? "https://codebypii.vercel.app/work" : `https://codebypii.vercel.app/work/${projectRoutes[project.title] || project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`} target="_blank" rel="noreferrer" key={project.title}
            onPointerMove={(event) => {
              if (!window.matchMedia("(pointer: fine)").matches) return;
              const rect = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width - 0.5;
              const y = (event.clientY - rect.top) / rect.height - 0.5;
              const image = event.currentTarget.querySelector(".project-image-wrap");
              image?.style.setProperty("--card-rotate-x", `${-y * 7}deg`);
              image?.style.setProperty("--card-rotate-y", `${x * 9}deg`);
            }}
            onPointerLeave={(event) => {
              const image = event.currentTarget.querySelector(".project-image-wrap");
              image?.style.setProperty("--card-rotate-x", "0deg");
              image?.style.setProperty("--card-rotate-y", "0deg");
            }}>
            <div className="project-image-wrap device-stage">
              <span className="device-stage-index">CBP / {String(index + 1).padStart(2, "0")}</span>
              <div className="device-shell">
                <div className="device-camera" />
                <div className="device-screen">
                  <img className={project.type === "Design" ? "screen-artwork" : "screen-website"} src={`/assets/projects/${project.image}`} alt={project.alt} loading={index > 3 ? "lazy" : "eager"} />
                  <span className="device-screen-ui"><i /><i /><i /><b>{project.type === "Design" ? "CAMPAIGN / PREVIEW" : "LIVE BUILD / PREVIEW"}</b></span>
                </div>
                <span className="device-home-indicator" />
              </div>
              <span className="device-stage-spec">{project.type === "Design" ? "VISUAL SYSTEM" : "RESPONSIVE BUILD"} <i>↗</i></span>
              <span className="project-open" aria-hidden="true">Open case study <ArrowUpRight size={15} /></span>
            </div>
            <div className="project-meta"><span>{project.category}</span><span>{project.type}</span></div>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
          </a>
        ))}
      </div>
      <div className="work-endline"><span>Selected work — 2024 to 2026</span><span>Keep making good things.</span></div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="services-section section-wrap story-chapter" id="services">
      <div className="section-heading-row reveal">
        <div><div className="section-kicker"><span>02</span><span>WHAT WE DO</span></div><h2 className="section-title">Full-service<br /><span>digital studio.</span></h2></div>
        <p className="section-intro">From initial concept to shipped product — design and development stay in the same room, so nothing gets lost in translation.</p>
      </div>
      <div className="service-board reveal">
        <div className="board-board-label"><span>CBP–01 / STUDIO MAINBOARD</span><span>REV 2.6 <i>● POWER ON</i></span></div>
        <div className="board-surface">
        <svg className="board-traces" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M190 190 H250 L280 160 H335 V70 H390 M190 205 H265 L300 240 H360 V335 H415 M190 220 H245 L280 255 H325 V365 H480" />
            <path d="M210 175 H240 L270 145 H310 V45 H510 M210 235 H235 L265 270 H305 V385 H620 M420 115 H510 L540 85 H680 V35 H820" />
            <path d="M560 315 H660 L690 285 H770 V205 H920 M600 345 H720 L750 315 H850 V265 H970 M730 110 H830 L860 80 H960" />
          </g>
          <g fill="currentColor"><circle cx="390" cy="70" r="3"/><circle cx="415" cy="335" r="3"/><circle cx="820" cy="35" r="3"/><circle cx="920" cy="205" r="3"/><circle cx="970" cy="265" r="3"/></g>
        </svg>
        <div className="board-core"><span className="board-core-overline">CENTRAL PROCESSING UNIT / CBP</span><div className="board-chip"><span>✳</span></div><strong>Ideas in.<br /><em>Products out.</em></strong><small>ONE TEAM / SIX CAPABILITIES</small><div className="board-pins" /></div>
        <div className="board-services">
          {services.map((service, index) => <details className="service-node" key={service.name} open={index === 0}>
            <summary><span className="node-index">0{index + 1} / PORT</span><span className="node-symbol" aria-hidden="true">{["✳", "⌘", "◈", "⌬", "◉", "↗"][index]}</span><span className="service-title">{service.name}</span><span className="service-mark" aria-hidden="true"><Plus className="service-plus" size={16} /><Minus className="service-minus" size={16} /></span></summary>
            <div className="node-detail"><p>{service.description}</p><ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul><a href="#contact" className="text-link">Discuss this service <span className="link-rule" /></a></div>
          </details>)}
        </div>
        </div>
        <div className="board-screws" aria-hidden="true"><i/><i/><i/><i/></div>
        <div className="board-legend"><span>CPU <b>CODEBYPII CORE</b></span><span>RAM <b>DESIGN × ENGINEERING</b></span><span>I/O <b>6 SERVICE PORTS</b></span><span className="board-leds"><i /><i /><i /> SYSTEM LIVE</span></div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const wireRoutes = [
    "M0 198 C26 198 18 241 43 244 C68 247 49 281 78 282 C111 283 117 260 180 260",
    "M0 260 C30 260 16 205 46 198 C76 191 61 155 91 158 C122 161 132 166 180 166",
    "M0 166 C29 166 15 298 47 300 C81 302 68 240 99 238 C133 236 138 230 180 230",
  ];
  return (
    <section className="process-section section-wrap story-chapter" id="process">
      <div className="process-header reveal"><div><div className="section-kicker"><span>03</span><span>HOW WE WORK</span></div><h2 className="section-title">A process built<br /><span>for quality.</span></h2></div><p className="section-intro">Good work is a series of clear decisions. Here’s how we get from a first conversation to launch day.</p></div>
      <div className="process-signal-heading reveal"><span>THE SIGNAL PATH</span><span>KEYBOARD <i>→</i> GPU <i>→</i> CPU <i>→</i> SCREEN</span></div>
      <div className="process-track">
        {processSteps.map((step, index) => <Fragment key={step.title}>
          <article className={`process-step reveal process-step-${index + 1} hardware-stage hardware-stage-${index + 1}`}>
            <div className="process-step-top"><span>0{index + 1}</span><span className="process-step-line" /><span className="step-led" /></div>
            <div className={`hardware-visual hardware-visual-${index + 1}`} aria-hidden="true">
              {index === 0 && <><div className="brief-window"><span>PROJECT_BRIEF.TXT <i>● ● ●</i></span><p>&gt; building a better<br />&nbsp; digital experience<span className="typing-cursor">_</span></p><small>CAPTURED / SAVED</small></div><div className="keyboard-deck">{Array.from({ length: 20 }, (_, key) => <i key={key} />)}</div></>}
              {index === 1 && <div className="gpu-board"><span className="gpu-label">GPU / DESIGN ENGINE</span><div className="gpu-chip"><i>G</i><b /><b /><b /><b /></div><div className="gpu-fan"><i /><i /><i /><i /></div><div className="gpu-pixels"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><small>RENDERING THE SYSTEM</small></div>}
              {index === 2 && <div className="cpu-board"><span className="cpu-label">CPU / BUILD PIPELINE <i>● LIVE</i></span><div className="cpu-chip"><i>CBP</i><b /><b /><b /><b /></div><div className="code-readout"><span>01 const idea = design</span><span>02 build(idea)</span><span>03 <i>deploy</i>(product)</span><b>COMPILING<span className="typing-cursor">_</span></b></div></div>}
              {index === 3 && <div className="output-monitor"><div className="output-bezel"><div className="output-browser"><span><i /><i /><i /></span><b>codebypii.studio</b><i className="output-menu" /></div><div className="output-site"><small>CODEBYPII / DIGITAL STUDIO</small><strong>Ideas move.<br /><em>We make them matter.</em></strong><i /><i /><i /></div></div><div className="output-stand" /><div className="output-caption">LIVE / 001 — READY TO SHIP</div></div>}
            </div>
            <div className="hardware-stage-label"><span>{["INPUT / INTAKE", "GRAPHICS / DESIGN", "PROCESSOR / BUILD", "OUTPUT / LAUNCH"][index]}</span><b>{["KEYBOARD", "GPU", "CPU", "SCREEN"][index]}</b></div>
            <h3>{step.title}</h3><p>{step.description}</p>
          </article>
          {index < 3 && <div className={`process-bridge binary-bridge binary-bridge-${index + 1} reveal`} aria-label="Binary data flowing to the next hardware stage">
            <span className="binary-bridge-label">DATA / 0—1</span>
            <svg className="signal-wire" viewBox="0 0 180 460" preserveAspectRatio="none" aria-hidden="true">
              <path className="wire-base" d={wireRoutes[index]} />
              <path className="wire-tangle" d={index === 0 ? "M0 216 C35 216 15 273 49 268 C82 263 56 226 88 224 C126 221 123 279 180 279" : index === 1 ? "M0 278 C32 278 19 233 51 232 C83 231 64 178 98 180 C127 182 133 144 180 145" : "M0 181 C34 181 17 260 53 261 C88 262 67 211 102 211 C133 211 141 251 180 251"} />
              <path id={`wire-path-${index}`} className="wire-data-path" d={wireRoutes[index]} />
              <text className="wire-binary"><textPath href={`#wire-path-${index}`} startOffset="0%">01001001 · 00101101 · 01000001 · 00110100 · 01001110 · 00110101 · <animate attributeName="startOffset" values="0%;100%" dur={`${12 + index * 3}s`} repeatCount="indefinite" /></textPath></text>
              <text className="wire-binary wire-binary-secondary"><textPath href={`#wire-path-${index}`} startOffset="45%">00110100 · 01001001 · 01001101 · 00101101 · 00110100 · <animate attributeName="startOffset" values="45%;145%" dur={`${15 + index * 3}s`} begin="4s" repeatCount="indefinite" /></textPath></text>
              <path id={`wire-mobile-path-${index}`} className="wire-mobile" d="M90 0 C90 12 55 10 59 23 C63 37 122 31 119 47 C116 61 90 58 90 80" />
              <text className="wire-binary-mobile"><textPath href={`#wire-mobile-path-${index}`} startOffset="0%">01001001 · 00101101 · 01000001 · 00110100 · <animate attributeName="startOffset" values="0%;100%" dur={`${10 + index * 2}s`} repeatCount="indefinite" /></textPath></text>
            </svg>
          </div>}
        </Fragment>)}
      </div>
      <div className="process-statement reveal"><span>Same team. Shared context. Better outcomes.</span><span>Discover / design / develop / deliver</span></div>
    </section>
  );
}

const studioFiles = {
  "about.studio": [
    "// A small studio for ambitious digital ideas",
    "export const studio = {",
    '  name: "CodeByPii",',
    '  location: "Prayagraj, India",',
    "  team: 8,",
    '  approach: "Design + development, together",',
    '  focus: ["Websites", "Software", "Digital products"],',
    '  values: ["Craft", "Clarity", "Collaboration"],',
    "};",
    "",
    "// Design and engineering share the same room.",
    "// Fewer handoffs. Better things shipped.",
  ],
  "about.founders": [
    "// The people shaping the work",
    "export const founders = [",
    "  {",
    '    name: "Piyush Kumar",',
    '    role: "Design / Creative Direction",',
    '    focus: "Brand, interface, experience",',
    '    portfolio: "coreframe.my.canva.site",',
    "  },",
    "  {",
    '    name: "Vimal Tripathi",',
    '    role: "Development Lead",',
    '    focus: "Architecture, code, delivery",',
    '    portfolio: "codebyvimal.netlify.app",',
    "  },",
    "];",
    "",
    "// A team of 8, working as one studio.",
  ],
  "about.work": [
    "// What we make, from first sketch to launch",
    "export const capabilities = [",
    '  "Creative direction + identity",',
    '  "Websites + e-commerce",',
    '  "SaaS + web applications",',
    '  "Product design + engineering",',
    "];",
    "",
    "export const selected = [",
    '  "United Institute", "SkillMatcher",',
    '  "HIT Hotels", "Listen Together",',
    "];",
    'export const workflow = "Discover → Design → Develop → Deliver";',
    'export const principle = "Useful. Thoughtful. Built to last.";',
  ],
};

function highlightCode(line) {
  return line.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\/\/.*|\b(?:export|const|return|true|false|null)\b|\b\d+\b)/g).map((token, index) => {
    let type = "";
    if (/^\/\//.test(token)) type = "code-comment";
    else if (/^["']/.test(token)) type = "code-string";
    else if (/^(export|const|return|true|false|null)$/.test(token)) type = "code-keyword";
    else if (/^\d+$/.test(token)) type = "code-number";
    return <span className={type} key={`${index}-${token}`}>{token}</span>;
  });
}

function StudioSection() {
  const [activeFile, setActiveFile] = useState("about.studio");
  const files = Object.keys(studioFiles);
  return (
    <section className="studio-section section-wrap story-chapter" id="studio">
      <div className="section-kicker reveal"><span>04</span><span>THE STUDIO / SOURCE FILES</span></div>
      <div className="studio-heading reveal"><h2>Meet the minds<br />behind the <em>pixels.</em></h2><p>A look inside the team, the people, and the work.<br />Choose a file to explore.</p></div>
      <div className="studio-editor reveal">
        <div className="studio-editor-titlebar"><div className="editor-window-dots"><i /><i /><i /></div><span>codebypii — studio</span><span className="editor-title-spacer" /><span className="editor-live"><i /> LIVE WORKSPACE</span></div>
        <div className="studio-editor-body">
          <aside className="studio-explorer" aria-label="Studio files">
            <div className="explorer-heading">EXPLORER <span>···</span></div>
            <div className="explorer-project"><span>⌄</span><b>CODEBYPII</b></div>
            <div className="explorer-folder"><span>⌄</span> src</div>
            <div className="explorer-folder explorer-subfolder"><span>⌄</span> studio</div>
            <div className="explorer-file-list" role="group" aria-label="About files">
              {files.map((file, index) => <button type="button" key={file} className={`explorer-file ${activeFile === file ? "is-active" : ""}`} onClick={() => setActiveFile(file)} aria-pressed={activeFile === file}>
                <span className={`file-language file-language-${index}`}>{index === 1 ? "{}" : index === 2 ? "◇" : "TS"}</span>{file}
              </button>)}
            </div>
            <div className="explorer-outline"><span>⌄</span> OUTLINE <small>{activeFile}</small></div>
            <div className="explorer-outline"><span>›</span> TIMELINE</div>
          </aside>
          <div className="studio-workbench">
            <div className="editor-tabbar">{files.map((file, index) => <button type="button" key={file} className={`editor-tab ${activeFile === file ? "is-active" : ""}`} onClick={() => setActiveFile(file)} aria-pressed={activeFile === file}><span className={`file-language file-language-${index}`}>{index === 1 ? "{}" : index === 2 ? "◇" : "TS"}</span>{file}<span className="tab-close">×</span></button>)}</div>
            <div className="editor-breadcrumb"><span>src</span><i>›</i><span>studio</span><i>›</i><b>{activeFile}</b><span className="breadcrumb-spacer" /><span>⌘</span></div>
            <div className="editor-code" role="region" aria-label={`${activeFile} source preview`} key={activeFile}>
              {studioFiles[activeFile].map((line, index) => <div className="editor-code-line" key={`${activeFile}-${index}`}><span className="line-number">{String(index + 1).padStart(2, "0")}</span><code>{highlightCode(line) || " "}</code></div>)}
              <div className="editor-caret" aria-hidden="true" />
            </div>
            <div className="editor-statusbar"><span><i>⎇</i> main</span><span>✓ 0 problems</span><span className="status-spacer" /><span>Ln 01, Col 01</span><span>UTF-8</span><span>TypeScript</span><span>◉ Prettier</span></div>
          </div>
        </div>
      </div>
      <div className="studio-editor-note"><span>Three files. One close-knit team. Everything connected.</span><span>SELECT A FILE TO EXPLORE ↗</span></div>
    </section>
  );
}

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [liked, setLiked] = useState(false);
  const postRef = useRef(null);
  const testimonial = testimonials[current];
  const initials = (client) => client.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  const selectStory = (index) => { setCurrent(index); setLiked(false); };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !postRef.current) return undefined;
    const tween = gsap.fromTo(postRef.current, { y: 22, autoAlpha: 0, scale: .985 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.48, ease: "power3.out" });
    return () => tween.kill();
  }, [current]);

  return (
    <section className="testimonials-section section-wrap story-chapter" id="words">
      <div className="section-heading-row reveal">
        <div><div className="section-kicker"><span>05</span><span>CLIENT STORIES / SHARED WITH US</span></div><h2 className="section-title">Good work<br /><span>gets talked about.</span></h2></div>
        <p className="section-intro">Little notes from the people we’ve built with. Pick a story to open their post.</p>
      </div>
      <div className="client-story-strip reveal" role="group" aria-label="Choose a client story">
        {testimonials.map((item, index) => <button type="button" key={item.name} className={`client-story ${current === index ? "is-active" : ""}`} onClick={() => selectStory(index)} aria-pressed={current === index} aria-label={`Open ${item.client} story from ${item.name}`}>
          <span className={`story-avatar-ring story-avatar-tone-${index}`}><span className="story-avatar">{initials(item.name)}</span></span><span className="story-client-name">{item.client}</span>
        </button>)}
        <span className="story-strip-count">{String(current + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")} STORIES</span>
      </div>
      <article className="client-instagram-post reveal" ref={postRef} aria-live="polite" aria-label={`Client post from ${testimonial.name}`}>
        <div className="client-post-artwork">
          <img src={`/assets/projects/${testimonial.image}`} alt={`${testimonial.client} project preview`} />
          <div className="post-artwork-shade" />
          <div className="post-artwork-top"><span>CLIENT STORY</span><span>{String(current + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}</span></div>
          <div className="post-artwork-copy"><small>CLIENT PROJECT</small><strong>{testimonial.client}</strong><span>Digital experience</span></div>
          <div className="post-artwork-bottom"><span>CODEBYPII × {testimonial.client.toUpperCase()}</span><span>↗</span></div>
        </div>
        <div className="client-post-content">
          <header className="client-post-header"><span className={`post-avatar story-avatar-tone-${current}`}>{initials(testimonial.name)}</span><span className="post-account"><strong>{testimonial.name}</strong><small>{testimonial.role}</small></span><MoreHorizontal size={20} aria-hidden="true" /></header>
          <div className="client-post-quote"><span className="post-quote-mark">“</span><p><strong>{testimonial.name}</strong> {testimonial.quote}</p></div>
          <div className="client-post-actions"><div><button type="button" className={`post-like ${liked ? "is-liked" : ""}`} onClick={() => setLiked((value) => !value)} aria-label={liked ? "Unlike this client story" : "Like this client story"} aria-pressed={liked}><Heart size={23} fill={liked ? "currentColor" : "none"} /></button><span aria-hidden="true"><MessageCircle size={22} /><Send size={21} /></span></div><Bookmark size={22} aria-hidden="true" /></div>
          <div className="client-post-footer"><span className="post-client-tag">CLIENT NOTE / {testimonial.client.toUpperCase()}</span><p>Shared with appreciation. Built with CodeByPii.</p><a href="#work">Explore selected work <ArrowUpRight size={13} /></a></div>
        </div>
      </article>
    </section>
  );
}

function ContactSection() {
  return <BuildTogether />;
}

function Footer() {
  return (
    <footer className="studio-footer" id="site-footer">
      <div className="studio-footer-inner">
        <div className="footer-header-line"><div className="footer-identity"><img src="/assets/codebypii-logo.png" alt="" /><span>CodeByPii Studio</span><i />Independent digital studio</div><a className="footer-top-link" href="#home">Back to top <ArrowUp size={16} /></a></div>
        <div className="footer-directory">
          <div className="footer-message"><span className="footer-overline">LET’S MAKE SOMETHING</span><h2>Good work starts<br />with a hello<span>.</span></h2><a href="mailto:hello@codebypii.com">hello@codebypii.com <ArrowUpRight size={16}/></a></div>
          <nav className="footer-directory-links" aria-label="Footer navigation"><h3>Explore</h3><a href="#work">Selected work</a><a href="#services">Services</a><a href="#process">Our process</a><a href="#studio">The studio</a><a href="#estimate">Project estimate</a><a href="#contact">Contact</a></nav>
          <div className="footer-directory-links"><h3>Find us</h3><a href="https://instagram.com/codebypii" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14}/></a><span>Prayagraj, India</span></div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">CodeBy<span>Pii</span><i>.</i></div>
        <div className="footer-end-line"><span>© 2026 CodeByPii</span><span>Design × Development</span><span>Independent since 2024</span></div>
      </div>
    </footer>
  );
}

function ChapterNavigator({ activeIndex }) {
  const previous = chapters[Math.max(0, activeIndex - 1)];
  const next = chapters[Math.min(chapters.length - 1, activeIndex + 1)];
  return (
    <>
      <nav className="chapter-rail" aria-label="Studio chapters">
        {chapters.map((chapter, index) => (
          <a href={`#${chapter.id}`} key={chapter.id} className={`chapter-rail-link ${activeIndex === index ? "is-active" : ""}`} aria-label={`Go to chapter ${index + 1}: ${chapter.name}`} aria-current={activeIndex === index ? "step" : undefined}>
            <span className="chapter-rail-number">0{index + 1}</span><span className="chapter-rail-label">{chapter.name}</span>
          </a>
        ))}
      </nav>
      <aside className="chapter-console" aria-live="polite">
        <span className="chapter-console-count">CHAPTER {String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(chapters.length).padStart(2, "0")}</span>
        <div className="chapter-console-controls">
          <a href={`#${previous.id}`} aria-label={`Previous chapter: ${previous.name}`} aria-disabled={activeIndex === 0}><ArrowLeft size={15} aria-hidden="true" /></a>
          <strong>{chapters[activeIndex].name}</strong>
          <a href={`#${next.id}`} aria-label={`Next chapter: ${next.name}`} aria-disabled={activeIndex === chapters.length - 1}><ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </aside>
    </>
  );
}

export function App() {
  const year = 2026;
  const [activeChapter, setActiveChapter] = useState(0);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ctx = gsap.context(() => {
      if (!media.matches) {
        gsap.utils.toArray(".reveal").forEach((element) => {
          gsap.fromTo(element, { y: 38, rotateX: 3, transformPerspective: 900, autoAlpha: 0 }, {
            y: 0,
            rotateX: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: "expo.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });
        gsap.utils.toArray(".story-chapter").forEach((section) => {
          gsap.fromTo(section, { clipPath: "inset(12% 0 0 round 28px)", y: 36, scale: 0.985, autoAlpha: 0.75 }, {
            clipPath: "inset(0% 0 0 round 0px)", y: 0, scale: 1, autoAlpha: 1, duration: 1.05, ease: "expo.out",
            scrollTrigger: { trigger: section, start: "top 86%", once: true },
          });
        });
        gsap.to(".site-scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.25 },
        });
      }
      chapters.forEach((chapter, index) => {
        const section = document.getElementById(chapter.id);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top 54%",
          end: "bottom 54%",
          onToggle: (self) => { if (self.isActive) setActiveChapter(index); },
        });
      });
    });
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="site-scroll-progress" aria-hidden="true" />
      <Header />
      <ChapterNavigator activeIndex={activeChapter} />
      <main>
        <Hero />
        <div className="ticker" aria-label="Strategy, design, development"><div className="ticker-track"><span>STRATEGY <i>·</i> DESIGN <i>·</i> DEVELOPMENT <i>·</i> DIGITAL PRODUCTS <i>·</i> STRATEGY <i>·</i> DESIGN <i>·</i> DEVELOPMENT <i>·</i> DIGITAL PRODUCTS <i>·</i></span><span aria-hidden="true">STRATEGY <i>·</i> DESIGN <i>·</i> DEVELOPMENT <i>·</i> DIGITAL PRODUCTS <i>·</i> STRATEGY <i>·</i> DESIGN <i>·</i> DEVELOPMENT <i>·</i> DIGITAL PRODUCTS <i>·</i></span></div></div>
        <WorkSection />
        <ServicesSection />
        <ProcessSection />
        <StudioSection />
        <TestimonialsSection />
        <EstimateStudio rates={rateTable} featureOptions={featureOptions} deliverableOptions={deliverableOptions} revisionRates={revisionRates} formatINR={formatINR} />
        <ContactSection />
      </main>
      <Footer />
      <div className="year-signal" aria-hidden="true">CBP / {year}</div>
    </>
  );
}

