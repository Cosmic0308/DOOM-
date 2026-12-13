/* ==========================================================================
   AVENGERS: DOOMSDAY (INDIA PREMIERE — DEC 17, 2026)
   Strict Faction Isolation, Trailer Team Rosters, Posters & Name-Only Pass
   ========================================================================== */

(() => {
  // India theatrical release lock: December 17, 2026 00:00:00 IST (+05:30)
  const INDIA_RELEASE_UTC_MS = Date.parse('2026-12-17T00:00:00+05:30');
  const WINDOW_START_UTC_MS = Date.parse('2026-01-01T00:00:00+05:30');

  const FACTIONS = {
    doom: {
      key: 'doom',
      navLabel: 'DOCTOR DOOM',
      universeTag: 'EARTH-DOOM // LATVERIA SOVEREIGN DECREE',
      heading: 'ALL REALITIES BOW TO DOOM',
      subtitle: 'In theatres across India <strong>December 17, 2026</strong> — one full day ahead of the December 18, 2026 US release.',
      featureKicker: 'LATVERIAN SOVEREIGN DECREE & INCURSION DOSSIER',
      featureTitle: 'TEAM MEMBERS & SOVEREIGN COMMAND',
      spotlight: {
        role: 'SOVEREIGN RULER // LATVERIA',
        name: 'Victor von Doom / Doctor Doom',
        bio: 'Sovereign monarch of Latveria uniting arcane mastery, technological supremacy, and ironclad statecraft as universes collide.',
        image: 'assets/doom-victor-von-doom.jpg',
        alt: 'Victor von Doom / Doctor Doom'
      },
      passKicker: 'LATVERIAN SOVEREIGN DECREE // NAME-DRIVEN',
      passHeading: 'FORGE YOUR GOTHIC DOOM PASS',
      passTitle: 'SOVEREIGN INCURSION PASS',
      passCode: 'LTV-001 // DOOM',
      primary: '#10b981',
      bright: '#34d399',
      darkCard: '#05140d',
      accentRgb: [16, 185, 129],
      roster: [
        {
          role: 'SOVEREIGN RULER // ARMOR & SORCERY',
          name: 'Victor von Doom / Doctor Doom',
          desc: 'Supreme ruler of Latveria commanding steel armor, arcane discipline, and multiversal ambition across colliding realities.',
          image: 'assets/doom-victor-von-doom.jpg',
          alt: 'Victor von Doom / Doctor Doom'
        },
        {
          role: 'ROYAL GUARD // LATVERIAN VANGUARD',
          name: 'Latverian Sovereign Guard',
          desc: 'Armored citadel defenders enforcing sovereign decree across Latverian domains.',
          image: 'assets/doom-royal-guard.jpg',
          alt: 'Latverian Sovereign Guard'
        },
        {
          role: 'ARCANE SANCTUM // MYSTIC ORDER',
          name: 'Latverian Mystic Artificers',
          desc: 'Scholars and wardens binding eldritch energy with high-voltage Latverian engineering.',
          image: 'assets/doom-mystic-order.jpg',
          alt: 'Latverian Mystic Artificers'
        }
      ],
      gallery: [
        {
          era: 'POSTER SPOTLIGHT // LATVERIA THRONE',
          title: 'Sovereign Mantle & Iron Mask',
          desc: 'Emerald cloak, forged steel mask, and gothic spire silhouette.',
          image: 'assets/poster-doom-throne.jpg',
          alt: 'Doctor Doom poster spotlight'
        },
        {
          era: 'POSTER SPOTLIGHT // RIFT CONVERGENCE',
          title: 'Colliding Realities Key Art',
          desc: 'Fractured horizons and sovereign green energy across the incursion.',
          image: 'assets/poster-doom-rift.jpg',
          alt: 'Doctor Doom incursion key art'
        },
        {
          era: 'PROMO STILL // CITADEL SANCTUM',
          title: 'Arcane & Tech Forge',
          desc: 'High-contrast emerald and obsidian visual study for Latveria.',
          image: 'assets/promo-doom-citadel.jpg',
          alt: 'Latveria citadel promo still'
        }
      ]
    },

    avengers: {
      key: 'avengers',
      navLabel: 'AVENGERS',
      universeTag: 'EARTH-616 // TACTICAL INCURSION RESPONSE',
      heading: 'ASSEMBLE AGAINST THE INCURSION',
      subtitle: 'In theatres across India <strong>December 17, 2026</strong> — Earth-616 strike response across premium Indian screens.',
      featureKicker: 'EARTH-616 INCURSION ROSTER',
      featureTitle: 'AVENGERS & ALLIES STRIKE ROSTER',
      spotlight: {
        role: 'TEAM LEADER // VIBRANIUM SHIELD & WINGS',
        name: 'Sam Wilson / Captain America',
        bio: 'Leads the modern Avengers strike response with vibranium shield precision and aerial tactical coordination.',
        image: 'assets/avengers-sam-wilson.jpg',
        alt: 'Sam Wilson Captain America'
      },
      passKicker: 'EARTH-616 TACTICAL CLEARANCE // NAME-DRIVEN',
      passHeading: 'FORGE YOUR AVENGERS STRIKE PASS',
      passTitle: 'EARTH-616 STRIKE PASS',
      passCode: 'AV-616 // STRIKE',
      primary: '#38bdf8',
      bright: '#7dd3fc',
      darkCard: '#081224',
      accentRgb: [56, 189, 248],
      roster: [
        {
          role: 'TEAM LEADER // VIBRANIUM & FLIGHT',
          name: 'Sam Wilson / Captain America',
          desc: 'Shield strategist and winged vanguard coordinating Earth-616 defense against multiversal threats.',
          image: 'assets/avengers-sam-wilson.jpg',
          alt: 'Sam Wilson Captain America'
        },
        {
          role: 'VETERAN SUPER SOLDIER',
          name: 'Steve Rogers',
          desc: 'Veteran super soldier returning to the fold as timelines fracture and converge.',
          image: 'assets/avengers-steve-rogers.jpg',
          alt: 'Steve Rogers'
        },
        {
          role: 'ASGARDIAN THUNDER // FOUNDING AVENGER',
          name: 'Thor',
          desc: 'Founding Avenger returning with heavy storm-forged power for multiversal battle.',
          image: 'assets/avengers-thor.jpg',
          alt: 'Thor'
        },
        {
          role: 'QUANTUM & SIZE-SHIFTING OPERATIVE',
          name: 'Scott Lang / Ant-Man',
          desc: 'Veteran incursion responder experienced in quantum mechanics and high-stakes scale shifts.',
          image: 'assets/avengers-ant-man.jpg',
          alt: 'Scott Lang Ant-Man'
        },
        {
          role: 'NEW AVENGERS STRIKER // COVERT OPS',
          name: 'Yelena Belova',
          desc: 'Precision close-quarters operative and core member of the New Avengers lineup.',
          image: 'assets/avengers-yelena.jpg',
          alt: 'Yelena Belova'
        },
        {
          role: 'TEN RINGS MARTIAL VANGUARD',
          name: 'Shang-Chi',
          desc: 'Master martial artist wielding ancient rings of power in dimensional combat.',
          image: 'assets/avengers-shang-chi.jpg',
          alt: 'Shang-Chi'
        },
        {
          role: 'TIMELINE & MULTIVERSE WARDEN',
          name: 'Loki',
          desc: 'God of stories and multiversal figure intertwined with timeline survival.',
          image: 'assets/avengers-loki.jpg',
          alt: 'Loki'
        },
        {
          role: 'WAKANDAN PROTECTOR // BLACK PANTHER',
          name: 'Shuri',
          desc: 'Wakandan ruler and scientist stepping forward to defend against incursion threats.',
          image: 'assets/avengers-shuri.jpg',
          alt: 'Shuri Black Panther'
        }
      ],
      gallery: [
        {
          era: 'POSTER SPOTLIGHT // EARTH-616',
          title: 'Avengers Theatrical Key Art',
          desc: 'Tactical cobalt-and-steel composition for the December 17 India premiere.',
          image: 'assets/poster-avengers-main.jpg',
          alt: 'Avengers Doomsday main poster'
        },
        {
          era: 'POSTER SPOTLIGHT // STRIKE LINEUP',
          title: 'Earth-616 Ensemble Banner',
          desc: 'Widescreen strike formation prepared for IMAX 3D and Dolby Cinema 3D.',
          image: 'assets/poster-avengers-banner.jpg',
          alt: 'Avengers ensemble banner'
        },
        {
          era: 'PROMO STILL // TACTICAL HUD',
          title: 'Incursion Command Frame',
          desc: 'Precision telemetry and strike coordination visual study.',
          image: 'assets/promo-avengers-hud.jpg',
          alt: 'Avengers tactical promo still'
        }
      ]
    },

    xmen: {
      key: 'xmen',
      navLabel: 'X-MEN',
      universeTag: 'EARTH-10005 // MUTANT BREACH & SENTINEL ALERT',
      heading: 'MUTANT BREACH ACROSS EARTH-10005',
      subtitle: 'In theatres across India <strong>December 17, 2026</strong> — X-Men strike team mobilization and Sentinel status.',
      featureKicker: 'EARTH-10005 MUTANT TELEMETRY',
      featureTitle: 'X-MEN STRIKE TEAM & SENTINEL STATUS',
      spotlight: {
        role: 'FIELD LEADER // OPTIC BLASTS',
        name: 'Cyclops (Scott Summers)',
        desc: 'Tactical field commander of the X-Men projecting high-energy ruby-quartz optic beams across the breach.',
        image: 'assets/xmen-cyclops.jpg',
        alt: 'Cyclops'
      },
      passKicker: 'EARTH-10005 MUTANT ACCESS // NAME-DRIVEN',
      passHeading: 'FORGE YOUR X-MEN BREACH PASS',
      passTitle: 'X-MEN BREACH PASS',
      passCode: 'XM-10005 // BREACH',
      primary: '#f59e0b',
      bright: '#ef4444',
      darkCard: '#1a0e07',
      accentRgb: [245, 158, 11],
      roster: [
        {
          role: 'FIELD LEADER // OPTIC ENERGY',
          name: 'Cyclops (Scott Summers)',
          desc: 'Disciplined X-Men field leader rallying the strike team with optic blasts.',
          image: 'assets/xmen-cyclops.jpg',
          alt: 'Cyclops'
        },
        {
          role: 'TELEPATHIC FOUNDER // XAVIER SCHOOL',
          name: 'Professor X (Charles Xavier)',
          desc: 'Founder of Xavier’s School returning for Earth-10005 as mutant realities collide.',
          image: 'assets/xmen-professor-x.jpg',
          alt: 'Professor X'
        },
        {
          role: 'MAGNETIC FORCES // BROTHERHOOD & ALLIANCE',
          name: 'Magneto (Erik Lehnsherr)',
          desc: 'Master of magnetism standing alongside mutant forces during the incursion.',
          image: 'assets/xmen-magneto.jpg',
          alt: 'Magneto'
        },
        {
          role: 'MUTANT SCIENCE & AGILITY',
          name: 'Beast (Hank McCoy)',
          desc: 'Brilliant mutant scientist and longtime X-Men pillar bringing intellect and strength.',
          image: 'assets/xmen-beast.jpg',
          alt: 'Beast'
        },
        {
          role: 'BAMF TELEPORTATION // STRIKE RECON',
          name: 'Nightcrawler (Kurt Wagner)',
          desc: 'Acrobatic teleporting mutant combatant striking from shifting angles.',
          image: 'assets/xmen-nightcrawler.jpg',
          alt: 'Nightcrawler'
        },
        {
          role: 'SHAPESHIFTING INFILTRATOR',
          name: 'Mystique (Raven Darkholme)',
          desc: 'Versatile shapeshifting mutant operative in the X-Men strike lineup.',
          image: 'assets/xmen-mystique.jpg',
          alt: 'Mystique'
        },
        {
          role: 'KINETIC ENERGY SPECIALIST',
          name: 'Gambit (Remy LeBeau)',
          desc: 'Charges objects with kinetic energy for explosive tactical strikes.',
          image: 'assets/xmen-gambit.jpg',
          alt: 'Gambit'
        },
        {
          role: 'SENTINEL STATUS // AUTOMATED DEFENSE ALERT',
          name: 'Sentinel Threat Status',
          desc: 'Sentinel units and automated defense systems tracked under heightened multiversal alert.',
          image: 'assets/xmen-sentinel-alert.jpg',
          alt: 'Sentinel status alert'
        }
      ],
      gallery: [
        {
          era: 'POSTER SPOTLIGHT // EARTH-10005',
          title: 'X-Men Breach Poster',
          desc: 'Amber-and-crimson mutant strike visual for the India premiere.',
          image: 'assets/poster-xmen-breach.jpg',
          alt: 'X-Men Doomsday poster'
        },
        {
          era: 'POSTER SPOTLIGHT // SENTINEL GRID',
          title: 'Mutant Incursion Key Art',
          desc: 'High-tension ember streaks and kinetic strike framing.',
          image: 'assets/poster-xmen-embers.jpg',
          alt: 'X-Men ember poster'
        },
        {
          era: 'PROMO STILL // STRIKE ZONE',
          title: 'Earth-10005 Field Frame',
          desc: 'Mutant strike team mobilization promo still.',
          image: 'assets/promo-xmen-field.jpg',
          alt: 'X-Men field promo still'
        }
      ]
    },

    f4: {
      key: 'f4',
      navLabel: 'FANTASTIC FOUR',
      universeTag: 'EARTH-828 // RETRO-COSMIC RIFT TELEMETRY',
      heading: 'FIRST FAMILY IN THE COSMIC RIFT',
      subtitle: 'In theatres across India <strong>December 17, 2026</strong> — Earth-828 explorers crossing into the incursion.',
      featureKicker: 'EARTH-828 RIFT TELEMETRY',
      featureTitle: 'FANTASTIC FOUR RIFT TELEMETRY',
      spotlight: {
        role: 'SCIENTIFIC LEAD // ELASTICITY & RIFT MATH',
        name: 'Mister Fantastic (Reed Richards)',
        bio: 'Calculates dimensional curvature and incursion harmonics to chart a path across colliding Earths.',
        image: 'assets/f4-reed-richards.jpg',
        alt: 'Mister Fantastic Reed Richards'
      },
      passKicker: 'EARTH-828 ORBITAL CLEARANCE // NAME-DRIVEN',
      passHeading: 'FORGE YOUR FANTASTIC FOUR RIFT PASS',
      passTitle: 'EARTH-828 RIFT PASS',
      passCode: 'FF-828 // RIFT',
      primary: '#22d3ee',
      bright: '#f8fafc',
      darkCard: '#07162b',
      accentRgb: [34, 211, 238],
      roster: [
        {
          role: 'RIFT ARCHITECT // DIMENSIONAL SCIENCE',
          name: 'Mister Fantastic (Reed Richards)',
          desc: 'Maps spacetime distortions and incursion geometry to stabilize multiversal crossings.',
          image: 'assets/f4-reed-richards.jpg',
          alt: 'Mister Fantastic Reed Richards'
        },
        {
          role: 'FORCE FIELD & RIFT BARRIER',
          name: 'Invisible Woman (Sue Storm)',
          desc: 'Projects protective fields and stealth barriers capable of shielding against cosmic shockwaves.',
          image: 'assets/f4-sue-storm.jpg',
          alt: 'Invisible Woman Sue Storm'
        },
        {
          role: 'SOLAR & PLASMA IGNITION',
          name: 'Human Torch (Johnny Storm)',
          desc: 'High-velocity aerial striker harnessing intense thermal and cosmic plasma energy.',
          image: 'assets/f4-johnny-storm.jpg',
          alt: 'Human Torch Johnny Storm'
        },
        {
          role: 'SEISMIC & COSMIC ENDURANCE',
          name: 'The Thing (Ben Grimm)',
          desc: 'Unbreakable frontline anchor built to withstand extreme gravity and rift impact.',
          image: 'assets/f4-ben-grimm.jpg',
          alt: 'The Thing Ben Grimm'
        }
      ],
      gallery: [
        {
          era: 'POSTER SPOTLIGHT // EARTH-828',
          title: 'First Family Cosmic Poster',
          desc: 'Retro-futuristic cosmic blue-and-white visual for Earth-828.',
          image: 'assets/poster-f4-cosmic.jpg',
          alt: 'Fantastic Four Doomsday poster'
        },
        {
          era: 'POSTER SPOTLIGHT // DEEP SPACE RIFT',
          title: 'Orbital Incursion Key Art',
          desc: 'Starfield curvature and dimensional gateway framing.',
          image: 'assets/poster-f4-orbit.jpg',
          alt: 'Fantastic Four orbital poster'
        },
        {
          era: 'PROMO STILL // LAUNCH BAY',
          title: 'Earth-828 Flight Telemetry',
          desc: 'Retro-cosmic expedition still ahead of the December 17 release.',
          image: 'assets/promo-f4-flight.jpg',
          alt: 'Fantastic Four promo still'
        }
      ]
    }
  };

  const WEB_SECRET_PASS = {
    key: 'web96283',
    passTitle: 'EARTH-96283 WEB-LINE PASS',
    passCode: 'SPDR-96283 // SILK',
    primary: '#f43f5e',
    bright: '#fda4af',
    darkCard: '#1a070e',
    accentRgb: [244, 63, 94]
  };

  // State
  let currentFaction = 'doom';
  let spoilerShieldOn = true;
  let webPassEquipped = false;
  let webMoodActive = false;
  let audioCtx = null;
  let audioPlaying = false;
  let audioInterval = null;
  let keyBuffer = '';
  let lastPassName = '';

  // DOM refs
  const htmlEl = document.documentElement;
  const bodyEl = document.body;
  const factionBtns = Array.from(document.querySelectorAll('.faction-btn'));
  const heroEmblemStage = document.getElementById('hero-emblem-stage');
  const universeTagEl = document.getElementById('faction-universe-tag');
  const heroHeadingEl = document.getElementById('hero-heading');
  const heroSubtitleEl = document.getElementById('hero-subtitle');
  const featureKickerEl = document.getElementById('feature-kicker');
  const featureTitleEl = document.getElementById('feature-title');
  const spotlightImgEl = document.getElementById('character-spotlight-img');
  const spotlightRoleEl = document.getElementById('character-spotlight-role');
  const spotlightNameEl = document.getElementById('character-spotlight-name');
  const spotlightBioEl = document.getElementById('character-spotlight-bio');
  const featureDynamicEl = document.getElementById('faction-feature-dynamic');
  const galleryGridEl = document.getElementById('gallery-grid');
  const passKickerEl = document.getElementById('pass-kicker');
  const passHeadingEl = document.getElementById('pass-heading');
  const passNameInput = document.getElementById('pass-name-input');
  const passTiltStage = document.getElementById('pass-tilt-stage');
  const passCardPreview = document.getElementById('pass-card-preview');
  const passFoilSheen = document.getElementById('pass-foil-sheen');
  const passSvgHost = document.getElementById('pass-svg-host');
  const downloadPassBtn = document.getElementById('download-pass-btn');
  const exportCanvas = document.getElementById('export-canvas');
  const spoilerToggleBtn = document.getElementById('spoiler-toggle');
  const audioToggleBtn = document.getElementById('audio-toggle');
  const secretPanelEl = document.getElementById('secret-web-panel');
  const webEasterBtn = document.getElementById('web-easter-trigger');
  const toggleWebMoodBtn = document.getElementById('toggle-web-mood');
  const selectWebPassBtn = document.getElementById('select-web-pass');

  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function renderLocalImageHtml(src, alt, className = '') {
    if (!src) return '';
    return `<img src="${escapeXml(src)}" alt="${escapeXml(alt)}" class="${escapeXml(className)}" loading="lazy" onerror="this.parentElement.classList.add('img-missing'); this.remove();" />`;
  }

  function setSpotlight(item) {
    if (!item) return;
    const mediaBox = spotlightImgEl ? spotlightImgEl.parentElement : null;
    spotlightRoleEl.textContent = item.role || '';
    spotlightNameEl.textContent = item.name || '';
    spotlightBioEl.textContent = item.bio || item.desc || '';

    if (mediaBox && item.image) {
      mediaBox.classList.remove('img-missing');
      mediaBox.innerHTML = `<img id="character-spotlight-img" src="${escapeXml(item.image)}" alt="${escapeXml(item.alt || item.name || 'Character portrait')}" loading="lazy" onerror="this.parentElement.classList.add('img-missing'); this.remove();" />`;
    }
  }

  // =========================================================================
  // 1. INDIA DOOMSDAY CLOCK (DEC 17, 2026 00:00:00 IST)
  // =========================================================================
  function updateIndiaClock() {
    const now = Date.now();
    const diff = INDIA_RELEASE_UTC_MS - now;

    const totalSpan = Math.max(1, INDIA_RELEASE_UTC_MS - WINDOW_START_UTC_MS);
    const elapsed = Math.min(totalSpan, Math.max(0, now - WINDOW_START_UTC_MS));
    const pct = ((elapsed / totalSpan) * 100).toFixed(2);
    document.getElementById('convergence-pct').textContent = `${pct}%`;
    document.getElementById('convergence-fill').style.width = `${pct}%`;

    const statusEl = document.getElementById('clock-status');

    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent = '00';
      document.getElementById('cd-secs').textContent = '00';
      document.getElementById('cd-tenths').textContent = '0';
      statusEl.textContent = 'INCURSION LIVE IN INDIA';
      return;
    }

    const tenths = Math.floor((diff % 1000) / 100);
    const totalSecs = Math.floor(diff / 1000);
    const days = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
    document.getElementById('cd-tenths').textContent = String(tenths);
    statusEl.textContent = days < 7 ? 'FINAL CONVERGENCE' : 'INCURSION IMMINENT';
  }

  setInterval(updateIndiaClock, 100);
  updateIndiaClock();

  // =========================================================================
  // 2. FACTION EMBLEMS (INLINE SVG)
  // =========================================================================
  function getFactionEmblemSvg(factionKey) {
    if (factionKey === 'doom') {
      return `
      <svg viewBox="0 0 260 280" width="245" height="265" xmlns="http://www.w3.org/2000/svg" aria-label="Doctor Doom Mask, Hood and Twin Cloak Clasps">
        <defs>
          <radialGradient id="doomHoodGrad" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#0f3d28"/>
            <stop offset="70%" stop-color="#061d13"/>
            <stop offset="100%" stop-color="#020a06"/>
          </radialGradient>
          <linearGradient id="doomSteel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#94a3b8"/>
            <stop offset="45%" stop-color="#475569"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
          <filter id="doomEyeGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- Outer Cathedral Arch Aura -->
        <path d="M130 10 C205 28 242 98 245 255 L15 255 C18 98 55 28 130 10 Z"
              fill="url(#doomHoodGrad)" stroke="#10b981" stroke-width="2.5"/>
        <!-- Inner Hood Drape -->
        <path d="M130 28 C184 44 206 98 202 212 L130 232 L58 212 C54 98 76 44 130 28 Z"
              fill="#03110b" stroke="#34d399" stroke-width="1.5" stroke-opacity="0.6"/>
        <!-- Riveted Steel Mask Faceplate -->
        <path d="M84 88 L130 74 L176 88 L172 166 L130 198 L88 166 Z"
              fill="url(#doomSteel)" stroke="#cbd5e1" stroke-width="1.8"/>
        <!-- Brow Plate & Nose Ridge -->
        <path d="M84 104 L130 116 L176 104" fill="none" stroke="#0f172a" stroke-width="4"/>
        <line x1="130" y1="76" x2="130" y2="196" stroke="#1e293b" stroke-width="2.5"/>
        <!-- Glowing Emerald Eyes -->
        <polygon points="96,112 122,118 118,127 95,122" fill="#34d399" filter="url(#doomEyeGlow)"/>
        <polygon points="164,112 138,118 142,127 165,122" fill="#34d399" filter="url(#doomEyeGlow)"/>
        <!-- Mouth Grille Slots -->
        <g stroke="#090d16" stroke-width="2.2">
          <line x1="106" y1="154" x2="154" y2="154"/>
          <line x1="109" y1="163" x2="151" y2="163"/>
          <line x1="113" y1="172" x2="147" y2="172"/>
          <line x1="118" y1="150" x2="118" y2="176"/>
          <line x1="130" y1="150" x2="130" y2="176"/>
          <line x1="142" y1="150" x2="142" y2="176"/>
        </g>
        <!-- Steel Mask Rivets -->
        <g fill="#e2e8f0">
          <circle cx="92" cy="95" r="2.3"/><circle cx="168" cy="95" r="2.3"/>
          <circle cx="93" cy="158" r="2.3"/><circle cx="167" cy="158" r="2.3"/>
        </g>
        <!-- Twin Latverian Cloak Clasps / Pendants + Chain -->
        <path d="M68 228 Q130 246 192 228" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="5 3"/>
        <circle cx="64" cy="228" r="15" fill="#062819" stroke="#34d399" stroke-width="2.5"/>
        <circle cx="64" cy="228" r="6" fill="#10b981"/>
        <circle cx="196" cy="228" r="15" fill="#062819" stroke="#34d399" stroke-width="2.5"/>
        <circle cx="196" cy="228" r="6" fill="#10b981"/>
      </svg>
    `;
    }
    if (factionKey === 'avengers') {
      return `
      <svg viewBox="0 0 260 260" width="245" height="245" xmlns="http://www.w3.org/2000/svg" aria-label="Avengers A Emblem">
        <defs>
          <linearGradient id="avMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="50%" stop-color="#94a3b8"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
        </defs>
        <circle cx="130" cy="130" r="106" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="14 6"/>
        <circle cx="130" cy="130" r="90" fill="rgba(11,18,36,0.85)" stroke="url(#avMetal)" stroke-width="10"/>
        <!-- Iconic Avengers A -->
        <path d="M130 34 L62 216 L94 216 L110 170 L152 170 L152 192 L188 160 L152 128 L152 146 L119 146 L136 96 L166 192 L196 192 Z"
              fill="url(#avMetal)" stroke="#0f172a" stroke-width="2"/>
      </svg>
    `;
    }
    if (factionKey === 'xmen') {
      return `
      <svg viewBox="0 0 260 260" width="245" height="245" xmlns="http://www.w3.org/2000/svg" aria-label="X-Men Circled X Emblem">
        <defs>
          <linearGradient id="xGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fbbf24"/>
            <stop offset="55%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#ef4444"/>
          </linearGradient>
        </defs>
        <circle cx="130" cy="130" r="106" fill="rgba(24,14,8,0.9)" stroke="url(#xGrad)" stroke-width="12"/>
        <circle cx="130" cy="130" r="86" fill="none" stroke="#ef4444" stroke-width="2" stroke-opacity="0.65"/>
        <polygon points="74,62 104,62 130,104 156,62 186,62 146,130 186,198 156,198 130,156 104,198 74,198 114,130"
                 fill="url(#xGrad)"/>
      </svg>
    `;
    }
    if (factionKey === 'web') {
      return `
      <svg viewBox="0 0 260 260" width="245" height="245" xmlns="http://www.w3.org/2000/svg" aria-label="Earth-96283 Spider Emblem">
        <circle cx="130" cy="130" r="102" fill="#13070c" stroke="#f43f5e" stroke-width="6"/>
        <g stroke="#fb7185" stroke-width="1.5" opacity="0.55">
          <line x1="130" y1="28" x2="130" y2="232"/><line x1="28" y1="130" x2="232" y2="130"/>
          <line x1="58" y1="58" x2="202" y2="202"/><line x1="202" y1="58" x2="58" y2="202"/>
          <circle cx="130" cy="130" r="42" fill="none"/><circle cx="130" cy="130" r="74" fill="none"/>
        </g>
        <ellipse cx="130" cy="136" rx="18" ry="28" fill="#f43f5e"/>
        <circle cx="130" cy="102" r="11" fill="#f43f5e"/>
        <path d="M114 114 L74 82 M112 128 L66 118 M112 144 L68 164 M116 158 L84 196
                 M146 114 L186 82 M148 128 L194 118 M148 144 L192 164 M144 158 L176 196"
              stroke="#ffe4e6" stroke-width="4" stroke-linecap="round"/>
      </svg>
    `;
    }
    return `<svg viewBox="0 0 260 260" width="245" height="245" xmlns="http://www.w3.org/2000/svg" aria-label="Fantastic Four Circled 4 Emblem">
    <defs>
      <linearGradient id="f4Grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#22d3ee"/>
      </linearGradient>
    </defs>
    <ellipse cx="130" cy="130" rx="118" ry="44" transform="rotate(-22 130 130)" fill="none" stroke="#22d3ee" stroke-width="2" stroke-dasharray="6 5"/>
    <circle cx="130" cy="130" r="92" fill="#081426" stroke="url(#f4Grad)" stroke-width="11"/>
    <path d="M142 64 L82 148 L142 148 L142 196 L168 196 L168 148 L186 148 L186 124 L168 124 L168 64 Z M142 98 L142 124 L118 124 Z"
          fill="url(#f4Grad)"/>
  </svg>
`;
  }
  // =========================================================================
  // 3. STRICT SINGLE-FACTION RENDERER (TEAM MEMBERS + POSTERS)
  // =========================================================================
  function renderFaction(factionKey) {
    if (!FACTIONS[factionKey]) return;
    currentFaction = factionKey;
    const f = FACTIONS[factionKey];

    htmlEl.setAttribute('data-faction', factionKey);
    factionBtns.forEach(btn => {
      const isMatch = btn.dataset.faction === factionKey;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    heroEmblemStage.innerHTML = getFactionEmblemSvg(factionKey);
    universeTagEl.textContent = f.universeTag;
    heroHeadingEl.textContent = f.heading;
    heroSubtitleEl.innerHTML = f.subtitle;

    featureKickerEl.textContent = f.featureKicker;
    featureTitleEl.textContent = f.featureTitle;

    setSpotlight(f.spotlight);

    const cardsHtml = (f.roster || []).map((item, idx) => `
        <article class="roster-card" data-roster-index="${idx}" title="Click to feature in Character Spotlight">
          <div class="roster-thumb-wrap">
            ${renderLocalImageHtml(item.image, item.alt || item.name)}
          </div>
          <span class="card-role">${escapeXml(item.role)}</span>
          <h3>${escapeXml(item.name)}</h3>
          <p class="${factionKey === 'xmen' ? 'spoiler-sensitive' : ''}">${escapeXml(item.desc)}</p>
        </article>`).join('');

    featureDynamicEl.innerHTML = `<div class="roster-grid">${cardsHtml}</div>`;

    featureDynamicEl.querySelectorAll('.roster-card').forEach(card => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.rosterIndex);
        const selected = f.roster[idx];
        if (selected) {
          setSpotlight(selected);
        }
      });
    });

    galleryGridEl.innerHTML = f.gallery.map(g => `
        <article class="poster-card">
          <div class="poster-art-slot">
            ${renderLocalImageHtml(g.image, g.alt || g.title)}
          </div>
          <div class="poster-meta">
            <span class="poster-era">${escapeXml(g.era)}</span>
            <h3>${escapeXml(g.title)}</h3>
            <p>${escapeXml(g.desc)}</p>
          </div>
        </article>`).join('');

    passKickerEl.textContent = f.passKicker;
    passHeadingEl.textContent = f.passHeading;

    renderPassPreview(lastPassName || passNameInput.value);
  }

  factionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      webPassEquipped = false;
      renderFaction(btn.dataset.faction);
    });
  });

  // =========================================================================
  // 4. SPOILER SHIELD TOGGLE
  // =========================================================================
  spoilerToggleBtn.addEventListener('click', () => {
    spoilerShieldOn = !spoilerShieldOn;
    bodyEl.classList.toggle('spoiler-shield-on', spoilerShieldOn);
    spoilerToggleBtn.classList.toggle('active', spoilerShieldOn);
    spoilerToggleBtn.setAttribute('aria-pressed', String(spoilerShieldOn));
    spoilerToggleBtn.querySelector('.ctrl-label').textContent =
      spoilerShieldOn ? 'SPOILER SHIELD: ON' : 'SPOILER SHIELD: OFF';
  });

  // =========================================================================
  // 5. SECRET TOBEY MAGUIRE / EARTH-96283 WEB-LINE EASTER EGG
  // =========================================================================
  function unlockWebSecret() {
    secretPanelEl.classList.remove('hidden');
    secretPanelEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  webEasterBtn.addEventListener('click', unlockWebSecret);

  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key.length === 1) {
      keyBuffer = (keyBuffer + e.key.toUpperCase()).slice(-8);
      if (keyBuffer.endsWith('TOBEY') || keyBuffer.endsWith('SPIDER')) {
        unlockWebSecret();
        keyBuffer = '';
      }
    }
  });

  toggleWebMoodBtn.addEventListener('click', () => {
    webMoodActive = !webMoodActive;
    htmlEl.classList.toggle('web-mood-active', webMoodActive);
    if (webPassEquipped) {
      renderPassPreview();
    }
  });

  selectWebPassBtn.addEventListener('click', () => {
    webPassEquipped = true;
    heroEmblemStage.innerHTML = getFactionEmblemSvg('web');
    renderPassPreview();
    passTiltStage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // =========================================================================
  // 6. TWO-FIELD PASS SVG (NAME + SCREENING HUB, 1200x540) + 3D TILT + PNG
  // =========================================================================
  const passHubSelect = document.getElementById('pass-hub-select');
  const passHoloStreaks = document.getElementById('pass-holo-streaks');

  function getActivePassTheme() {
    if (webPassEquipped) return WEB_SECRET_PASS;
    return FACTIONS[currentFaction] || FACTIONS.doom;
  }

  function getPassEmblemGroup(emblemKey) {
    const rawSvg = getFactionEmblemSvg(emblemKey);
    const match = rawSvg.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
    let inner = match ? match[1] : '';

    // Prevent ID collisions between the hero emblem and pass emblem
    inner = inner
      .replace(/\bid="([^"]+)"/g, 'id="pass-$1"')
      .replace(/url\(#([^)]+)\)/g, 'url(#pass-$1)');

    // Doom viewBox is 260x280; others are 260x260. Center inside the left emblem bay
    const transform =
      emblemKey === 'doom'
        ? 'translate(42, 148) scale(0.82)'
        : 'translate(42, 162) scale(0.82)';

    return `<g transform="${transform}">${inner}</g>`;
  }

  function getSafeNameFontSize(nameStr) {
    const len = nameStr.length;
    if (len <= 12) return 48;
    if (len <= 17) return 38;
    return 31;
  }

  function buildPassSvgString() {
    const p = getActivePassTheme();
    const emblemKey = webPassEquipped ? 'web' : p.key;
    const cleanName = (passNameInput ? passNameInput.value : 'OPERATIVE')
      .trim()
      .toUpperCase()
      .slice(0, 22) || 'OPERATIVE';
    const hubValue = passHubSelect ? passHubSelect.value : 'COIMBATORE // IN-09';
    const nameFontSize = getSafeNameFontSize(cleanName);

    let silhouettePath = '';
    if (p.key === 'doom') {
      silhouettePath = 'M 42 28 L 230 28 L 254 54 L 946 54 L 970 28 L 1158 28 L 1182 68 L 1182 472 L 1158 512 L 970 512 L 946 486 L 254 486 L 230 512 L 42 512 L 18 472 L 18 68 Z';
    } else if (p.key === 'avengers') {
      silhouettePath = 'M 36 24 L 1136 24 L 1182 70 L 1182 470 L 1136 516 L 164 516 L 136 486 L 36 486 Z';
    } else if (p.key === 'xmen') {
      silhouettePath = 'M 64 24 L 1164 24 L 1184 64 L 1136 516 L 36 516 L 16 476 Z';
    } else if (p.key === 'f4') {
      silhouettePath = 'M 96 24 H 1104 C 1152 24 1182 54 1182 102 V 438 C 1182 486 1152 516 1104 516 H 96 C 48 516 18 486 18 438 V 102 C 18 54 48 24 96 24 Z';
    } else {
      silhouettePath = 'M 72 24 H 1128 L 1182 78 V 462 L 1128 516 H 72 L 18 462 V 78 Z';
    }

    const emblemLayer = getPassEmblemGroup(emblemKey);

    return `
      <svg id="pass-svg-doc" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 540" width="1200" height="540">
        <defs>
          <linearGradient id="passBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.darkCard}"/>
            <stop offset="52%" stop-color="#050a0f"/>
            <stop offset="100%" stop-color="${p.darkCard}"/>
          </linearGradient>
          <radialGradient id="passLeftGlow" cx="14%" cy="50%" r="36%">
            <stop offset="0%" stop-color="${p.bright}" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="${p.darkCard}" stop-opacity="0"/>
          </radialGradient>
          <clipPath id="passClipShape">
            <path d="${silhouettePath}"/>
          </clipPath>
        </defs>

        <g clip-path="url(#passClipShape)">
          <rect x="0" y="0" width="1200" height="540" fill="url(#passBgGrad)"/>
          <rect x="0" y="0" width="1200" height="540" fill="url(#passLeftGlow)"/>

          <!-- Subtle Telemetry Grid -->
          <g opacity="0.1" stroke="${p.primary}" stroke-width="1">
            <line x1="0" y1="135" x2="1200" y2="135"/>
            <line x1="0" y1="270" x2="1200" y2="270"/>
            <line x1="0" y1="405" x2="1200" y2="405"/>
            <line x1="296" y1="0" x2="296" y2="540"/>
            <line x1="880" y1="0" x2="880" y2="540"/>
          </g>

          <!-- Left Emblem Divider & Corner Brackets -->
          <line x1="296" y1="74" x2="296" y2="466" stroke="${p.primary}" stroke-width="1.5" opacity="0.45"/>
          <path d="M54 74 H82 M54 74 V102 M274 74 H246 M274 74 V102 M54 466 H82 M54 466 V438 M274 466 H246 M274 466 V438"
                fill="none" stroke="${p.bright}" stroke-width="2" opacity="0.7"/>

          <!-- Active Faction / Web Emblem -->
          ${emblemLayer}

          <!-- Center Column: Generously Spaced Vertical Rows (y: 102 -> 446) -->
          <text x="328" y="102" fill="${p.primary}" font-family="'Share Tech Mono', monospace" font-size="18" letter-spacing="3">
            AVENGERS: DOOMSDAY // INDIA DEC 17, 2026
          </text>

          <text x="328" y="156" fill="#ffffff" font-family="'Orbitron', sans-serif" font-weight="900" font-size="36" letter-spacing="2">
            ${escapeXml(p.passTitle)}
          </text>

          <line x1="328" y1="186" x2="848" y2="186" stroke="${p.primary}" stroke-width="1.2" opacity="0.32"/>

          <text x="328" y="232" fill="${p.bright}" font-family="'Share Tech Mono', monospace" font-size="17" letter-spacing="3">
            HOLDER NAME
          </text>
          <text x="328" y="286" fill="#ffffff" font-family="'Cinzel', serif" font-weight="800" font-size="${nameFontSize}" letter-spacing="1.2">
            ${escapeXml(cleanName)}
          </text>

          <line x1="328" y1="318" x2="848" y2="318" stroke="${p.primary}" stroke-width="1.2" opacity="0.32"/>

          <text x="328" y="364" fill="${p.bright}" font-family="'Share Tech Mono', monospace" font-size="17" letter-spacing="3">
            SCREENING HUB
          </text>
          <text x="328" y="416" fill="${p.primary}" font-family="'Orbitron', sans-serif" font-weight="700" font-size="25" letter-spacing="1.5">
            ${escapeXml(hubValue)}
          </text>

          <!-- Right Column: Release Date & Pass Code (y: 132 -> 386) -->
          <line x1="880" y1="74" x2="880" y2="466" stroke="${p.primary}" stroke-width="2" stroke-dasharray="8 8" opacity="0.6"/>

          <text x="1040" y="132" text-anchor="middle" fill="${p.bright}" font-family="'Orbitron', sans-serif" font-weight="800" font-size="23">
            DEC 17, 2026
          </text>
          <text x="1040" y="166" text-anchor="middle" fill="#cbd5e1" font-family="'Share Tech Mono', monospace" font-size="17" letter-spacing="2">
            INDIA PREMIERE
          </text>

          <line x1="912" y1="224" x2="1168" y2="224" stroke="${p.primary}" stroke-width="1.2" opacity="0.32"/>

          <text x="1040" y="282" text-anchor="middle" fill="${p.primary}" font-family="'Share Tech Mono', monospace" font-size="17" letter-spacing="2.5">
            PASS CODE
          </text>
          <text x="1040" y="324" text-anchor="middle" fill="#ffffff" font-family="'Orbitron', sans-serif" font-weight="900" font-size="23">
            ${escapeXml(p.passCode)}
          </text>

          <rect x="932" y="362" width="216" height="40" rx="5" fill="${p.primary}" fill-opacity="0.16" stroke="${p.bright}" stroke-width="1.2"/>
          <text x="1040" y="388" text-anchor="middle" fill="${p.bright}" font-family="'Share Tech Mono', monospace" font-size="16" letter-spacing="2">
            VERIFIED CREDENTIAL
          </text>
        </g>

        <!-- Outer Silhouette Rim & Inner Specular Highlight -->
        <path d="${silhouettePath}" fill="none" stroke="${p.primary}" stroke-width="5"/>
        <path d="${silhouettePath}" fill="none" stroke="${p.bright}" stroke-width="1.4" opacity="0.72"/>
      </svg>`;
  }

  function renderPassPreview() {
    const currentName = passNameInput ? passNameInput.value : '';
    lastPassName = currentName;
    passSvgHost.innerHTML = buildPassSvgString();
  }

  if (passNameInput) {
    passNameInput.addEventListener('input', renderPassPreview);
  }
  if (passHubSelect) {
    passHubSelect.addEventListener('change', renderPassPreview);
  }

  // 3D Tilt + Pointer Holographic Foil Sheen & Streak Shift
  passTiltStage.addEventListener('mousemove', (e) => {
    const rect = passTiltStage.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    const x = nx - 0.5;
    const y = ny - 0.5;

    passCardPreview.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 14}deg) scale(1.02)`;
    passFoilSheen.style.setProperty('--sheen-x', `${(nx * 100).toFixed(1)}%`);
    passFoilSheen.style.setProperty('--sheen-y', `${(ny * 100).toFixed(1)}%`);
    if (passHoloStreaks) {
      passHoloStreaks.style.setProperty('--sheen-num-x', nx.toFixed(3));
    }
  });

  passTiltStage.addEventListener('mouseleave', () => {
    passCardPreview.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
    passFoilSheen.style.setProperty('--sheen-x', '50%');
    passFoilSheen.style.setProperty('--sheen-y', '50%');
    if (passHoloStreaks) {
      passHoloStreaks.style.setProperty('--sheen-num-x', '0.5');
    }
  });

  // High-res 1200x540 PNG export via SVG -> Image -> Canvas
  downloadPassBtn.addEventListener('click', () => {
    const svgString = buildPassSvgString();
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();

    img.onload = () => {
      const ctx = exportCanvas.getContext('2d');
      ctx.clearRect(0, 0, exportCanvas.width, exportCanvas.height);
      ctx.drawImage(img, 0, 0, 1200, 540);
      URL.revokeObjectURL(url);

      const pngUrl = exportCanvas.toDataURL('image/png');
      const link = document.createElement('a');
      const slug = ((passNameInput ? passNameInput.value : '') || 'doomsday-pass')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');
      const factionTag = webPassEquipped ? 'earth96283-web' : currentFaction;
      link.download = `avengers-doomsday-${factionTag}-${slug}-1200x540.png`;
      link.href = pngUrl;
      link.click();
    };

    img.src = url;
  });

  // =========================================================================
  // 7. AMBIENT FACTION PARTICLE CANVAS
  // =========================================================================
  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let particles = [];

  function resizeFxCanvas() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }

  function initParticles() {
    const count = Math.min(56, Math.floor((window.innerWidth * window.innerHeight) / 26000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * fxCanvas.width,
      y: Math.random() * fxCanvas.height,
      r: Math.random() * 2.4 + 0.8,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45 - 0.15,
      alpha: Math.random() * 0.55 + 0.15
    }));
  }

  function stepParticles() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    const activeTheme = webPassEquipped ? WEB_SECRET_PASS : (FACTIONS[currentFaction] || FACTIONS.doom);
    const [cr, cg, cb] = activeTheme.accentRgb;

    for (const pt of particles) {
      pt.x += pt.vx;
      pt.y += pt.vy;

      if (pt.x < -10) pt.x = fxCanvas.width + 10;
      if (pt.x > fxCanvas.width + 10) pt.x = -10;
      if (pt.y < -10) pt.y = fxCanvas.height + 10;
      if (pt.y > fxCanvas.height + 10) pt.y = -10;

      fxCtx.beginPath();
      fxCtx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      fxCtx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${pt.alpha})`;
      fxCtx.fill();
    }

    requestAnimationFrame(stepParticles);
  }

  window.addEventListener('resize', () => {
    resizeFxCanvas();
    initParticles();
  });

  resizeFxCanvas();
  initParticles();
  stepParticles();

  // =========================================================================
  // 8. WEB AUDIO FACTION SOUNDSCAPE
  // =========================================================================
  function startSoundscape() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    audioPlaying = true;
    audioToggleBtn.classList.add('active');
    audioToggleBtn.setAttribute('aria-pressed', 'true');
    audioToggleBtn.querySelector('.ctrl-icon').textContent = '🔊';
    audioToggleBtn.querySelector('.ctrl-label').textContent = 'SOUNDSCAPE: ON';

    const playPulse = () => {
      if (!audioPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      const freqMap = { doom: 55, avengers: 73.42, xmen: 65.41, f4: 82.41 };
      osc.type = currentFaction === 'doom' ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freqMap[currentFaction] || 55, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.03, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.85);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.9);
    };

    playPulse();
    audioInterval = setInterval(playPulse, 2000);
  }

  function stopSoundscape() {
    audioPlaying = false;
    clearInterval(audioInterval);
    audioToggleBtn.classList.remove('active');
    audioToggleBtn.setAttribute('aria-pressed', 'false');
    audioToggleBtn.querySelector('.ctrl-icon').textContent = '🔇';
    audioToggleBtn.querySelector('.ctrl-label').textContent = 'SOUNDSCAPE';
  }

  audioToggleBtn.addEventListener('click', () => {
    if (audioPlaying) stopSoundscape();
    else startSoundscape();
  });

  // Initial boot
  renderFaction('doom');
})();


/* =====================================================
   THE INCURSION ENGINE
   Independent Interaction & Simulation System
===================================================== */

(function () {
  "use strict";

  /* -----------------------------------------------
     1. ELEMENT REFERENCES
  ----------------------------------------------- */

  const scene = document.getElementById("incursion-scene");
  const openButton = document.getElementById("incursion-open");
  const closeButton = document.getElementById("incursion-close");

  const worlds = document.querySelectorAll(
    "#incursion-scene [data-earth]"
  );

  const details = document.getElementById("incursion-details");
  const selectedName = document.getElementById("incursion-selected-name");
  const statusText = document.getElementById("incursion-status-text");

  const simulateButton = document.getElementById("incursion-simulate");
  const eventScreen = document.getElementById("incursion-event");
  const resetButton = document.getElementById("incursion-reset");

  if (
    !scene || !openButton || !closeButton ||
    !details || !selectedName || !statusText ||
    !simulateButton || !eventScreen || !resetButton
  ) {
    console.error("Incursion Engine: Missing required HTML elements.");
    return;
  }

  /* -----------------------------------------------
     2. UNIVERSE DATABASE
  ----------------------------------------------- */

  const universes = {
    "616": {
      name: "EARTH-616",
      team: "THE AVENGERS",
      description:
        "A major reality monitored by the multiversal observation network. Its defenders face an extraordinary dimensional threat.",
      origin: "PRIMARY REALITY",
      frequency: "616.024",
      energy: "ELEVATED",
      stability: "COMPROMISED",
      color: "#70d8ff"
    },

    "828": {
      name: "EARTH-828",
      team: "FANTASTIC FOUR",
      description:
        "An alternate reality associated with the Fantastic Four. Its dimensional signature is being monitored for unusual fluctuations.",
      origin: "ALTERNATE REALITY",
      frequency: "828.019",
      energy: "UNSTABLE",
      stability: "COMPROMISED",
      color: "#e6ad76"
    },

    "10005": {
      name: "EARTH-10005",
      team: "THE X-MEN",
      description:
        "A reality associated with the mutant population. The observation network has registered unusual dimensional activity.",
      origin: "MUTANT REALITY",
      frequency: "10005.031",
      energy: "FLUCTUATING",
      stability: "COMPROMISED",
      color: "#aabde2"
    }
  };

  /* -----------------------------------------------
     3. PRIVATE STATE
  ----------------------------------------------- */

  let selectedEarth = null;
  let isOpen = false;
  let isSimulating = false;

  let simulationTimers = [];
  let scanInterval = null;

  let previousBodyOverflow = "";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* -----------------------------------------------
     4. ADDITIONAL ANIMATION STYLES

     These styles belong only to this feature.
  ----------------------------------------------- */

  const animationStyle = document.createElement("style");

  animationStyle.textContent = `
      #incursion-scene .incursion-visual {
          transition: filter 1s ease;
      }

      #incursion-scene.converging .incursion-visual {
          filter: brightness(1.4) saturate(1.5);
      }

      #incursion-scene.converging .planet-616 {
          animation: incMove616 5s ease-in forwards;
      }

      #incursion-scene.converging .planet-828 {
          animation: incMove828 5s ease-in forwards;
      }

      #incursion-scene.converging .planet-10005 {
          animation: incMove10005 5s ease-in forwards;
      }

      @keyframes incMove616 {
          to {
              top: 42%;
              left: 39%;
              transform: scale(0.75);
          }
      }

      @keyframes incMove828 {
          to {
              top: 42%;
              left: 40%;
              transform: scale(0.75);
          }
      }

      @keyframes incMove10005 {
          to {
              top: 42%;
              left: 39%;
              transform: scale(0.75);
          }
      }

      #incursion-scene.converging .incursion-energy-ring {
          animation: incEnergyCollapse 5s ease-in forwards;
      }

      @keyframes incEnergyCollapse {
          0% { transform: translate(-50%, -50%) scale(1); }
          70% { transform: translate(-50%, -50%) scale(2); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(0.1); opacity: 0; }
      }

      #incursion-scene.converging .incursion-core {
          animation: incCoreFlash 5s ease-in forwards;
      }

      @keyframes incCoreFlash {
          0%, 70% { opacity: 1; }
          85% { opacity: 0.2; }
          100% { opacity: 0; }
      }

      #incursion-scene.converging .incursion-orbit {
          border-color: rgba(255, 100, 120, 0.65);
          animation-duration: 3s;
      }

      #incursion-scene.incursion-critical .incursion-universe-bg {
          filter: hue-rotate(125deg) brightness(0.75);
      }

      #incursion-scene.incursion-critical .incursion-visual {
          animation: incScreenShake 0.15s linear 4;
      }

      @keyframes incScreenShake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
      }

      #incursion-scene .incursion-event.active {
          z-index: 20;
      }
  `;

  scene.appendChild(animationStyle);

  /* -----------------------------------------------
     5. TIMER MANAGEMENT
  ----------------------------------------------- */

  function clearSimulationTimers() {
    simulationTimers.forEach(function (timer) {
      clearTimeout(timer);
    });

    simulationTimers = [];
  }

  function schedule(callback, delay) {
    const timer = setTimeout(callback, delay);
    simulationTimers.push(timer);
  }

  function stopScanning() {
    if (scanInterval !== null) {
      clearInterval(scanInterval);
      scanInterval = null;
    }
  }

  /* -----------------------------------------------
     6. OPEN AND CLOSE
  ----------------------------------------------- */

  function openEngine() {
    if (isOpen) return;

    isOpen = true;

    previousBodyOverflow = document.body.style.overflow;

    scene.classList.add("active");
    scene.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    resetEngine();
  }

  function closeEngine() {
    if (!isOpen) return;

    isOpen = false;

    clearSimulationTimers();
    stopScanning();

    scene.classList.remove(
      "active",
      "converging",
      "incursion-critical"
    );

    scene.setAttribute("aria-hidden", "true");

    eventScreen.classList.remove("active");
    eventScreen.setAttribute("aria-hidden", "true");

    document.body.style.overflow = previousBodyOverflow;

    isSimulating = false;
  }

  /* -----------------------------------------------
     7. UNIVERSE SELECTION
  ----------------------------------------------- */

  function selectUniverse(earth) {
    if (isSimulating) return;

    const universe = universes[earth];

    if (!universe) return;

    selectedEarth = earth;

    worlds.forEach(function (world) {
      const selected = world.dataset.earth === earth;

      world.classList.toggle("selected", selected);

      world.setAttribute(
        "aria-pressed",
        String(selected)
      );
    });

    selectedName.textContent = universe.name;

    statusText.textContent = "REALITY CONNECTED";

    simulateButton.disabled = false;

    updateIntelligence(universe);

    startScanning();
  }

  /* -----------------------------------------------
     8. INTELLIGENCE PANEL
  ----------------------------------------------- */

  function updateIntelligence(universe) {
    details.style.borderLeft =
      "2px solid " + universe.color;

    details.innerHTML = `
          <div style="animation: incOpen 0.4s ease both">

              <small style="
                  color:${universe.color};
                  letter-spacing:2px;
                  font-size:9px;
              ">
                  ${universe.origin}
              </small>

              <h2 style="
                  margin:12px 0 5px;
                  color:#eaf5ff;
                  font-size:23px;
                  letter-spacing:2px;
              ">
                  ${universe.name}
              </h2>

              <strong style="
                  color:${universe.color};
                  font-size:10px;
                  letter-spacing:2px;
              ">
                  ${universe.team}
              </strong>

              <p style="
                  margin:16px 0;
                  color:#a8bdd2;
                  font-size:11px;
                  line-height:1.8;
              ">
                  ${universe.description}
              </p>

              <div style="
                  border-top:1px solid rgba(112,190,255,0.2);
                  padding-top:13px;
              ">

                  <div class="inc-reading-row">
                      <span>DIMENSIONAL FREQUENCY</span>
                      <strong>${universe.frequency}</strong>
                  </div>

                  <div class="inc-reading-row">
                      <span>ENERGY SIGNATURE</span>
                      <strong>${universe.energy}</strong>
                  </div>

                  <div class="inc-reading-row">
                      <span>REALITY STABILITY</span>
                      <strong style="color:#ff929c">
                          ${universe.stability}
                      </strong>
                  </div>

              </div>

              <div style="
                  height:3px;
                  margin-top:18px;
                  background:rgba(255,255,255,0.1);
                  overflow:hidden;
              ">
                  <div style="
                      width:100%;
                      height:100%;
                      background:${universe.color};
                      box-shadow:0 0 10px ${universe.color};
                      animation:incOpen 1s ease;
                  "></div>
              </div>

              <small style="
                  display:block;
                  margin-top:8px;
                  color:#6f9abb;
                  font-size:8px;
                  letter-spacing:1px;
              ">
                  SIMULATED OBSERVATION DATA
              </small>

          </div>
      `;
  }

  /* -----------------------------------------------
     9. LIVE SCANNING
  ----------------------------------------------- */

  function startScanning() {
    stopScanning();

    const readings = [
      "DIMENSIONAL SCAN ACTIVE",
      "ANALYSING ENERGY SIGNATURE",
      "MONITORING REALITY STABILITY",
      "SIGNAL SYNCHRONIZATION ACTIVE"
    ];

    let index = 0;

    scanInterval = setInterval(function () {
      if (!isOpen || isSimulating) return;

      statusText.textContent = readings[index];

      index++;

      if (index >= readings.length) {
        index = 0;
      }

    }, 1800);
  }

  /* -----------------------------------------------
     10. SIMULATION SEQUENCE
  ----------------------------------------------- */

  function startSimulation() {
    if (!selectedEarth || isSimulating) return;

    isSimulating = true;

    clearSimulationTimers();
    stopScanning();

    simulateButton.disabled = true;

    statusText.textContent = "CONVERGENCE INITIATED";

    worlds.forEach(function (world) {
      world.disabled = true;
    });

    /* Stage 1: Energy detection */

    schedule(function () {
      statusText.textContent = "DIMENSIONAL FREQUENCIES INTERFERING";

      scene.classList.add("converging");

    }, 300);

    /* Stage 2: Reality instability */

    schedule(function () {
      statusText.textContent = "REALITY STABILITY CRITICAL";

      scene.classList.add("incursion-critical");

    }, 1800);

    /* Stage 3: Incursion event */

    schedule(function () {
      eventScreen.classList.add("active");
      eventScreen.setAttribute("aria-hidden", "false");

    }, 5300);
  }

  /* -----------------------------------------------
     11. RESET EVERYTHING
  ----------------------------------------------- */

  function resetEngine() {
    clearSimulationTimers();
    stopScanning();

    selectedEarth = null;
    isSimulating = false;

    scene.classList.remove(
      "converging",
      "incursion-critical"
    );

    eventScreen.classList.remove("active");
    eventScreen.setAttribute("aria-hidden", "true");

    worlds.forEach(function (world) {
      world.classList.remove("selected");
      world.disabled = false;

      world.setAttribute("aria-pressed", "false");
    });

    selectedName.textContent = "NONE";
    statusText.textContent = "AWAITING INPUT";

    simulateButton.disabled = true;

    details.removeAttribute("style");

    details.innerHTML = `
          <div class="incursion-intel-empty">
              <span>◉</span>
              <strong>NO REALITY SELECTED</strong>
              <p>Select a universe to access its intelligence data.</p>
          </div>
      `;
  }

  /* -----------------------------------------------
     12. EVENT LISTENERS
  ----------------------------------------------- */

  openButton.addEventListener("click", openEngine);

  closeButton.addEventListener("click", closeEngine);

  worlds.forEach(function (world) {
    world.addEventListener("click", function () {
      selectUniverse(world.dataset.earth);
    });
  });

  simulateButton.addEventListener("click", startSimulation);

  resetButton.addEventListener("click", function () {
    resetEngine();
    startScanning();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen) {
      closeEngine();
    }
  });

  /* -----------------------------------------------
     13. INITIALIZE
  ----------------------------------------------- */

  resetEngine();

  console.log("Incursion Engine initialized.");

})();



/* =====================================================
   THE THRONE ROOM — DOCTOR DOOM EXPERIENCE
   Completely isolated from the main website
===================================================== */

(function () {

  // -----------------------------------------------
  // 1. GET HTML ELEMENTS
  // -----------------------------------------------

  const experience = document.getElementById("doom-experience");
  const openButton = document.getElementById("doom-open");
  const exitButton = document.getElementById("doom-exit");

  const entrance = document.getElementById("doom-entrance");
  const enterButton = document.getElementById("doom-enter");

  const throneRoom = document.getElementById("doom-throne-room");
  const revealScene = document.getElementById("doom-reveal-scene");

  const infoPanel = document.getElementById("doom-information");
  const infoTitle = document.getElementById("doom-info-title");
  const infoDescription = document.getElementById("doom-info-description");
  const infoClose = document.getElementById("doom-info-close");

  const revealButton = document.getElementById("doom-reveal");
  const returnButton = document.getElementById("doom-return");

  const discoveryCount = document.getElementById("doom-discovery-count");
  const canvas = document.getElementById("doom-canvas");

  // Check whether the required HTML exists.
  if (
    !experience ||
    !openButton ||
    !exitButton ||
    !entrance ||
    !enterButton ||
    !throneRoom ||
    !revealScene ||
    !canvas
  ) {
    console.error("Throne Room: Required HTML elements are missing.");
    return;
  }


  // -----------------------------------------------
  // 2. EXPERIENCE STATE
  // -----------------------------------------------

  let previousOverflow = "";
  let animationFrame = null;
  let particles = [];
  let canvasWidth = 0;
  let canvasHeight = 0;

  const discovered = new Set();

  const context = canvas.getContext("2d");

  if (!context) {
    console.error("Throne Room: Canvas is not supported.");
    return;
  }


  // -----------------------------------------------
  // 3. DISCOVERY DATABASE
  // -----------------------------------------------

  const discoveryData = {

    throne: {
      title: "THE THRONE OF DOOM",
      description:
        "The seat of Latverian authority. From this throne, Victor von Doom commands his kingdom and pursues a vision of absolute order."
    },

    kingdom: {
      title: "THE KINGDOM OF LATVERIA",
      description:
        "A sovereign nation ruled by Doctor Doom. Latveria is more than a territory. It is the foundation of Doom's power, identity and legacy."
    },

    technology: {
      title: "DOOM'S TECHNOLOGY",
      description:
        "Science, engineering and mysticism converge in Doom's creations. His technological mastery makes him one of the most formidable minds in the Marvel universe."
    }

  };


  // -----------------------------------------------
  // 4. SCENE MANAGEMENT
  // -----------------------------------------------

  function showScene(scene) {

    entrance.classList.remove("active");
    throneRoom.classList.remove("active");
    revealScene.classList.remove("active");

    scene.classList.add("active");

  }


  // -----------------------------------------------
  // 5. OPEN THE THRONE ROOM
  // -----------------------------------------------

  function openExperience() {

    previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    experience.classList.add("active");
    experience.setAttribute("aria-hidden", "false");

    showScene(entrance);

    infoPanel.classList.remove("open");

    startParticles();

  }

  openButton.addEventListener("click", openExperience);


  // -----------------------------------------------
  // 6. ENTER THE KINGDOM
  // -----------------------------------------------

  enterButton.addEventListener("click", function () {

    showScene(throneRoom);

  });


  // -----------------------------------------------
  // 7. EXIT THE EXPERIENCE
  // -----------------------------------------------

  function closeExperience() {

    experience.classList.remove("active");
    experience.setAttribute("aria-hidden", "true");

    document.body.style.overflow = previousOverflow;

    infoPanel.classList.remove("open");

    stopParticles();

    showScene(entrance);

  }

  exitButton.addEventListener("click", closeExperience);


  // -----------------------------------------------
  // 8. DISCOVERY SYSTEM
  // -----------------------------------------------

  const discoveryButtons = document.querySelectorAll(
    "#doom-experience .doom-discovery"
  );

  discoveryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const discoveryName = button.dataset.discovery;

      const data = discoveryData[discoveryName];

      if (!data) {
        return;
      }

      // Update information panel.
      infoTitle.textContent = data.title;
      infoDescription.textContent = data.description;

      infoPanel.classList.add("open");

      // Record discovery.
      discovered.add(discoveryName);

      button.classList.add("discovered");

      // Update counter.
      if (discoveryCount) {

        discoveryCount.textContent =
          discovered.size + " / 3";

      }

    });

  });


  // -----------------------------------------------
  // 9. CLOSE INFORMATION PANEL
  // -----------------------------------------------

  if (infoClose) {

    infoClose.addEventListener("click", function () {

      infoPanel.classList.remove("open");

    });

  }


  // -----------------------------------------------
  // 10. FINAL REVEAL
  // -----------------------------------------------

  if (revealButton) {

    revealButton.addEventListener("click", function () {

      showScene(revealScene);

    });

  }


  // -----------------------------------------------
  // 11. RETURN TO THRONE ROOM
  // -----------------------------------------------

  if (returnButton) {

    returnButton.addEventListener("click", function () {

      showScene(throneRoom);

    });

  }


  // -----------------------------------------------
  // 12. ATMOSPHERIC PARTICLES
  // -----------------------------------------------

  function resizeCanvas() {

    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;

    canvas.width = canvasWidth * ratio;
    canvas.height = canvasHeight * ratio;

    canvas.style.width = canvasWidth + "px";
    canvas.style.height = canvasHeight + "px";

    context.setTransform(ratio, 0, 0, ratio, 0, 0);

  }


  function createParticles() {

    particles = [];

    const particleCount = Math.min(
      65,
      Math.max(25, Math.floor(canvasWidth / 20))
    );

    for (let i = 0; i < particleCount; i++) {

      particles.push({

        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,

        size: Math.random() * 2 + 0.5,

        speedX: (Math.random() - 0.5) * 0.35,
        speedY: Math.random() * -0.5 - 0.1,

        opacity: Math.random() * 0.5 + 0.15

      });

    }

  }


  function drawParticles() {

    if (!experience.classList.contains("active")) {
      return;
    }

    context.clearRect(0, 0, canvasWidth, canvasHeight);

    particles.forEach(function (particle) {

      particle.x += particle.speedX;
      particle.y += particle.speedY;

      // Recycle particles when they leave the screen.
      if (particle.y < -5) {
        particle.y = canvasHeight + 5;
        particle.x = Math.random() * canvasWidth;
      }

      if (particle.x < -5) {
        particle.x = canvasWidth + 5;
      }

      if (particle.x > canvasWidth + 5) {
        particle.x = -5;
      }

      context.beginPath();

      context.arc(
        particle.x,
        particle.y,
        particle.size,
        0,
        Math.PI * 2
      );

      context.fillStyle =
        "rgba(150, 190, 145, " + particle.opacity + ")";

      context.fill();

    });

    animationFrame = requestAnimationFrame(drawParticles);

  }


  function startParticles() {

    stopParticles();

    resizeCanvas();
    createParticles();

    drawParticles();

  }


  function stopParticles() {

    if (animationFrame !== null) {

      cancelAnimationFrame(animationFrame);
      animationFrame = null;

    }

  }


  // -----------------------------------------------
  // 13. WINDOW RESIZE
  // -----------------------------------------------

  window.addEventListener("resize", function () {

    if (experience.classList.contains("active")) {

      resizeCanvas();
      createParticles();

    }

  });


  // -----------------------------------------------
  // 14. ESCAPE KEY
  // -----------------------------------------------

  document.addEventListener("keydown", function (event) {

    if (!experience.classList.contains("active")) {
      return;
    }

    if (event.key === "Escape") {

      if (infoPanel.classList.contains("open")) {

        infoPanel.classList.remove("open");

      } else {

        closeExperience();

      }

    }

  });


  console.log("THE THRONE ROOM: SYSTEM ONLINE");

})();
