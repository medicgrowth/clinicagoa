'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Camera, MapPin, Menu, MessageCircle, ShieldCheck, Sparkles, Star, X } from 'lucide-react'

const assets = {
  logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo_aurea_fundo_branco_transparente-FSEhaTit80ZLyawiFXkxBRDYK0UIYr.png',
  hero: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto_hero_section_fundo_transparente-XB5YxaHIhC79YNYlCmaCyk23cAmuYK.png',
  about: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dra-daniela-sobre-wMcFIxV9q5JrBZQ1xzaC4OsRwjGHWp.jpg',
}

const treatments = [
  { number: '01', title: 'Neuromoduladores', en: 'Neuromodulators', tag: 'BTX', copy: 'Suaviza las arrugas dinámicas y relaja la mirada manteniendo intacta tu expresividad natural.', copyEn: 'Softens dynamic lines and refreshes the gaze while preserving your natural expression.' },
  { number: '02', title: 'Rejuvenecimiento regenerativo', en: 'Regenerative rejuvenation', tag: 'PROTOCOLO', copy: 'Combinación médica de regeneración celular, hidratación profunda y armonización silenciosa.', copyEn: 'A medical combination of cellular regeneration, deep hydration and subtle harmonisation.' },
  { number: '03', title: 'Bioestimulación de colágeno', en: 'Collagen biostimulation', tag: 'FIRMEZA', copy: 'Recupera densidad dérmica, firmeza y tensión natural de forma progresiva.', copyEn: 'Gradually restore dermal density, firmness and natural skin tension.' },
  { number: '04', title: 'Rostro y pérdida de peso', en: 'Face & weight loss', tag: 'SOPORTE TISULAR', copy: 'Reposición anatómica y soporte tisular específico para los cambios faciales tras adelgazar.', copyEn: 'Anatomical restoration and targeted tissue support for facial changes after weight loss.' },
  { number: '05', title: 'Manchas solares y fotodaño', en: 'Sun spots & photodamage', tag: 'SALUD DE LA PIEL', copy: 'Abordaje médico diferencial para fotodaño agudo y crónico con activos de evidencia real.', copyEn: 'A tailored medical approach to acute and chronic sun damage with evidence-based actives.' },
  { number: '06', title: 'Calidad de piel y poros', en: 'Skin quality & pores', tag: 'TEXTURA', copy: 'Protocolos personalizados junto a dermocosmética clínica para una piel luminosa y saludable.', copyEn: 'Personalised protocols and clinical skincare for healthy, luminous skin.' },
]

const concerns = ['Flacidez y pérdida de firmeza', 'Cambios faciales tras pérdida de peso', 'Arrugas de expresión', 'Manchas solares y fotodaño', 'Poros visibles y textura irregular', 'Piel apagada y deshidratación', 'Prevención del envejecimiento', 'Armonización facial natural']
const concernsEn = ['Loss of firmness', 'Facial changes after weight loss', 'Expression lines', 'Sun spots & photodamage', 'Visible pores & uneven texture', 'Dullness & dehydration', 'Ageing prevention', 'Natural facial harmonisation']
const reviews = [
  { name: 'María', text: 'Atención inmejorable de principio a fin. Da gusto ir a un sitio donde te atienden con tanto cariño.', en: 'Wonderful care from beginning to end. It is a pleasure to visit a place where you are treated with such warmth.' },
  { name: 'Elena', text: 'Grandes profesionales y una relación calidad-precio excelente. Salí muy contenta, sin duda volveré.', en: 'Excellent professionals and great value. I left very happy and will definitely be back.' },
  { name: 'Sofía', text: 'Un ambiente súper agradable y un equipo muy profesional. Cuidan cada detalle para que estés cómoda.', en: 'A lovely atmosphere and a very professional team. Every detail is considered to make you feel comfortable.' },
]

export default function AureaLanding() {
  const [language, setLanguage] = useState<'ES' | 'EN'>('ES')
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeTreatment, setActiveTreatment] = useState<number | null>(null)
  const [sent, setSent] = useState(false)
  const en = language === 'EN'
  const copy = en ? {
    nav: ['HOME', 'MEDICAL PHILOSOPHY', 'CONCERNS & APPROACH', 'TREATMENTS', 'REVIEWS', 'LOCATION & BOOKING'],
    eyebrow: 'SPECIALIST IN INTERNAL MEDICINE · EVIDENCE-BASED AESTHETIC MEDICINE',
    location: 'BARCELONA · SARRIÀ-SANT GERVASI',
    badge1: 'Carrer de Balmes, 194 · Sarrià-Sant Gervasi', badge2: 'Private medical practice · Be Clinics', badge3: '5.0 · Verified Google reviews',
    subtitle: 'Natural results, without losing your essence · Dr Daniela Soledad Rodríguez',
    book: 'Book a medical consultation', explore: 'Explore treatments',
    aboutEyebrow: 'ABOUT THE DOCTOR · MEDICAL DIRECTOR', aboutTitle: 'Where medical rigour meets natural harmony.',
    aboutBody: 'Under my direction as a specialist in Internal Medicine, we understand aesthetics as an extension of health. Every treatment is grounded in scientific evidence and absolute respect for your identity. We redefine conscious beauty: one that does not transform, but regenerates and endures.',
    strengths: [['Specialist in Internal Medicine', 'A complete view of your health and cellular ageing.'], ['Regenerative rejuvenation', 'Protocols that stimulate your own collagen, naturally.'], ['Attentive care at Be Clinics', 'A thorough medical assessment, five minutes from FGC Gràcia.']],
    treatmentEyebrow: 'PERSONALISED MEDICAL CARE', treatmentTitle: 'Protocols with purpose.', treatmentDesc: 'An individual medical assessment is the first step. Together, we choose what makes sense for you.', more: 'View medical details', consult: 'Ask about this protocol',
    reviewsEye: 'WORDS FROM OUR PATIENTS', reviewsTitle: 'Trust is part of the treatment.', verified: 'VERIFIED PATIENT', average: 'AVERAGE RATING',
    contactEyebrow: 'YOUR FIRST STEP', contactTitle: 'A conversation, not a commitment.', contactText: 'Tell us what you would like to improve. We will get back to you personally and without obligation.',
    place: 'MEDICAL PRACTICE', address: 'ADDRESS', hours: 'AVAILABILITY', phone: 'PHONE / WHATSAPP', email: 'EMAIL', hoursValue: 'Private appointments · Tuesday 16:00–20:30', map: 'Open location in Google Maps',
    name: 'Full name', telephone: 'Phone / WhatsApp', interest: 'What would you like to improve?', message: 'Optional message', submit: 'Request a consultation', doctoralia: 'Also available on Doctoralia', sent: 'Your message is ready in WhatsApp.',
    footerLine: 'Beauty that breathes · Evidence-based aesthetic medicine', privacy: 'Privacy policy',
    detailsLabel: 'MEDICAL PROTOCOL', close: 'Close',
  } : {
    nav: ['INICIO', 'FILOSOFÍA MÉDICA', 'QUEJAS Y ENFOQUE', 'TRATAMIENTOS', 'OPINIONES', 'UBICACIÓN Y CITA'],
    eyebrow: 'ESPECIALISTA EN MEDICINA INTERNA · MEDICINA ESTÉTICA CON EVIDENCIA',
    location: 'BARCELONA · SARRIÀ-SANT GERVASI',
    badge1: 'Carrer de Balmes, 194 · Sarrià-Sant Gervasi', badge2: 'Consulta médica privada · Be Clinics', badge3: '5,0 · Valoraciones verificadas en Google',
    subtitle: 'Resultados naturales, sin perder tu esencia · Dra. Daniela Soledad Rodríguez',
    book: 'Reservar valoración médica', explore: 'Conocer tratamientos',
    aboutEyebrow: 'SOBRE LA DOCTORA · DIRECCIÓN MÉDICA', aboutTitle: 'Áurea es el punto de encuentro entre el rigor médico y la armonía natural.',
    aboutBody: 'Bajo mi dirección como especialista en Medicina Interna, entendemos la estética como una extensión de la salud, donde cada tratamiento nace de la evidencia científica y el respeto absoluto a tu identidad. Redefinimos la belleza consciente: una que no transforma, sino que regenera y perdura.',
    strengths: [['Especialista en Medicina Interna', 'Visión integral de tu salud y envejecimiento celular.'], ['Rejuvenecimiento regenerativo', 'Protocolos que estimulan tu propio colágeno sin artificialidad.'], ['Escucha activa en Be Clinics', 'Diagnóstico médico riguroso a 5 min de FGC Gràcia.']],
    treatmentEyebrow: 'CUIDADO MÉDICO PERSONALIZADO', treatmentTitle: 'Protocolos con propósito.', treatmentDesc: 'Una valoración médica individual es el primer paso. Juntas elegimos lo que tiene sentido para ti.', more: 'Ver detalles médicos', consult: 'Consultar este protocolo',
    reviewsEye: 'PALABRAS DE NUESTRAS PACIENTES', reviewsTitle: 'La confianza también forma parte del tratamiento.', verified: 'PACIENTE VERIFICADA', average: 'VALORACIÓN MEDIA',
    contactEyebrow: 'TU PRIMER PASO', contactTitle: 'Una conversación, sin compromiso.', contactText: 'Cuéntanos qué te gustaría mejorar. Te responderemos personalmente y sin compromiso.',
    place: 'ESPACIO MÉDICO', address: 'DIRECCIÓN', hours: 'ATENCIÓN', phone: 'TELÉFONO / WHATSAPP', email: 'EMAIL', hoursValue: 'Consulta privada con cita previa · Martes 16:00–20:30', map: 'Abrir ubicación en Google Maps',
    name: 'Nombre completo', telephone: 'Teléfono / WhatsApp', interest: '¿Qué te gustaría mejorar?', message: 'Mensaje opcional', submit: 'Solicitar valoración médica', doctoralia: 'También disponible en Doctoralia', sent: 'Tu mensaje está listo en WhatsApp.',
    footerLine: 'Belleza que respira · Medicina estética con evidencia', privacy: 'Política de privacidad',
    detailsLabel: 'PROTOCOLO MÉDICO', close: 'Cerrar',
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen || activeTreatment !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen, activeTreatment])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
        setActiveTreatment(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const message = `${en ? 'Hello, I would like to book a medical consultation.' : 'Hola, me gustaría reservar una valoración médica.'}\n${en ? 'Name' : 'Nombre'}: ${form.get('name')}\n${en ? 'Phone' : 'Teléfono'}: ${form.get('phone')}\n${en ? 'I would like to improve' : 'Me gustaría mejorar'}: ${form.get('interest')}\n${form.get('message') ? `Mensaje: ${form.get('message')}` : ''}`
    setSent(true)
    window.open(`https://wa.me/34613027529?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  const links = ['#inicio', '#filosofia', '#enfoque', '#tratamientos', '#opiniones', '#cita']
  const heroImage = assets.hero

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
        <a href="#inicio" aria-label="AUREA — inicio" className="brand-link"><img src={assets.logo} alt="AUREA" className={`brand-logo ${scrolled ? 'brand-logo-dark' : ''}`} /></a>
        <div className="header-actions">
          <div className="language-toggle" aria-label="Language selector">
            <button type="button" onClick={() => setLanguage('ES')} aria-pressed={!en} className={!en ? 'language-active' : ''}>ES</button><span aria-hidden="true">/</span><button type="button" onClick={() => setLanguage('EN')} aria-pressed={en} className={en ? 'language-active' : ''}>EN</button>
          </div>
          <button className="menu-trigger" type="button" onClick={() => setDrawerOpen(true)} aria-label={en ? 'Open menu' : 'Abrir menú'}><Menu size={18} strokeWidth={1.5} /><span>MENU</span></button>
        </div>
      </header>

      <section id="inicio" className="hero-section">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-topline"><p>{copy.eyebrow}</p><p>{copy.location}</p></div>
        <div className="hero-glow" aria-hidden="true" />
        <img src={heroImage} alt={en ? 'Dr Daniela Rodríguez, specialist in aesthetic medicine' : 'Dra. Daniela Rodríguez, especialista en medicina estética'} className="hero-doctor" />
        <div className="hero-copy">
          <div className="hero-title" aria-label={en ? 'Quiet aesthetic medicine' : 'Medicina estética silenciosa'}><span>{en ? 'QUIET' : 'MEDICINA'}</span><span>{en ? 'AESTHETIC' : 'ESTÉTICA'}</span><span className="hero-title-italic">{en ? 'MEDICINE' : 'SILENCIOSA'}</span></div>
          <p className="hero-subtitle">{copy.subtitle}</p>
        </div>
        <div className="hero-badges">
          <div className="hero-badge"><MapPin /><span>{copy.badge1}</span></div>
          <div className="hero-badge"><ShieldCheck /><span>{copy.badge2}</span></div>
          <div className="hero-badge review-badge"><span className="badge-stars">★★★★★</span><span>{copy.badge3}</span></div>
        </div>
        <div className="hero-cta"><a href="#cita" className="button button-sage">{copy.book}<ArrowUpRight /></a><a href="#tratamientos" className="button button-glass">{copy.explore}<ArrowDown /></a></div>
        <div className="hero-side-note">MEDICINA CONSCIENTE <span>·</span> BARCELONA</div>
        <span className="hero-index">41°24&apos; N — 2°09&apos; E</span>
      </section>

      <div id="enfoque" className="marquee" aria-label={en ? 'Treatments and concerns' : 'Tratamientos y motivos de consulta'}><div className="marquee-track">{[...concerns, ...concerns, ...concerns].map((item, index) => <span key={`${item}-${index}`}>{en ? concernsEn[index % concerns.length] : item}<i>✦</i></span>)}</div></div>

      <section id="filosofia" className="about-section section-pad">
        <div className="about-layout">
          <motion.div className="about-image-wrap" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8 }}>
            <div className="portrait-frame"><img src={assets.about} alt={en ? 'Dr Daniela Rodríguez in her medical practice' : 'Dra. Daniela Rodríguez en su consulta médica'} /></div>
            <span className="portrait-caption">DRA. DANIELA RODRÍGUEZ <span>·</span> AUREA</span>
            <span className="portrait-number">01 / 03</span>
          </motion.div>
          <motion.div className="about-copy" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8, delay: .12 }}>
            <p className="eyebrow">{copy.aboutEyebrow}</p><h2>{copy.aboutTitle}</h2><p className="body-copy">{copy.aboutBody}</p>
            <div className="authority-list">{copy.strengths.map(([title, desc], index) => <div className="authority-item" key={title}><span className="authority-icon">{index === 0 ? <ShieldCheck /> : index === 1 ? <Sparkles /> : <MessageCircle />}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="authority-count">0{index + 1}</span></div>)}</div>
            <a className="text-link" href="#cita">{en ? 'Meet the doctor' : 'Conoce a la doctora'} <ArrowRight /></a>
          </motion.div>
        </div>
        <p className="manifesto">“La belleza no se impone. <em>Se acompaña.</em>”</p>
      </section>

      <section id="tratamientos" className="treatments-section section-pad">
        <div className="section-heading"><div><p className="eyebrow">{copy.treatmentEyebrow}</p><h2>{copy.treatmentTitle}</h2></div><p className="section-intro">{copy.treatmentDesc}</p></div>
        <div className="treatment-grid">{treatments.map((treatment, index) => <motion.article className="treatment-card" key={treatment.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55, delay: index * .06 }}>
          <div className="treatment-card-top"><span>{treatment.number} / 06</span><span>{treatment.tag}</span></div><div className="treatment-symbol" aria-hidden="true">{index === 0 ? '◌' : index === 1 ? '✳' : index === 2 ? '⌁' : index === 3 ? '◡' : index === 4 ? '◍' : '⊹'}</div>
          <h3>{en ? treatment.en : treatment.title}</h3><p>{en ? treatment.copyEn : treatment.copy}</p>
          <button className="card-link" type="button" onClick={() => setActiveTreatment(index)}>{copy.more}<span>+</span></button>
        </motion.article>)}</div>
        <div className="treatment-footnote"><span>{en ? 'Every face tells its own story.' : 'Cada rostro cuenta su propia historia.'}</span><a href="#cita">{en ? 'Let’s talk about yours' : 'Hablemos de la tuya'} <ArrowUpRight /></a></div>
      </section>

      <section id="opiniones" className="reviews-section section-pad">
        <div className="reviews-header"><p className="eyebrow">{copy.reviewsEye}</p><h2>{copy.reviewsTitle}</h2><div className="rating-summary"><span className="rating-stars">★★★★★</span><strong>5,0</strong><span>{copy.average}</span></div></div>
        <div className="reviews-grid">{reviews.map((review, index) => <motion.article className="review-card" key={review.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .5, delay: index * .1 }}><div className="review-top"><span className="rating-stars">★★★★★</span><span><Check /> {copy.verified}</span></div><blockquote>“{en ? review.en : review.text}”</blockquote><div className="review-author"><span>{review.name.charAt(0)}</span><div><strong>{review.name}</strong><small>{en ? 'AUREA patient' : 'Paciente AUREA'}</small></div></div></motion.article>)}</div>
        <p className="reviews-source">{en ? 'Shared with the consent of our patients.' : 'Compartidas con el consentimiento de nuestras pacientes.'}</p>
      </section>

      <section id="cita" className="contact-section section-pad">
        <div className="contact-heading"><p className="eyebrow">{copy.contactEyebrow}</p><h2>{copy.contactTitle}</h2><p>{copy.contactText}</p><a className="doctoralia-link" href="https://www.doctoralia.es/" target="_blank" rel="noreferrer">{copy.doctoralia} <ArrowUpRight /></a></div>
        <div className="contact-layout">
          <div className="contact-details">
            <div className="detail-row"><span>{copy.place}</span><strong>AUREA · {en ? 'Dr Daniela Rodríguez' : 'Dra. Daniela Rodríguez'}<br /><small>{en ? 'at Be Clinics' : 'en Be Clinics'}</small></strong></div>
            <div className="detail-row"><span>{copy.address}</span><strong>Carrer de Balmes, 194<br />Sarrià-Sant Gervasi, 08006 Barcelona<small>{en ? '5 minutes on foot from FGC Gràcia' : 'A 5 minutos a pie de FGC Gràcia'}</small></strong></div>
            <div className="detail-row"><span>{copy.hours}</span><strong>{copy.hoursValue}</strong></div>
            <div className="detail-row"><span>{copy.phone}</span><a href="https://wa.me/34613027529" target="_blank" rel="noreferrer">+34 613 02 75 29 <ArrowUpRight /></a></div>
            <div className="detail-row"><span>{copy.email}</span><a href="mailto:danielarodz@gmail.com">danielarodz@gmail.com <ArrowUpRight /></a></div>
            <a className="map-link" href="https://maps.google.com/?q=Carrer+de+Balmes+194,+Barcelona" target="_blank" rel="noreferrer"><MapPin />{copy.map}<ArrowUpRight /></a>
          </div>
          <form className="booking-form" onSubmit={handleBooking}>
            <div className="form-heading"><span>{en ? 'AUREA / CONSULTATION' : 'AUREA / VALORACIÓN'}</span><span><Clock3 /> {en ? 'Response within 24h' : 'Respuesta en 24 h'}</span></div>
            <label>{copy.name}<input name="name" autoComplete="name" required placeholder={en ? 'Your name' : 'Tu nombre'} /></label>
            <label>{copy.telephone}<input name="phone" autoComplete="tel" inputMode="tel" required placeholder="+34 600 000 000" /></label>
            <label>{copy.interest}<select name="interest" defaultValue="" required><option value="" disabled>{en ? 'Choose an area' : 'Elige una opción'}</option>{treatments.map((t) => <option key={t.number} value={en ? t.en : t.title}>{en ? t.en : t.title}</option>)}</select><ChevronDown className="select-chevron" /></label>
            <label>{copy.message}<textarea name="message" rows={2} placeholder={en ? 'Tell us a little more…' : 'Cuéntanos un poco más…'} /></label>
            <button className="button button-sage form-submit" type="submit">{copy.submit}<ArrowUpRight /></button>
            {sent && <p className="form-success" role="status"><Check />{copy.sent}</p>}
            <p className="form-note">{en ? 'By submitting, WhatsApp opens with your message ready to send.' : 'Al continuar, se abrirá WhatsApp con tu mensaje preparado.'}</p>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand"><img src={assets.logo} alt="AUREA" /><p>{copy.footerLine}</p></div><div className="footer-contact"><a href="https://maps.google.com/?q=Carrer+de+Balmes+194,+Barcelona">Carrer de Balmes 194, Barcelona <ArrowUpRight /></a><a href="tel:+34613027529">+34 613 02 75 29</a><a href="mailto:danielarodz@gmail.com">danielarodz@gmail.com</a></div><div className="footer-social"><a href="https://www.instagram.com/dradanielarodz/" target="_blank" rel="noreferrer"><Camera /> @dradanielarodz <ArrowUpRight /></a><a href="mailto:danielarodz@gmail.com?subject=Pol%C3%ADtica%20de%20privacidad">{copy.privacy}</a></div></div>
        <div className="footer-bottom"><span>© 2026 AUREA · {en ? 'Dr Daniela Soledad Rodríguez' : 'Dra. Daniela Soledad Rodríguez'}</span><span>BARCELONA <i>✦</i> MEDICINA CONSCIENTE</span></div>
      </footer>

      <a className="floating-whatsapp" href="https://wa.me/34613027529" target="_blank" rel="noreferrer" aria-label={en ? 'Contact AUREA on WhatsApp' : 'Contactar con AUREA por WhatsApp'}><MessageCircle /><span>{en ? 'Book a visit' : 'Pide tu cita'}</span></a>

      <AnimatePresence>{drawerOpen && <><motion.button className="drawer-backdrop" aria-label={en ? 'Close menu' : 'Cerrar menú'} onClick={() => setDrawerOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.aside className="nav-drawer" role="dialog" aria-modal="true" aria-label={en ? 'Main navigation' : 'Navegación principal'} initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }}><div className="drawer-top"><img src={assets.logo} alt="AUREA" /><button type="button" onClick={() => setDrawerOpen(false)} aria-label={copy.close}><X /></button></div><p className="eyebrow">AUREA · BARCELONA</p><nav>{copy.nav.map((item, index) => <a href={links[index]} key={item} onClick={() => setDrawerOpen(false)}><span>0{index + 1}</span>{item}<ArrowUpRight /></a>)}</nav><div className="drawer-bottom"><p><MapPin /> Carrer de Balmes, 194<br /><span>Be Clinics · Barcelona</span></p><a className="button button-sage" href="https://wa.me/34613027529" target="_blank" rel="noreferrer">{en ? 'Book via WhatsApp' : 'Reservar por WhatsApp'} <ArrowUpRight /></a><a className="doctoralia-link" href="https://www.doctoralia.es/" target="_blank" rel="noreferrer">{en ? 'Book on Doctoralia' : 'Reservar en Doctoralia'} ↗</a></div></motion.aside></>}</AnimatePresence>

      <AnimatePresence>{activeTreatment !== null && <><motion.button className="modal-backdrop" aria-label={copy.close} onClick={() => setActiveTreatment(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.div className="treatment-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: .98 }}><div className="modal-top"><span>{copy.detailsLabel} · {treatments[activeTreatment].number}</span><button type="button" onClick={() => setActiveTreatment(null)} aria-label={copy.close}><X /></button></div><span className="modal-tag">{treatments[activeTreatment].tag}</span><h2 id="modal-title">{en ? treatments[activeTreatment].en : treatments[activeTreatment].title}</h2><p>{en ? treatments[activeTreatment].copyEn : treatments[activeTreatment].copy}</p><p className="modal-caveat">{en ? 'Treatment suitability is determined after a personal medical consultation. Results and recommendations vary from person to person.' : 'La indicación se determina tras una valoración médica personal. Los resultados y las recomendaciones son individuales.'}</p><a className="button button-sage" href={`https://wa.me/34613027529?text=${encodeURIComponent(`${en ? 'I would like to ask about: ' : 'Me gustaría consultar sobre: '}${en ? treatments[activeTreatment].en : treatments[activeTreatment].title}`)}`} target="_blank" rel="noreferrer" onClick={() => setActiveTreatment(null)}>{copy.consult}<ArrowUpRight /></a></motion.div></>}</AnimatePresence>
    </main>
  )
}
