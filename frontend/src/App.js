import { useEffect, useMemo, useRef, useState } from "react";
import "@/App.css";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, CalendarHeart, Camera, ChevronLeft, ChevronRight, Clock3, Heart, MapPin, Music2, Navigation, Pause, Quote, Send, Sparkles, X } from "lucide-react";

const RSVP_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeGmfrM_MqM87Ra6o7bc4YKt9Eertrg0eyjXWM2tJgjId_f6g/viewform?usp=header";
const firstPhoto = "/images/first-photo.jpg";

const logoUrl = "/images/logo.jpg";
const artworkUrl = "/images/hero-artwork.jpg";
const SONG_URL = "/audio/jashn-e-bahaaraa-flute.mp3";
const urlParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
const showRituals = urlParams?.get("rituals") !== "false";

const rituals = [
  { date: "28 JAN", title: "Ring Ceremony", note: "6:30 PM · Trishul Kala Bhavan, Davangere", icon: "sparkle" },
  { date: "29 JAN", title: "Phool", note: "9:00 AM · At home", icon: "heart" },
  { date: "29 JAN", title: "Paath", note: "3:30 PM · At home", icon: "heart" },
  { date: "29 JAN", title: "Geet", note: "5:00 PM · Daivik Banquet Hall", icon: "sparkle" },
];

const familyGroups = [
  { title: "Heartfelt welcome by", names: ["RameshKumar Javanmal", "VinodKumar Javanmal"] },
  { title: "Cordially invited by", names: ["Usha RameshKumar", "Vanita VinodKumar", "Meena LalitKumarji", "Nalini Sanjayji", "Harsha Rajkumarji"] },
  { title: "Cheerfully invited by", names: ["Sheetal Harshadji", "Snehal Rohitji", "Sayyam Monika", "Dia"] },
  { title: "Welcome by", names: ["Mohanlal", "Narendrakumar", "Kishorekumar", "Kumarpal", "Mahipal", "Jeetendra", "Hemanth", "Jeetandra", "Rajiv", "Preetam", "Deepak", "Darshan", "Ketan", "Prish", "Parv", "Viraj", "and Entire Nimbajiya Family"] },
  { title: "Special invitation from", names: ["Ruvee"] },
  { title: "Nanihaal", names: ["Sanghvi Sha. Onkarmal Bhagwanji Rathod, Gokak"] },
];

const schedule = [
  { date: "01 FEB", title: "Arrival", note: "Welcoming our favourite people · Belagavi", icon: "pin" },
  { date: "01 FEB", title: "Sundowner Sangeet", note: "5:30 PM onwards · An evening of music and dance", icon: "sparkle" },
  { date: "02 FEB", title: "Carnival & Brunch Party", note: "10:00 AM onwards · Games, laughter and long tables", icon: "heart" },
  { date: "02 FEB", title: "Kundan ki Baraat", note: "3:00 PM · The groom arrives in style", icon: "sparkle" },
  { date: "02 FEB", title: "Varmala & Vows", note: "4:30 PM · Garlands exchanged, promises made", icon: "heart" },
  { date: "02 FEB", title: "Wedding · The Sacred Promise", note: "5:30 PM · Two souls, one blessing", icon: "heart" },
];

const storyMilestones = [
  { year: "2011", text: "— A meeting." },
  { year: "2015", text: "— A friendship." },
  { year: "2021", text: "— A love story." },
  { year: "2027", text: "— A forever." },
];

const blessings = [
  { side: "Nidhi's grandparents", names: ["Late Javanmal Galbaji", "Late Jhumarbai Javanmal Galbaji"] },
  { side: "Kundan's grandparents", names: ["Late Khumchand Perajmal", "Late Laxmi bai Khumchandji"] },
];

const proposalPhoto = "/images/proposal-era.jpg";

const photoSlots = [
  { label: "Our first photo", num: "01", src: firstPhoto },
  { label: "The proposal era", num: "02", src: proposalPhoto },
  { label: "Golden hour, golden us", num: "03", src: "/images/golden-hour.jpg" },
  { label: "Dancing into forever", num: "04", src: "/images/dancing-into-forever.jpg" },
  { label: "A favourite memory", num: "05", src: "/images/favourite-memory.jpg" },
];

const Reveal = ({ children, className = "", delay = 0 }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>
);

const Countdown = ({ className = "", testId = "wedding-countdown" }) => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const values = useMemo(() => {
    const diff = Math.max(0, new Date("2027-02-02T17:30:00+05:30").getTime() - now);
    return [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
  }, [now]);
  return (
    <div className={`countdown ${className}`} data-testid={testId}>
      {["days", "hours", "minutes", "seconds"].map((label, i) => (
        <div className="count-item" key={label} data-testid={`${testId}-${label}`}>
          <strong>{String(values[i]).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
};

const PhotoSlot = ({ label, num, className = "", testId, src, onClick }) => (
  <button type="button" className={`photo-placeholder ${className} ${src ? "has-photo" : ""}`} data-testid={testId} onClick={src ? onClick : undefined}>
    {src ? <img src={src} alt={label} /> : <Camera size={26} />}
    <span>{label}</span>
    {!src && <em>Photo coming soon</em>}
    <small>{num}</small>
  </button>
);

const GallerySwiper = ({ onOpen }) => {
  const [viewportRef, api] = useEmblaCarousel({ loop: true, align: "start" });
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!api) return undefined;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => { api.off("select", onSelect); };
  }, [api]);
  return (
    <div className="swiper" data-testid="gallery-swiper">
      <div className="swiper-viewport" ref={viewportRef}>
        <div className="swiper-track">
          {photoSlots.map((slot, i) => (
            <div className="swiper-slide" key={slot.num}>
              <PhotoSlot label={slot.label} num={slot.num} src={slot.src} testId={`gallery-placeholder-${i}`} onClick={() => onOpen(slot.src)} />
            </div>
          ))}
        </div>
      </div>
      <div className="swiper-controls">
        <button type="button" className="swiper-arrow" onClick={() => api?.scrollPrev()} aria-label="Previous photo" data-testid="gallery-prev-button"><ChevronLeft size={20} /></button>
        <div className="swiper-dots">
          {photoSlots.map((slot, i) => (
            <button type="button" key={slot.num} className={i === index ? "active" : ""} onClick={() => api?.scrollTo(i)} aria-label={`Go to photo ${i + 1}`} data-testid={`gallery-dot-${i}`} />
          ))}
        </div>
        <button type="button" className="swiper-arrow" onClick={() => api?.scrollNext()} aria-label="Next photo" data-testid="gallery-next-button"><ChevronRight size={20} /></button>
      </div>
    </div>
  );
};

const eventIcon = (kind) => (kind === "pin" ? <MapPin size={20} /> : kind === "sparkle" ? <Sparkles size={22} /> : <Heart size={20} />);

const Home = () => {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08 });
    let raf;
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [opened]);

  const playMusic = async () => {
    if (audioRef.current) {
      try { await audioRef.current.play(); setMusicOn(true); return; } catch { audioRef.current = null; }
    }
    const audio = new Audio(SONG_URL);
    audio.loop = true;
    audio.volume = 0.55;
    try {
      await audio.play();
      audioRef.current = audio;
      setMusicOn(true);
    } catch {
      audioRef.current = null;
      setMusicOn(false);
    }
  };

  const stopMusic = () => {
    audioRef.current?.pause();
    setMusicOn(false);
  };

  const toggleMusic = () => (musicOn ? stopMusic() : playMusic());

  const openCurtains = () => {
    setOpened(true);
    playMusic();
  };

  return (
    <main className="invitation" data-testid="wedding-invitation">
      <nav className="nav" style={{ visibility: opened ? "visible" : "hidden" }}>
        <a className="brand" href="#top" data-testid="brand-link">
          <img src={logoUrl} alt="Nidhi and Kundan logo" className="brand-logo" />
          <small>THE WEDDING OF</small>
        </a>
        <div className="nav-links">
          <a href="#story" data-testid="nav-story-link">Our story</a>
          {showRituals && <a href="#rituals" data-testid="nav-rituals-link">Rituals</a>}
          <a href="#details" data-testid="nav-details-link">The weekend</a>
        </div>
        <button className="music-button" onClick={toggleMusic} data-testid="music-toggle">
          {musicOn ? <Pause size={14} /> : <Music2 size={14} />} {musicOn ? "Playing" : "Sound"}
        </button>
      </nav>

      <section className="hero" id="top" data-testid="hero-section">
        <div className="hero-inner">
          <Reveal>
            <div className="blessing" data-testid="hero-blessing">
              <img src="/images/ganesh.png" alt="Shri Ganesh" className="ganesh-symbol" data-testid="ganesh-symbol" />
              <p>|| श्री महावीराय नमः ||</p>
              <p>|| श्री धर्मनाथाय नमः ||</p>
              <p>|| श्री सुपार्श्वनाथाय नमः ||</p>
              <p>||श्री भुआल माताजी नमः||</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="hero-artwork-frame" data-testid="hero-artwork">
              <img src={artworkUrl} alt="Nidhi and Kundan coffee couple artwork" />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="invite-line" data-testid="hero-invite-line">We cordially invite you to the wedding of</p>
          </Reveal>
          <Reveal delay={0.3}>
            <h1 className="couple-names" data-testid="couple-names">
              <span className="name-block"><b>Nidhi</b><i>D/O Vinod Kumar J<br />&amp; Vanita Vinod Kumar</i></span>
              <span className="ampersand">&amp;</span>
              <span className="name-block"><b>Kundan</b><i>S/O Dinesh Kumar Jain<br />&amp; Harsha Dinesh Kumar</i></span>
            </h1>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="hero-date" data-testid="hero-date"><span>02</span><em>FEBRUARY 2027 · BELAGAVI</em></div>
          </Reveal>
          <Reveal delay={0.42}>
            <Countdown className="hero-countdown" testId="hero-countdown" />
          </Reveal>
          <Reveal delay={0.5}>
            <div className="blessings" data-testid="hero-blessings">
              <p className="blessings-title"><span className="nazar" role="img" aria-label="nazar" data-testid="nazar-emoji">🧿</span> With blessings from above</p>
              <div className="blessings-grid">
                {blessings.map((group) => (
                  <div className="blessing-group" key={group.side} data-testid={`blessing-${group.side.split("'")[0].toLowerCase()}`}>
                    <b>{group.side}</b>
                    {group.names.map((name) => <span key={name}>{name}</span>)}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="curtain-stage" data-testid="curtain-stage">
          <AnimatePresence>
            {!opened && (
              <>
                <motion.div key="curtain-left" className="curtain curtain-left" data-testid="curtain-left" exit={{ x: "-104%" }} transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }} />
                <motion.div key="curtain-right" className="curtain curtain-right" data-testid="curtain-right" exit={{ x: "104%" }} transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }} />
                <motion.div key="curtain-face" className="curtain-face" exit={{ opacity: 0 }} transition={{ duration: 0.9, delay: 0.15 }}>
                  <img src={logoUrl} alt="Nidhi and Kundan monogram" className="curtain-logo" data-testid="curtain-logo" />
                  <p className="curtain-kicker">The wedding of</p>
                  <p className="curtain-names">Nidhi <span>&amp;</span> Kundan</p>
                  <p className="curtain-date">02 · 02 · 2027</p>
                  <button className="open-button" onClick={openCurtains} data-testid="open-invitation-button">
                    <span>Open the invitation</span>
                  </button>
                  <p className="curtain-hint">with music <Music2 size={11} /></p>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </section>

      <div className="marquee" data-testid="editorial-marquee">
        <div>NIDHI <span>✦</span> KUNDAN <span>✦</span> 02 FEBRUARY 2027 <span>✦</span> NIDHI <span>✦</span> KUNDAN <span>✦</span> 02 FEBRUARY 2027 <span>✦</span> </div>
      </div>

      <section className="story section-grid" id="story">
        <Reveal className="section-kicker"><span>01</span><span>Our love story</span></Reveal>
        <Reveal className="story-copy" delay={0.1}>
          <p className="eyebrow"><Quote size={12} /> Our love story</p>
          <h2>Who said our <em>Hum Aapke Hain Koun</em> story would come true?</h2>
          <div className="milestones">
            {storyMilestones.map((milestone) => (
              <div className="milestone" key={milestone.year} data-testid={`milestone-${milestone.year}`}>
                <b>{milestone.year}</b>
                <p>{milestone.text}</p>
              </div>
            ))}
          </div>
          <p className="body-copy story-closing" data-testid="story-closing">Who says school love doesn't come true ? Ours did 🧿</p>
        </Reveal>
        <Reveal className="story-portrait" delay={0.2}>
          <PhotoSlot label="Our story, in pictures" num="K ♥ N" src="/images/story-portrait.jpg" testId="story-photo-placeholder" onClick={() => setLightbox("/images/story-portrait.jpg")} />
        </Reveal>
      </section>

      <section className="gallery-section">
        <Reveal>
          <p className="eyebrow">Little moments, forever kept</p>
          <h2>Frames from <em>our world</em></h2>
          <p className="gallery-note">Swipe through our frames — tap any one to see it up close.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <GallerySwiper onOpen={setLightbox} />
        </Reveal>
      </section>

      {showRituals && (
        <section className="weekend rituals section-grid" id="rituals" data-testid="rituals-section">
          <Reveal className="section-kicker"><span>✦</span><span>Pre-wedding rituals</span></Reveal>
          <Reveal className="weekend-head">
            <p className="eyebrow">Before the big day</p>
            <h2>Four rituals.<br /><em>Blessings to begin.</em></h2>
          </Reveal>
          <Reveal className="schedule-card" delay={0.15}>
            <div className="schedule-head"><span>28 — 29 JAN</span><span>Davangere</span></div>
            {rituals.map((item, i) => (
              <div className="event-row" key={item.title} data-testid={`ritual-row-${i}`}>
                <div className="event-time"><Clock3 size={15} /> {item.date}</div>
                <div><h3>{item.title}</h3><p>{item.note}</p></div>
                {eventIcon(item.icon)}
              </div>
            ))}
          </Reveal>
        </section>
      )}

      <section className="weekend section-grid" id="details">
        <Reveal className="section-kicker"><span>02</span><span>The weekend</span></Reveal>
        <Reveal className="weekend-head">
          <p className="eyebrow">Save these dates</p>
          <h2>Six moments.<br /><em>One sacred promise.</em></h2>
          <Countdown />
        </Reveal>
        <Reveal className="schedule-card" delay={0.15}>
          <div className="schedule-head"><span>01 — 02 FEB</span><span>Belagavi</span></div>
          {schedule.map((item, i) => (
            <div className="event-row" key={`${item.title}-${i}`} data-testid={`event-row-${i}`}>
              <div className="event-time"><Clock3 size={15} /> {item.date}</div>
              <div><h3>{item.title}</h3><p>{item.note}</p></div>
              {eventIcon(item.icon)}
            </div>
          ))}
        </Reveal>
      </section>

      <section className="travel section-grid">
        <Reveal className="section-kicker"><span>03</span><span>Find your way</span></Reveal>
        <Reveal className="travel-copy">
          <p className="eyebrow">Travel &amp; stay</p>
          <h2>Meet us where<br /><em>the magic happens.</em></h2>
          <p className="body-copy">Fairfield by Marriott Belagavi<br />Gogte Plaza, Belagavi, Karnataka</p>
          <div className="travel-actions">
            <a href="https://maps.google.com/?q=Fairfield+by+Marriott+Belagavi" target="_blank" rel="noreferrer" className="outline-button" data-testid="directions-button"><Navigation size={15} /> Get directions</a>
          </div>
        </Reveal>
        <Reveal className="map-card" delay={0.2}>
          <div className="map-art"><MapPin size={28} /><span>Fairfield<br />by Marriott</span></div>
          <div className="map-label"><MapPin size={14} /> Belagavi, Karnataka</div>
        </Reveal>
      </section>

      <section className="family-section" data-testid="family-section">
        <Reveal>
          <p className="eyebrow">With love from our families</p>
          <h2>Awaiting your <em>gracious presence</em></h2>
        </Reveal>
        <div className="family-groups">
          {familyGroups.map((group, i) => (
            <Reveal className="family-group" key={group.title} delay={i * 0.06}>
              <b>{group.title}</b>
              <p data-testid={`family-group-${i}`}>{group.names.join(" · ").replace(" · and ", " and ")}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="rsvp-section" id="rsvp">
        <Reveal className="rsvp-intro">
          <p className="eyebrow"><CalendarHeart size={13} /> 04 · Your seat is waiting</p>
          <h2>Will you join<br /><em>our forever?</em></h2>
          <p>Kindly respond by 01 January 2027.</p>
        </Reveal>
        <Reveal className="rsvp-form-wrap" delay={0.15}>
          <div className="rsvp-card" data-testid="rsvp-card">
            <Heart size={26} />
            <h3>Let us know you're coming</h3>
            <p>Tap below to fill a short RSVP form — your name, whether you'll join us, and the number of guests.</p>
            <a href={RSVP_FORM_URL} target="_blank" rel="noreferrer" className="rsvp-button" data-testid="rsvp-button">RSVP now <Send size={16} /></a>
          </div>
        </Reveal>
      </section>

      <footer>
        <img src={logoUrl} alt="Nidhi and Kundan logo" />
        <p>With love, Nidhi &amp; Kundan</p>
        <span>02 · 02 · 2027</span>
      </footer>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} data-testid="gallery-lightbox">
          <button onClick={() => setLightbox(null)} data-testid="gallery-close-button"><X /></button>
          <img src={lightbox} alt="Expanded wedding memory" />
        </div>
      )}
    </main>
  );
};

function App() { return <Home />; }

export default App;
