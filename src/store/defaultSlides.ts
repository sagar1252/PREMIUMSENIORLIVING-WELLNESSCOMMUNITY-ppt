import type { Slide } from './useEditorStore';

export const defaultSlides: Slide[] = [
  {
    id: 'slide-initial',
    title: 'Slide 1',
    background: '#ffffff',
    transition: 'fade',
    elements: [
      // Right-side hero architectural rendering with soft gradient mask
      {
        id: 's1-hero-image',
        type: 'image',
        x: '36%',
        y: '0%',
        width: 820,
        height: 720,
        rotation: 0,
        content: '/senior_living_hero.jpg',
        styles: {
          objectFit: 'cover',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 10%, rgba(0,0,0,0.7) 30%, rgba(0,0,0,1) 50%)',
          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 10%, rgba(0,0,0,0.7) 30%, rgba(0,0,0,1) 50%)'
        },
        animations: []
      },

      // Main Headline
      {
        id: 's1-main-title',
        type: 'text',
        x: '6%',
        y: '20%',
        width: 560,
        height: 240,
        rotation: 0,
        content: 'A LANDMARK\nLEGACY IN\nWELLNESS',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '56px',
          fontWeight: '800',
          color: '#111111',
          textAlign: 'left',
          lineHeight: 1.08,
          letterSpacing: '-1px'
        },
        animations: []
      },

      // Gold Accent Divider Line
      {
        id: 's1-gold-line',
        type: 'text',
        x: '6%',
        y: '57%',
        width: 85,
        height: 3,
        rotation: 0,
        content: '',
        styles: {
          background: '#c99a5b',
          borderRadius: '2px'
        },
        animations: []
      },

      // Subtitle: Category
      {
        id: 's1-category',
        type: 'text',
        x: '6%',
        y: '62%',
        width: 560,
        height: 25,
        rotation: 0,
        content: 'PREMIUM SENIOR LIVING & WELLNESS COMMUNITY',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '15px',
          fontWeight: '800',
          color: '#111111',
          letterSpacing: '0.4px',
          textAlign: 'left'
        },
        animations: []
      },

      // Subtitle: Location & JDA Tag
      {
        id: 's1-proposal',
        type: 'text',
        x: '6%',
        y: '66.5%',
        width: 560,
        height: 25,
        rotation: 0,
        content: 'RR Nagar, Bengaluru   |   Strategic Joint Development JDA Proposal',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '14px',
          fontWeight: '600',
          color: '#b38243',
          textAlign: 'left'
        },
        animations: []
      },

      // Confidentiality Subtitle
      {
        id: 's1-confidential',
        type: 'text',
        x: '6%',
        y: '74.5%',
        width: 560,
        height: 25,
        rotation: 0,
        content: 'Prepared for the Landowner  •  Strictly Private & Confidential',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '13px',
          fontStyle: 'italic',
          fontWeight: '500',
          color: '#71717a',
          textAlign: 'left'
        },
        animations: []
      },

      // Footer - Left Accent Bar
      {
        id: 's1-footer-bar',
        type: 'text',
        x: '6%',
        y: '92%',
        width: 3,
        height: 16,
        rotation: 0,
        content: '',
        styles: {
          background: '#c99a5b',
          borderRadius: '1px'
        },
        animations: []
      },

      // Footer - Left Tagline
      {
        id: 's1-footer-text',
        type: 'text',
        x: '6.8%',
        y: '91.8%',
        width: 650,
        height: 20,
        rotation: 0,
        content: 'Strategic Real Estate Advisory  •  Senior Living & Wellness Community  •  RR Nagar, Bengaluru',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '600',
          color: '#18181b',
          textAlign: 'left'
        },
        animations: []
      },

      // Footer - Right Slide Counter
      {
        id: 's1-footer-counter',
        type: 'text',
        x: '92%',
        y: '91.8%',
        width: 60,
        height: 20,
        rotation: 0,
        content: '1 / 10',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '700',
          color: '#18181b',
          textAlign: 'right'
        },
        animations: []
      }
    ]
  },
  {
    id: 'slide-2',
    title: 'Slide 2',
    background: '#ffffff',
    transition: 'fade',
    elements: [
      // Top Right Hero Image with soft radial fade
      {
        id: 's2-hero-img',
        type: 'image',
        x: '52%',
        y: '0%',
        width: 620,
        height: 380,
        rotation: 0,
        content: '/senior_living_hero.jpg',
        styles: {
          objectFit: 'cover',
          WebkitMaskImage: 'radial-gradient(ellipse at 80% 30%, rgba(0,0,0,1) 35%, rgba(0,0,0,0.5) 60%, transparent 85%)',
          maskImage: 'radial-gradient(ellipse at 80% 30%, rgba(0,0,0,1) 35%, rgba(0,0,0,0.5) 60%, transparent 85%)'
        },
        animations: []
      },

      // Main Title
      {
        id: 's2-main-title',
        type: 'text',
        x: '4.5%',
        y: '7.5%',
        width: 700,
        height: 115,
        rotation: 0,
        content: 'Demographic Shifts\nUnlock Institutional Demand',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '44px',
          fontWeight: '800',
          color: '#111111',
          textAlign: 'left',
          lineHeight: 1.12,
          letterSpacing: '-1px'
        },
        animations: []
      },

      // Gold Accent Divider Line
      {
        id: 's2-gold-line',
        type: 'text',
        x: '4.5%',
        y: '26.5%',
        width: 75,
        height: 3,
        rotation: 0,
        content: '',
        styles: {
          background: '#c99a5b',
          borderRadius: '2px'
        },
        animations: []
      },

      // Subtitle
      {
        id: 's2-subtitle',
        type: 'text',
        x: '4.5%',
        y: '30%',
        width: 650,
        height: 25,
        rotation: 0,
        content: 'India is on the cusp of a once-in-a-generation senior living opportunity.',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '15px',
          fontWeight: '400',
          color: '#555555',
          textAlign: 'left'
        },
        animations: []
      },

      // ================= CARD 1: RAPIDLY AGING COHORT =================
      // Card 1 Background
      {
        id: 's2-card1-bg',
        type: 'text',
        x: '4.5%',
        y: '42%',
        width: 370,
        height: 340,
        rotation: 0,
        content: '',
        styles: {
          background: '#ffffff',
          border: '1px solid #eef0eb',
          borderRadius: '16px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.06)'
        },
        animations: []
      },
      // Card 1 Top Olive Strip
      {
        id: 's2-card1-topstrip',
        type: 'text',
        x: '4.5%',
        y: '42%',
        width: 370,
        height: 10,
        rotation: 0,
        content: '',
        styles: {
          background: '#3f503b',
          borderRadius: '16px 16px 0 0'
        },
        animations: []
      },
      // Card 1 Icon Badge
      {
        id: 's2-card1-badge',
        type: 'shape',
        x: '16.5%',
        y: '42%',
        width: 54,
        height: 54,
        rotation: 0,
        content: '<div style="width:54px; height:54px; border-radius:50%; background:#ffffff; border:1.5px solid #eed5af; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.08);"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c99a5b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>',
        styles: {
          transform: 'translate(-50%, -50%)'
        },
        animations: []
      },
      // Card 1 Metric
      {
        id: 's2-card1-metric',
        type: 'text',
        x: '6.5%',
        y: '49.5%',
        width: 330,
        height: 40,
        rotation: 0,
        content: '156M → 346M',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '32px',
          fontWeight: '800',
          color: '#b38243',
          textAlign: 'left',
          letterSpacing: '-0.5px'
        },
        animations: []
      },
      // Card 1 Heading
      {
        id: 's2-card1-heading',
        type: 'text',
        x: '6.5%',
        y: '56.5%',
        width: 330,
        height: 20,
        rotation: 0,
        content: 'A RAPIDLY AGING COHORT',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '12px',
          fontWeight: '800',
          color: '#111111',
          letterSpacing: '0.8px',
          textAlign: 'left'
        },
        animations: []
      },
      // Card 1 Bullets
      {
        id: 's2-card1-bullets',
        type: 'text',
        x: '6.5%',
        y: '62%',
        width: 330,
        height: 185,
        rotation: 0,
        content: '• India\'s senior population (aged 60 and above) is poised to more than double from 156.7 million in 2024 to an estimated 346 million by 2050 [1].\n\n• By 2050, seniors will represent nearly 20% of the total national population, making India home to the world\'s second-largest elderly cohort [1].',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '400',
          color: '#333333',
          lineHeight: 1.5,
          textAlign: 'left'
        },
        animations: []
      },

      // ================= CARD 2: STAGGERING MARKET GROWTH =================
      // Card 2 Background
      {
        id: 's2-card2-bg',
        type: 'text',
        x: '35.5%',
        y: '42%',
        width: 370,
        height: 340,
        rotation: 0,
        content: '',
        styles: {
          background: '#ffffff',
          border: '1px solid #eef0eb',
          borderRadius: '16px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.06)'
        },
        animations: []
      },
      // Card 2 Top Olive Strip
      {
        id: 's2-card2-topstrip',
        type: 'text',
        x: '35.5%',
        y: '42%',
        width: 370,
        height: 10,
        rotation: 0,
        content: '',
        styles: {
          background: '#3f503b',
          borderRadius: '16px 16px 0 0'
        },
        animations: []
      },
      // Card 2 Icon Badge
      {
        id: 's2-card2-badge',
        type: 'shape',
        x: '47.5%',
        y: '42%',
        width: 54,
        height: 54,
        rotation: 0,
        content: '<div style="width:54px; height:54px; border-radius:50%; background:#ffffff; border:1.5px solid #eed5af; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.08);"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c99a5b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><polyline points="14 4 18 4 18 8"/></svg></div>',
        styles: {
          transform: 'translate(-50%, -50%)'
        },
        animations: []
      },
      // Card 2 Metric
      {
        id: 's2-card2-metric',
        type: 'text',
        x: '37.5%',
        y: '49.5%',
        width: 330,
        height: 40,
        rotation: 0,
        content: '+300%',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '34px',
          fontWeight: '800',
          color: '#b38243',
          textAlign: 'left'
        },
        animations: []
      },
      // Card 2 Heading
      {
        id: 's2-card2-heading',
        type: 'text',
        x: '37.5%',
        y: '56.5%',
        width: 330,
        height: 20,
        rotation: 0,
        content: 'STAGGERING MARKET GROWTH',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '12px',
          fontWeight: '800',
          color: '#111111',
          letterSpacing: '0.8px',
          textAlign: 'left'
        },
        animations: []
      },
      // Card 2 Bullets
      {
        id: 's2-card2-bullets',
        type: 'text',
        x: '37.5%',
        y: '62%',
        width: 330,
        height: 185,
        rotation: 0,
        content: '• The senior living housing sector is projected to expand by 300% to reach USD 7.7 Billion (INR 64,500 Crores) by 2030 [1].\n\n• The addressable target market is expected to expand from 1.57 million households in 2024 to 2.27 million households by 2030 [1].',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '400',
          color: '#333333',
          lineHeight: 1.5,
          textAlign: 'left'
        },
        animations: []
      },

      // ================= CARD 3: UNPRECEDENTED SUPPLY DEFICIT =================
      // Card 3 Background
      {
        id: 's2-card3-bg',
        type: 'text',
        x: '66.5%',
        y: '42%',
        width: 370,
        height: 340,
        rotation: 0,
        content: '',
        styles: {
          background: '#ffffff',
          border: '1px solid #eef0eb',
          borderRadius: '16px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.06)'
        },
        animations: []
      },
      // Card 3 Top Olive Strip
      {
        id: 's2-card3-topstrip',
        type: 'text',
        x: '66.5%',
        y: '42%',
        width: 370,
        height: 10,
        rotation: 0,
        content: '',
        styles: {
          background: '#3f503b',
          borderRadius: '16px 16px 0 0'
        },
        animations: []
      },
      // Card 3 Icon Badge
      {
        id: 's2-card3-badge',
        type: 'shape',
        x: '78.5%',
        y: '42%',
        width: 54,
        height: 54,
        rotation: 0,
        content: '<div style="width:54px; height:54px; border-radius:50%; background:#ffffff; border:1.5px solid #eed5af; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.08);"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c99a5b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg></div>',
        styles: {
          transform: 'translate(-50%, -50%)'
        },
        animations: []
      },
      // Card 3 Metric
      {
        id: 's2-card3-metric',
        type: 'text',
        x: '68.5%',
        y: '49.5%',
        width: 330,
        height: 40,
        rotation: 0,
        content: '1.3% vs 11%',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '32px',
          fontWeight: '800',
          color: '#b38243',
          textAlign: 'left'
        },
        animations: []
      },
      // Card 3 Heading
      {
        id: 's2-card3-heading',
        type: 'text',
        x: '68.5%',
        y: '56.5%',
        width: 330,
        height: 20,
        rotation: 0,
        content: 'UNPRECEDENTED SUPPLY DEFICIT',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '12px',
          fontWeight: '800',
          color: '#111111',
          letterSpacing: '0.8px',
          textAlign: 'left'
        },
        animations: []
      },
      // Card 3 Bullets
      {
        id: 's2-card3-bullets',
        type: 'text',
        x: '68.5%',
        y: '62%',
        width: 330,
        height: 185,
        rotation: 0,
        content: '• Organized senior living penetration in India stands at a mere 1.3%, compared to 6% in the US and 11% in the UK, signaling massive blue-ocean potential [1].\n\n• Southern India commands a massive 60% of the national market share due to accelerated aging, high social acceptance, and strong NRI parent-care demand [1].',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '400',
          color: '#333333',
          lineHeight: 1.5,
          textAlign: 'left'
        },
        animations: []
      },

      // Footer - Left Accent Bar
      {
        id: 's2-footer-bar',
        type: 'text',
        x: '4.5%',
        y: '93%',
        width: 3,
        height: 16,
        rotation: 0,
        content: '',
        styles: {
          background: '#c99a5b',
          borderRadius: '1px'
        },
        animations: []
      },

      // Footer - Left Tagline
      {
        id: 's2-footer-text',
        type: 'text',
        x: '5.3%',
        y: '92.8%',
        width: 650,
        height: 20,
        rotation: 0,
        content: 'Strategic Real Estate Advisory  •  Senior Living & Wellness Community  •  RR Nagar, Bengaluru',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '600',
          color: '#18181b',
          textAlign: 'left'
        },
        animations: []
      },

      // Footer - Right Slide Counter
      {
        id: 's2-footer-counter',
        type: 'text',
        x: '92%',
        y: '92.8%',
        width: 60,
        height: 20,
        rotation: 0,
        content: '2 / 10',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '700',
          color: '#18181b',
          textAlign: 'right'
        },
        animations: []
      }
    ]
  },
    {
    id: 'slide-3',
    title: 'Slide 3',
    background: '#faf9f7',
    transition: 'fade',
    elements: [
      // 1. Right-side Aerial Resort Photo
      {
        id: 's3-img',
        type: 'image',
        x: 0,
        y: 0,
        width: 1280,
        height: 720,
        rotation: 0,
        content: '/slide-phtos/slide-3.webp',
        styles: { objectFit: 'cover' },
        animations: [
          { type: 'kenburns', duration: 20000, delay: 0, easing: 'linear' }
        ]
      },

      // 2. Left Curved Ivory Mask with Gold Border Line
      {
        id: 's3-mask',
        type: 'shape',
        x: 0,
        y: 0,
        width: 580,
        height: 720,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 720" width="100%" height="100%" preserveAspectRatio="none"><path d="M0,0 L440,0 C550,220 560,500 420,720 L0,720 Z" fill="#faf9f7" /><path d="M440,0 C550,220 560,500 420,720" fill="none" stroke="#c99a5b" stroke-width="3" /></svg>',
        styles: {},
        animations: []
      },

      // 3. Title
      {
        id: 's3-title',
        type: 'text',
        x: 55,
        y: 50,
        width: 420,
        height: 120,
        rotation: 0,
        content: 'SITE POTENTIAL\nOPTIMIZED FOR\nHIGH-END WELLNESS',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '32px',
          fontWeight: '900',
          color: '#111111',
          textAlign: 'left',
          lineHeight: 1.15,
          letterSpacing: '-0.5px'
        },
        animations: []
      },

      // 6. Gold Line under title
      {
        id: 's3-gold-line',
        type: 'text',
        x: 55,
        y: 178,
        width: 70,
        height: 3,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '2px' },
        animations: []
      },

      // ITEM 1: Location
      {
        id: 's3-i1-icon',
        type: 'shape',
        x: 55,
        y: 205,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#3e5138"/><g transform="translate(12, 12)" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2C6.13 2 3 5.13 3 9c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7z"/><circle cx="10" cy="9" r="2.5"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's3-i1-title',
        type: 'text',
        x: 112,
        y: 206,
        width: 330,
        height: 20,
        rotation: 0,
        content: 'PRIMORDIAL LOCATION & CONTIGUOUS PARCEL',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '12px',
          fontWeight: '800',
          color: '#3e5138',
          textAlign: 'left',
          letterSpacing: '0.4px'
        },
        animations: []
      },
      {
        id: 's3-i1-desc',
        type: 'text',
        x: 112,
        y: 228,
        width: 330,
        height: 75,
        rotation: 0,
        content: 'Located in the quiet residential canopy of RR Nagar, Bengaluru, this high-potential contiguous land parcel of 1.78 acres is uniquely positioned for a premium senior living campus. The development model is designed to maximize both resident health and physical land utilization.',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '10.5px',
          fontWeight: '500',
          color: '#555555',
          textAlign: 'left',
          lineHeight: 1.45
        },
        animations: []
      },

      // ITEM 2: Layout
      {
        id: 's3-i2-icon',
        type: 'shape',
        x: 55,
        y: 315,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#3e5138"/><g transform="translate(12, 12)" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="8" width="8" height="12" rx="1"/><rect x="10" y="2" width="8" height="18" rx="1"/><line x1="5" y1="11" x2="7" y2="11"/><line x1="5" y1="15" x2="7" y2="15"/><line x1="13" y1="6" x2="15" y2="6"/><line x1="13" y1="10" x2="15" y2="10"/><line x1="13" y1="14" x2="15" y2="14"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's3-i2-title',
        type: 'text',
        x: 112,
        y: 316,
        width: 330,
        height: 20,
        rotation: 0,
        content: 'G+7 LOW-DENSITY LAYOUT',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '12px',
          fontWeight: '800',
          color: '#3e5138',
          textAlign: 'left',
          letterSpacing: '0.4px'
        },
        animations: []
      },
      {
        id: 's3-i2-desc',
        type: 'text',
        x: 112,
        y: 338,
        width: 330,
        height: 50,
        rotation: 0,
        content: 'A low-rise profile that creates an non-intimidating, peaceful, home-like presence on the skyline.',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '10.5px',
          fontWeight: '500',
          color: '#555555',
          textAlign: 'left',
          lineHeight: 1.45
        },
        animations: []
      },

      // ITEM 3: Pedestrian
      {
        id: 's3-i3-icon',
        type: 'shape',
        x: 55,
        y: 405,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#3e5138"/><g transform="translate(12, 12)" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="4" r="2.5"/><path d="M7 21l3-7 3 3v5"/><path d="M14 13l-4-4-3 3"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's3-i3-title',
        type: 'text',
        x: 112,
        y: 406,
        width: 330,
        height: 20,
        rotation: 0,
        content: '100% PEDESTRIAN-FIRST GROUND LEVEL',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '12px',
          fontWeight: '800',
          color: '#3e5138',
          textAlign: 'left',
          letterSpacing: '0.4px'
        },
        animations: []
      },
      {
        id: 's3-i3-desc',
        type: 'text',
        x: 112,
        y: 428,
        width: 330,
        height: 75,
        rotation: 0,
        content: 'By building 3 comprehensive basements, all vehicle parking, medical delivery lanes, and service access are completely routed underground. The ground level remains 100% vehicle-free, safe, and whisper-quiet.',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '10.5px',
          fontWeight: '500',
          color: '#555555',
          textAlign: 'left',
          lineHeight: 1.45
        },
        animations: []
      },

      // FLOATING STATS CARD (White Card with 5 Metric Columns)
      {
        id: 's3-stats-bg',
        type: 'text',
        x: 450,
        y: 535,
        width: 775,
        height: 125,
        rotation: 0,
        content: '',
        styles: {
          background: '#ffffff',
          borderRadius: '12px',
          boxShadow: '0 12px 35px rgba(0,0,0,0.12)',
          borderBottom: '4px solid #c99a5b'
        },
        animations: []
      },

      // Vertical Dividers
      { id: 's3-v1', type: 'text', x: 605, y: 555, width: 1, height: 80, rotation: 0, content: '', styles: { borderRight: '1px solid #f0ede6' }, animations: [] },
      { id: 's3-v2', type: 'text', x: 760, y: 555, width: 1, height: 80, rotation: 0, content: '', styles: { borderRight: '1px solid #f0ede6' }, animations: [] },
      { id: 's3-v3', type: 'text', x: 915, y: 555, width: 1, height: 80, rotation: 0, content: '', styles: { borderRight: '1px solid #f0ede6' }, animations: [] },
      { id: 's3-v4', type: 'text', x: 1070, y: 555, width: 1, height: 80, rotation: 0, content: '', styles: { borderRight: '1px solid #f0ede6' }, animations: [] },

      // Stat Col 1: 77,537 SQ.FT
      {
        id: 's3-sc1-icon',
        type: 'shape',
        x: 512,
        y: 546,
        width: 30,
        height: 30,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#3e5138"/><g transform="translate(8, 8)" stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="12" height="12" rx="1.5"/><line x1="2" y1="14" x2="14" y2="2"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's3-sc1-v',
        type: 'text',
        x: 450,
        y: 582,
        width: 155,
        height: 22,
        rotation: 0,
        content: '77,537 SQ.FT',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '16px',
          fontWeight: '900',
          color: '#1a1a1a',
          textAlign: 'center'
        },
        animations: []
      },
      {
        id: 's3-sc1-l',
        type: 'text',
        x: 450,
        y: 606,
        width: 155,
        height: 40,
        rotation: 0,
        content: 'Land Area\n(Approx. 1.78 Acres)',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '10px',
          fontWeight: '600',
          color: '#666666',
          textAlign: 'center',
          lineHeight: 1.25
        },
        animations: []
      },

      // Stat Col 2: 3.58
      {
        id: 's3-sc2-icon',
        type: 'shape',
        x: 667,
        y: 546,
        width: 30,
        height: 30,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#3e5138"/><g transform="translate(8, 8)" stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's3-sc2-v',
        type: 'text',
        x: 605,
        y: 582,
        width: 155,
        height: 22,
        rotation: 0,
        content: '3.58',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '18px',
          fontWeight: '900',
          color: '#1a1a1a',
          textAlign: 'center'
        },
        animations: []
      },
      {
        id: 's3-sc2-l',
        type: 'text',
        x: 605,
        y: 606,
        width: 155,
        height: 40,
        rotation: 0,
        content: 'Permissible FSI\n(Optimal Optimization)',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '10px',
          fontWeight: '600',
          color: '#666666',
          textAlign: 'center',
          lineHeight: 1.25
        },
        animations: []
      },

      // Stat Col 3: ~277,194 SQ.FT
      {
        id: 's3-sc3-icon',
        type: 'shape',
        x: 822,
        y: 546,
        width: 30,
        height: 30,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#3e5138"/><g transform="translate(8, 8)" stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="6" height="9"/><rect x="8" y="2" width="6" height="13"/><line x1="4" y1="8" x2="6" y2="8"/><line x1="4" y1="11" x2="6" y2="11"/><line x1="10" y1="5" x2="12" y2="5"/><line x1="10" y1="8" x2="12" y2="8"/><line x1="10" y1="11" x2="12" y2="11"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's3-sc3-v',
        type: 'text',
        x: 760,
        y: 582,
        width: 155,
        height: 22,
        rotation: 0,
        content: '~277,194 SQ.FT',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '14.5px',
          fontWeight: '900',
          color: '#1a1a1a',
          textAlign: 'center'
        },
        animations: []
      },
      {
        id: 's3-sc3-l',
        type: 'text',
        x: 760,
        y: 606,
        width: 155,
        height: 40,
        rotation: 0,
        content: 'Approximate\nPremium Saleable Area',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '10px',
          fontWeight: '600',
          color: '#666666',
          textAlign: 'center',
          lineHeight: 1.25
        },
        animations: []
      },

      // Stat Col 4: 3 BASEMENTS + G + 7 FLOORS
      {
        id: 's3-sc4-icon',
        type: 'shape',
        x: 977,
        y: 546,
        width: 30,
        height: 30,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#3e5138"/><g transform="translate(8, 8)" stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6l6-3 6 3-6 3-6-3z"/><path d="M2 10l6 3 6-3"/><path d="M2 14l6 3 6-3"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's3-sc4-v',
        type: 'text',
        x: 915,
        y: 580,
        width: 155,
        height: 24,
        rotation: 0,
        content: '3 BASEMENTS\n+ G + 7 FLOORS',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '900',
          color: '#1a1a1a',
          textAlign: 'center',
          lineHeight: 1.15
        },
        animations: []
      },
      {
        id: 's3-sc4-l',
        type: 'text',
        x: 915,
        y: 608,
        width: 155,
        height: 38,
        rotation: 0,
        content: 'Configuration\nProfile',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '10px',
          fontWeight: '600',
          color: '#666666',
          textAlign: 'center',
          lineHeight: 1.25
        },
        animations: []
      },

      // Stat Col 5: 100% PEDESTRIAN
      {
        id: 's3-sc5-icon',
        type: 'shape',
        x: 1132,
        y: 546,
        width: 30,
        height: 30,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#3e5138"/><g transform="translate(8, 8)" stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="3" r="1.8"/><path d="M5 14l3-5 2 2v4"/><path d="M11 8l-3-3-2 2"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's3-sc5-v',
        type: 'text',
        x: 1070,
        y: 580,
        width: 155,
        height: 24,
        rotation: 0,
        content: '100%\nPEDESTRIAN',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '12px',
          fontWeight: '900',
          color: '#1a1a1a',
          textAlign: 'center',
          lineHeight: 1.15
        },
        animations: []
      },
      {
        id: 's3-sc5-l',
        type: 'text',
        x: 1070,
        y: 608,
        width: 155,
        height: 38,
        rotation: 0,
        content: 'Ground Level\nCampus Blueprint',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '10px',
          fontWeight: '600',
          color: '#666666',
          textAlign: 'center',
          lineHeight: 1.25
        },
        animations: []
      },

      // Footer - Left Accent Bar
      {
        id: 's3-footer-bar',
        type: 'text',
        x: '4.5%',
        y: '93%',
        width: 3,
        height: 16,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '1px' },
        animations: []
      },
      // Footer - Left Tagline
      {
        id: 's3-footer-text',
        type: 'text',
        x: '5.3%',
        y: '92.8%',
        width: 650,
        height: 20,
        rotation: 0,
        content: 'Strategic Real Estate Advisory  •  Senior Living & Wellness Community  •  RR Nagar, Bengaluru',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '600',
          color: '#18181b',
          textAlign: 'left'
        },
        animations: []
      },
      // Footer - Right Slide Counter
      {
        id: 's3-footer-counter',
        type: 'text',
        x: '92%',
        y: '92.8%',
        width: 60,
        height: 20,
        rotation: 0,
        content: '3 / 10',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '11px',
          fontWeight: '700',
          color: '#18181b',
          textAlign: 'right'
        },
        animations: []
      }
    ]
  }
  ,
  {
    id: 'slide-4',
    title: 'Slide 4',
    background: '#faf9f7',
    transition: 'fade',
    elements: [
      // Right-side Top Image with soft gradient edge
      {
        id: 's4-top-img',
        type: 'image',
        x: 560,
        y: 0,
        width: 720,
        height: 300,
        rotation: 0,
        content: '/slide-phtos/slide-04/slide-04-01.webp',
        styles: { 
          objectFit: 'cover',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 40%)',
          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 40%)'
        },
        animations: []
      },

      // Main Headline
      {
        id: 's4-title',
        type: 'text',
        x: 55,
        y: 60,
        width: 600,
        height: 100,
        rotation: 0,
        content: "Bengaluru's Benchmark\nSenior Wellness Destination",
        styles: {
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '42px',
          fontWeight: '800',
          color: '#222222',
          textAlign: 'left',
          lineHeight: 1.15
        },
        animations: []
      },

      // Gold Divider Line
      {
        id: 's4-gold-line',
        type: 'text',
        x: 55,
        y: 175,
        width: 70,
        height: 3,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '2px' },
        animations: []
      },

      // Subtitle
      {
        id: 's4-subtitle',
        type: 'text',
        x: 55,
        y: 195,
        width: 600,
        height: 30,
        rotation: 0,
        content: 'A thoughtfully designed continuum of care for every stage of senior living.',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '14px',
          fontWeight: '500',
          color: '#555555',
          textAlign: 'left'
        },
        animations: []
      },

      // --- CARD 1 ---
      {
        id: 's4-c1-bg',
        type: 'text',
        x: 55,
        y: 250,
        width: 370,
        height: 380,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' },
        animations: []
      },
      {
        id: 's4-c1-img',
        type: 'image',
        x: 55,
        y: 250,
        width: 370,
        height: 140,
        rotation: 0,
        content: '/slide-phtos/slide-04/slide-04-02.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' },
        animations: []
      },
      {
        id: 's4-c1-icon',
        type: 'shape',
        x: 240, // 65 + 185
        y: 390, // 250 + 140
        width: 54,
        height: 54,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 54"><circle cx="27" cy="27" r="25" fill="#3e5138" stroke="#ffffff" stroke-width="4"/><g transform="translate(14, 14)" stroke="#eed4a2" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' },
        animations: []
      },
      {
        id: 's4-c1-tag',
        type: 'text',
        x: 80,
        y: 430,
        width: 320,
        height: 20,
        rotation: 0,
        content: 'PHASE I',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '800', color: '#c99a5b', textAlign: 'left', letterSpacing: '1px' },
        animations: []
      },
      {
        id: 's4-c1-title',
        type: 'text',
        x: 80,
        y: 450,
        width: 320,
        height: 25,
        rotation: 0,
        content: 'Active Independent Living',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's4-c1-sub',
        type: 'text',
        x: 80,
        y: 480,
        width: 320,
        height: 20,
        rotation: 0,
        content: 'Autonomy & Socialization',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '12px', fontStyle: 'italic', fontWeight: '500', color: '#666666', textAlign: 'left' },
        animations: []
      },
      {
        id: 's4-c1-div',
        type: 'text',
        x: 80,
        y: 510,
        width: 320,
        height: 1,
        rotation: 0,
        content: '',
        styles: { background: '#e2e8f0' },
        animations: []
      },
      {
        id: 's4-c1-desc',
        type: 'text',
        x: 80,
        y: 525,
        width: 320,
        height: 90,
        rotation: 0,
        content: 'Designed for independent, active seniors who desire a maintenance-free, premium lifestyle. Features age-friendly interior detailing, zero-trip thresholds, grab bars, wide doorways, and elegant, high-end design finishes [1, 3].',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#444444', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },

      // --- CARD 2 ---
      {
        id: 's4-c2-bg',
        type: 'text',
        x: 455,
        y: 250,
        width: 370,
        height: 380,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' },
        animations: []
      },
      {
        id: 's4-c2-img',
        type: 'image',
        x: 455,
        y: 250,
        width: 370,
        height: 140,
        rotation: 0,
        content: '/slide-phtos/slide-04/slide-04-03.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' },
        animations: []
      },
      {
        id: 's4-c2-icon',
        type: 'shape',
        x: 640, // 655 + 185
        y: 390,
        width: 54,
        height: 54,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 54"><circle cx="27" cy="27" r="25" fill="#3e5138" stroke="#ffffff" stroke-width="4"/><g transform="translate(14, 14)" stroke="#eed4a2" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' },
        animations: []
      },
      {
        id: 's4-c2-tag',
        type: 'text',
        x: 480,
        y: 430,
        width: 320,
        height: 20,
        rotation: 0,
        content: 'PHASE II',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '800', color: '#c99a5b', textAlign: 'left', letterSpacing: '1px' },
        animations: []
      },
      {
        id: 's4-c2-title',
        type: 'text',
        x: 480,
        y: 450,
        width: 320,
        height: 25,
        rotation: 0,
        content: 'Assisted Care Wings',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's4-c2-sub',
        type: 'text',
        x: 480,
        y: 480,
        width: 320,
        height: 20,
        rotation: 0,
        content: 'Dignified Support',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '12px', fontStyle: 'italic', fontWeight: '500', color: '#666666', textAlign: 'left' },
        animations: []
      },
      {
        id: 's4-c2-div',
        type: 'text',
        x: 480,
        y: 510,
        width: 320,
        height: 1,
        rotation: 0,
        content: '',
        styles: { background: '#e2e8f0' },
        animations: []
      },
      {
        id: 's4-c2-desc',
        type: 'text',
        x: 480,
        y: 525,
        width: 320,
        height: 90,
        rotation: 0,
        content: 'Private, highly secure residential wings providing professional, respectful assistance with activities of daily living (bathing, dressing, medication management). Built to respect privacy while maintaining absolute resident safety [1, 3].',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#444444', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },

      // --- CARD 3 ---
      {
        id: 's4-c3-bg',
        type: 'text',
        x: 855,
        y: 250,
        width: 370,
        height: 380,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' },
        animations: []
      },
      {
        id: 's4-c3-img',
        type: 'image',
        x: 855,
        y: 250,
        width: 370,
        height: 140,
        rotation: 0,
        content: '/slide-phtos/slide-04/slide-04-04.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' },
        animations: []
      },
      {
        id: 's4-c3-icon',
        type: 'shape',
        x: 1040, // 855 + 185
        y: 390,
        width: 54,
        height: 54,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 54"><circle cx="27" cy="27" r="25" fill="#3e5138" stroke="#ffffff" stroke-width="4"/><g transform="translate(14, 14)" stroke="#eed4a2" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' },
        animations: []
      },
      {
        id: 's4-c3-tag',
        type: 'text',
        x: 880,
        y: 430,
        width: 320,
        height: 20,
        rotation: 0,
        content: 'PHASE III',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '800', color: '#c99a5b', textAlign: 'left', letterSpacing: '1px' },
        animations: []
      },
      {
        id: 's4-c3-title',
        type: 'text',
        x: 880,
        y: 450,
        width: 320,
        height: 25,
        rotation: 0,
        content: 'Integrated Healthcare',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's4-c3-sub',
        type: 'text',
        x: 880,
        y: 480,
        width: 320,
        height: 20,
        rotation: 0,
        content: 'Comprehensive Medical Safety',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '12px', fontStyle: 'italic', fontWeight: '500', color: '#666666', textAlign: 'left' },
        animations: []
      },
      {
        id: 's4-c3-div',
        type: 'text',
        x: 880,
        y: 510,
        width: 320,
        height: 1,
        rotation: 0,
        content: '',
        styles: { background: '#e2e8f0' },
        animations: []
      },
      {
        id: 's4-c3-desc',
        type: 'text',
        x: 880,
        y: 525,
        width: 320,
        height: 90,
        rotation: 0,
        content: 'Featuring a state-of-the-art on-site wellness clinic, 24/7 emergency nursing response, geriatric specialist consultation suites, a physiotherapy unit, and tie-ups with leading multi-specialty hospitals [3].',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#444444', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },

      // Footer - Left Accent Bar
      {
        id: 's4-footer-bar',
        type: 'text',
        x: 55,
        y: 680,
        width: 3,
        height: 16,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '1px' },
        animations: []
      },
      // Footer - Left Tagline
      {
        id: 's4-footer-text',
        type: 'text',
        x: 68,
        y: 678,
        width: 650,
        height: 20,
        rotation: 0,
        content: 'Strategic Real Estate Advisory  •  Senior Living & Wellness Community  •  RR Nagar, Bengaluru',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '600', color: '#18181b', textAlign: 'left' },
        animations: []
      },
      // Footer - Right Slide Counter
      {
        id: 's4-footer-counter',
        type: 'text',
        x: 1165,
        y: 678,
        width: 60,
        height: 20,
        rotation: 0,
        content: '4 / 10',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '700', color: '#18181b', textAlign: 'right' },
        animations: []
      }
    ]
  }
  ,
  {
    id: 'slide-5',
    title: 'Slide 5',
    background: '#faf9f7',
    transition: 'fade',
    elements: [
      // Right-side Top Image with soft gradient edge
      {
        id: 's5-top-img',
        type: 'image',
        x: 480,
        y: 0,
        width: 800,
        height: 380,
        rotation: 0,
        content: '/slide-phtos/slide-05/slide-05-1.webp',
        styles: { 
          objectFit: 'cover',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,1) 100%), linear-gradient(to bottom, rgba(0,0,0,1) 60%, transparent 100%)',
          WebkitMaskComposite: 'source-in',
          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 30%)'
        },
        animations: []
      },

      // Main Headline
      {
        id: 's5-title',
        type: 'text',
        x: 45,
        y: 55,
        width: 600,
        height: 100,
        rotation: 0,
        content: "World-Class Infrastructure\nfor Active Aging",
        styles: {
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '42px',
          fontWeight: '800',
          color: '#121212',
          textAlign: 'left',
          lineHeight: 1.15
        },
        animations: []
      },

      // Gold Divider Line
      {
        id: 's5-gold-line',
        type: 'text',
        x: 45,
        y: 165,
        width: 70,
        height: 3,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '2px' },
        animations: []
      },
      // Gold dot after line
      {
        id: 's5-gold-dot',
        type: 'text',
        x: 125,
        y: 164,
        width: 5,
        height: 5,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '50%' },
        animations: []
      },

      // Subtitle
      {
        id: 's5-subtitle',
        type: 'text',
        x: 45,
        y: 190,
        width: 450,
        height: 50,
        rotation: 0,
        content: 'Thoughtfully designed spaces and services that elevate\nwellness, connection, and peace of mind.',
        styles: {
          fontFamily: 'Montserrat, "Montserrat Fallback", system-ui, sans-serif',
          fontSize: '15px',
          fontWeight: '500',
          color: '#555555',
          textAlign: 'left',
          lineHeight: 1.5
        },
        animations: []
      },

      // --- CARD 1 ---
      {
        id: 's5-c1-bg',
        type: 'text',
        x: 45,
        y: 280,
        width: 280,
        height: 370,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '4px', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' },
        animations: []
      },
      {
        id: 's5-c1-img',
        type: 'image',
        x: 45,
        y: 280,
        width: 280,
        height: 150,
        rotation: 0,
        content: '/slide-phtos/slide-05/slide-05-2.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '4px', borderTopRightRadius: '4px' },
        animations: []
      },
      {
        id: 's5-c1-icon',
        type: 'shape',
        x: 185, // 45 + 140
        y: 430, // 280 + 150
        width: 56,
        height: 56,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#ffffff" stroke="#eed4a2" stroke-width="1.5"/><g stroke="#c99a5b" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 34h28 M28 18v-4 M18 30A10 10 0 0 1 38 30Z"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.06))' },
        animations: []
      },
      {
        id: 's5-c1-bar',
        type: 'text',
        x: 65,
        y: 480,
        width: 4,
        height: 25,
        rotation: 0,
        content: '',
        styles: { background: '#617a55', borderRadius: '2px' },
        animations: []
      },
      {
        id: 's5-c1-title',
        type: 'text',
        x: 80,
        y: 482,
        width: 230,
        height: 25,
        rotation: 0,
        content: 'Social & Dining Hub',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '16px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's5-c1-desc',
        type: 'text',
        x: 65,
        y: 530,
        width: 240,
        height: 100,
        rotation: 0,
        content: 'Private clubhouse, fine-dining restaurant, premium organic café, multipurpose community hall, library, and elegant guest suites for visiting families.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#444444', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },
      {
        id: 's5-c1-num',
        type: 'text',
        x: 255,
        y: 605,
        width: 50,
        height: 40,
        rotation: 0,
        content: '01',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '32px', fontWeight: '800', color: '#e8d8c0', textAlign: 'right' },
        animations: []
      },

      // --- CARD 2 ---
      {
        id: 's5-c2-bg',
        type: 'text',
        x: 345,
        y: 280,
        width: 280,
        height: 370,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '4px', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' },
        animations: []
      },
      {
        id: 's5-c2-img',
        type: 'image',
        x: 345,
        y: 280,
        width: 280,
        height: 150,
        rotation: 0,
        content: '/slide-phtos/slide-05/slide-05-3.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '4px', borderTopRightRadius: '4px' },
        animations: []
      },
      {
        id: 's5-c2-icon',
        type: 'shape',
        x: 485, // 345 + 140
        y: 430,
        width: 56,
        height: 56,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#ffffff" stroke="#eed4a2" stroke-width="1.5"/><g stroke="#c99a5b" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M28 20v6 M24 20v6 M32 20v6 M20 28A12 12 0 0 0 36 28 Z M28 14A3 3 0 1 0 28 8 3 3 0 0 0 28 14 Z"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.06))' },
        animations: []
      },
      {
        id: 's5-c2-bar',
        type: 'text',
        x: 365,
        y: 480,
        width: 4,
        height: 25,
        rotation: 0,
        content: '',
        styles: { background: '#cf9a5a', borderRadius: '2px' },
        animations: []
      },
      {
        id: 's5-c2-title',
        type: 'text',
        x: 380,
        y: 482,
        width: 230,
        height: 25,
        rotation: 0,
        content: 'Holistic Active Wellness',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '16px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's5-c2-desc',
        type: 'text',
        x: 365,
        y: 530,
        width: 240,
        height: 100,
        rotation: 0,
        content: 'Yoga & meditation pavilions, high-end physical fitness center, secure paved reflexology walking tracks, and organized indoor games room.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#444444', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },
      {
        id: 's5-c2-num',
        type: 'text',
        x: 555,
        y: 605,
        width: 50,
        height: 40,
        rotation: 0,
        content: '02',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '32px', fontWeight: '800', color: '#e8d8c0', textAlign: 'right' },
        animations: []
      },

      // --- CARD 3 ---
      {
        id: 's5-c3-bg',
        type: 'text',
        x: 645,
        y: 280,
        width: 280,
        height: 370,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '4px', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' },
        animations: []
      },
      {
        id: 's5-c3-img',
        type: 'image',
        x: 645,
        y: 280,
        width: 280,
        height: 150,
        rotation: 0,
        content: '/slide-phtos/slide-05/slide-05-4.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '4px', borderTopRightRadius: '4px' },
        animations: []
      },
      {
        id: 's5-c3-icon',
        type: 'shape',
        x: 785, // 645 + 140
        y: 430,
        width: 56,
        height: 56,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#ffffff" stroke="#eed4a2" stroke-width="1.5"/><g stroke="#c99a5b" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 18v6A10 10 0 0 0 42 24v-6 M32 34v6 M32 40a4 4 0 1 0 8 0 4 4 0 1 0 -8 0"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.06))' },
        animations: []
      },
      {
        id: 's5-c3-bar',
        type: 'text',
        x: 665,
        y: 480,
        width: 4,
        height: 25,
        rotation: 0,
        content: '',
        styles: { background: '#617a55', borderRadius: '2px' },
        animations: []
      },
      {
        id: 's5-c3-title',
        type: 'text',
        x: 680,
        y: 482,
        width: 230,
        height: 25,
        rotation: 0,
        content: 'Discreet Medical Infrastructure',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '15px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left', letterSpacing: '-0.3px' },
        animations: []
      },
      {
        id: 's5-c3-desc',
        type: 'text',
        x: 665,
        y: 530,
        width: 240,
        height: 100,
        rotation: 0,
        content: 'Fully equipped wellness and medical clinic, specialized physiotherapy wing, on-site diagnostics/pharmacy, and doctor-on-call suites.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#444444', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },
      {
        id: 's5-c3-num',
        type: 'text',
        x: 855,
        y: 605,
        width: 50,
        height: 40,
        rotation: 0,
        content: '03',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '32px', fontWeight: '800', color: '#e8d8c0', textAlign: 'right' },
        animations: []
      },

      // --- CARD 4 ---
      {
        id: 's5-c4-bg',
        type: 'text',
        x: 945,
        y: 280,
        width: 280,
        height: 370,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '4px', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' },
        animations: []
      },
      {
        id: 's5-c4-img',
        type: 'image',
        x: 945,
        y: 280,
        width: 280,
        height: 150,
        rotation: 0,
        content: '/slide-phtos/slide-05/slide-05-5.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '4px', borderTopRightRadius: '4px' },
        animations: []
      },
      {
        id: 's5-c4-icon',
        type: 'shape',
        x: 1085, // 945 + 140
        y: 430,
        width: 56,
        height: 56,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#ffffff" stroke="#eed4a2" stroke-width="1.5"/><g stroke="#c99a5b" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M28 14L16 18v10c0 8 12 14 12 14s12-6 12-14V18z M22 28l4 4 8-8"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.06))' },
        animations: []
      },
      {
        id: 's5-c4-bar',
        type: 'text',
        x: 965,
        y: 480,
        width: 4,
        height: 25,
        rotation: 0,
        content: '',
        styles: { background: '#cf9a5a', borderRadius: '2px' },
        animations: []
      },
      {
        id: 's5-c4-title',
        type: 'text',
        x: 980,
        y: 482,
        width: 230,
        height: 25,
        rotation: 0,
        content: 'Continuous Security Shield',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '15px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left', letterSpacing: '-0.2px' },
        animations: []
      },
      {
        id: 's5-c4-desc',
        type: 'text',
        x: 965,
        y: 530,
        width: 240,
        height: 100,
        rotation: 0,
        content: '24/7 monitored campus, emergency panic response buttons in every unit, comprehensive CCTV, and trained first-responders always on duty.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#444444', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },
      {
        id: 's5-c4-num',
        type: 'text',
        x: 1155,
        y: 605,
        width: 50,
        height: 40,
        rotation: 0,
        content: '04',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '32px', fontWeight: '800', color: '#e8d8c0', textAlign: 'right' },
        animations: []
      },

      // Footer - Logo icon
      {
        id: 's5-footer-logo',
        type: 'shape',
        x: 45,
        y: 676,
        width: 20,
        height: 20,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#c99a5b" stroke-width="1.5"><path d="M4 22V6l8-4 8 4v16 M8 22v-4a2 2 0 0 1 4 0v4 M10 10h4 M10 14h4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        styles: {},
        animations: []
      },
      // Footer - Text
      {
        id: 's5-footer-text',
        type: 'text',
        x: 75,
        y: 680,
        width: 650,
        height: 20,
        rotation: 0,
        content: 'Strategic Real Estate Advisory  •  Senior Living & Wellness Community  •  RR Nagar, Bengaluru',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '10px', fontWeight: '600', color: '#888888', textAlign: 'left' },
        animations: []
      },
      // Footer - Right Slide Counter
      {
        id: 's5-footer-counter',
        type: 'text',
        x: 1165,
        y: 680,
        width: 60,
        height: 20,
        rotation: 0,
        content: '5 / 10',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '700', color: '#18181b', textAlign: 'right' },
        animations: []
      }
    ]
  }
  ,
  {
    id: 'slide-6',
    title: 'Slide 6',
    background: '#faf9f7',
    transition: 'fade',
    elements: [
      // Right-side Top Image with soft gradient edge
      {
        id: 's6-top-img',
        type: 'image',
        x: 500,
        y: 0,
        width: 780,
        height: 440,
        rotation: 0,
        content: '/slide-phtos/slide-6.webp',
        styles: { 
          objectFit: 'cover',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,1) 100%), linear-gradient(to bottom, rgba(0,0,0,1) 60%, transparent 100%)',
          WebkitMaskComposite: 'source-in',
          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 30%)'
        },
        animations: []
      },

      // Main Headline
      {
        id: 's6-title',
        type: 'text',
        x: 45,
        y: 60,
        width: 600,
        height: 100,
        rotation: 0,
        content: "Unlocking Superior\nReal Estate Pricing Power",
        styles: {
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '42px',
          fontWeight: '800',
          color: '#121212',
          textAlign: 'left',
          lineHeight: 1.15
        },
        animations: []
      },

      // Gold Divider Line
      {
        id: 's6-gold-line',
        type: 'text',
        x: 45,
        y: 170,
        width: 70,
        height: 3,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '2px' },
        animations: []
      },
      // Gold dot after line
      {
        id: 's6-gold-dot',
        type: 'text',
        x: 125,
        y: 169,
        width: 5,
        height: 5,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '50%' },
        animations: []
      },

      // Left Column Header
      {
        id: 's6-left-header',
        type: 'text',
        x: 45,
        y: 220,
        width: 400,
        height: 20,
        rotation: 0,
        content: 'DEMOGRAPHIC DRIVERS BOOSTING VALUE',
        styles: {
          fontFamily: 'Montserrat, system-ui, sans-serif',
          fontSize: '14px',
          fontWeight: '800',
          color: '#617a55',
          textAlign: 'left',
          letterSpacing: '0.5px'
        },
        animations: []
      },

      // --- Left Item 1 ---
      {
        id: 's6-l1-icon',
        type: 'shape',
        x: 45,
        y: 260,
        width: 60,
        height: 60,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#546548"/><g stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M30 42v-4a8 8 0 0 0-16 0v4 M22 30a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M46 42v-4a8 8 0 0 0-11-7.5 M38 30a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's6-l1-title',
        type: 'text',
        x: 125,
        y: 265,
        width: 350,
        height: 25,
        rotation: 0,
        content: 'Rising Urban Life Expectancy',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's6-l1-desc',
        type: 'text',
        x: 125,
        y: 295,
        width: 340,
        height: 50,
        rotation: 0,
        content: 'Longer active lifespans translate to decades of continuous demand for structured retirement environments [2].',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '500', color: '#333333', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },
      {
        id: 's6-l1-div',
        type: 'text',
        x: 45,
        y: 360,
        width: 420,
        height: 1,
        rotation: 0,
        content: '',
        styles: { background: '#e2e8f0' },
        animations: []
      },

      // --- Left Item 2 ---
      {
        id: 's6-l2-icon',
        type: 'shape',
        x: 45,
        y: 380,
        width: 60,
        height: 60,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#546548"/><g stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M16 40v-10h28v10 M12 30l18-14 18 14"/><path d="M26 40v-4a4 4 0 0 1 8 0v4 M30 28a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's6-l2-title',
        type: 'text',
        x: 125,
        y: 385,
        width: 350,
        height: 25,
        rotation: 0,
        content: 'Evolving Family Structures',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's6-l2-desc',
        type: 'text',
        x: 125,
        y: 415,
        width: 340,
        height: 50,
        rotation: 0,
        content: 'The rise of nuclear families due to career-driven global mobility necessitates premium, professionally managed safety nets [2].',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '500', color: '#333333', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },
      {
        id: 's6-l2-div',
        type: 'text',
        x: 45,
        y: 490,
        width: 420,
        height: 1,
        rotation: 0,
        content: '',
        styles: { background: '#e2e8f0' },
        animations: []
      },

      // --- Left Item 3 ---
      {
        id: 's6-l3-icon',
        type: 'shape',
        x: 45,
        y: 510,
        width: 60,
        height: 60,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#546548"/><g stroke="#ffffff" stroke-width="1.5" fill="none"><circle cx="30" cy="30" r="14"/><ellipse cx="30" cy="30" rx="6" ry="14"/><path d="M16 30h28 M20 22h20 M20 38h20"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's6-l3-title',
        type: 'text',
        x: 125,
        y: 515,
        width: 350,
        height: 25,
        rotation: 0,
        content: 'Strong Expatriate (NRI) Appeal',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's6-l3-desc',
        type: 'text',
        x: 125,
        y: 545,
        width: 340,
        height: 50,
        rotation: 0,
        content: 'High-earning NRIs actively seek and finance world-class, medically secure living ecosystems for their aging parents in Bengaluru [1].',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '500', color: '#333333', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },

      // --- RIGHT COLUMN (DARK CARD) ---
      {
        id: 's6-right-card-bg',
        type: 'text',
        x: 520,
        y: 200,
        width: 700,
        height: 440,
        rotation: 0,
        content: '',
        styles: { background: '#22201e', borderRadius: '12px', border: '1px solid rgba(201,154,91,0.3)', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' },
        animations: []
      },
      
      // Card Item 1
      {
        id: 's6-r1-icon',
        type: 'shape',
        x: 560,
        y: 230,
        width: 50,
        height: 50,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><circle cx="25" cy="25" r="23" fill="none" stroke="#c99a5b" stroke-width="1.5"/><g stroke="#c99a5b" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="25" cy="22" r="8"/><path d="M25 18l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5 .5-3-2-2 3-.5z M20 28l-2 10 7-4 7 4-2-10"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's6-r1-title',
        type: 'text',
        x: 630,
        y: 245,
        width: 300,
        height: 20,
        rotation: 0,
        content: 'THE PREMIUM VALUE CAPTURE',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '800', color: '#c99a5b', textAlign: 'left', letterSpacing: '0.5px' },
        animations: []
      },

      // Card Item 2
      {
        id: 's6-r2-icon',
        type: 'shape',
        x: 560,
        y: 310,
        width: 50,
        height: 50,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><path d="M10 36h30 M14 36v-8h6v8 M24 36v-14h6v14 M34 36v-20h6v20" fill="#c99a5b"/><path d="M14 22l8-8 8 4 12-14 M34 4h8v8" stroke="#e8d8c0" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's6-r2-stat',
        type: 'text',
        x: 630,
        y: 300,
        width: 500,
        height: 50,
        rotation: 0,
        content: '15% to 20%',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '48px', fontWeight: '800', color: '#ffffff', textAlign: 'left' },
        animations: []
      },
      {
        id: 's6-r2-title',
        type: 'text',
        x: 630,
        y: 350,
        width: 500,
        height: 50,
        rotation: 0,
        content: 'Price Premium',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '38px', fontWeight: '800', color: '#c99a5b', textAlign: 'left' },
        animations: []
      },
      {
        id: 's6-r2-desc',
        type: 'text',
        x: 630,
        y: 410,
        width: 550,
        height: 80,
        rotation: 0,
        content: 'JLL market intelligence proves that independent senior living units command a significant 15% to 20% price premium over standard residential apartments in the same micro-market due to specialized design barriers [1, 4].',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '400', color: '#cccccc', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },

      // Card Divider
      {
        id: 's6-r-div',
        type: 'text',
        x: 560,
        y: 500,
        width: 620,
        height: 1,
        rotation: 0,
        content: '',
        styles: { background: 'rgba(201,154,91,0.3)' },
        animations: []
      },
      {
        id: 's6-r-div-dot',
        type: 'text',
        x: 868,
        y: 499,
        width: 3,
        height: 3,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '50%' },
        animations: []
      },

      // Card Item 3
      {
        id: 's6-r3-icon',
        type: 'shape',
        x: 560,
        y: 530,
        width: 50,
        height: 50,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><circle cx="25" cy="25" r="23" fill="none" stroke="#c99a5b" stroke-width="1.5"/><g stroke="#c99a5b" stroke-width="1.5" fill="none"><ellipse cx="25" cy="32" rx="10" ry="3"/><ellipse cx="25" cy="27" rx="10" ry="3"/><ellipse cx="25" cy="22" rx="10" ry="3"/><ellipse cx="25" cy="17" rx="10" ry="3"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's6-r3-title',
        type: 'text',
        x: 630,
        y: 540,
        width: 500,
        height: 25,
        rotation: 0,
        content: 'Compounding Recurring Income',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '700', color: '#e8d8c0', textAlign: 'left' },
        animations: []
      },
      {
        id: 's6-r3-desc',
        type: 'text',
        x: 630,
        y: 575,
        width: 550,
        height: 60,
        rotation: 0,
        content: 'Unlocks stable, long-term ancillary revenue channels via wellness clinic memberships, F&B subscriptions, and home-care services offered to the surrounding neighborhood [4].',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '400', color: '#cccccc', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },

      // Footer - Logo icon
      {
        id: 's6-footer-logo',
        type: 'shape',
        x: 45,
        y: 676,
        width: 20,
        height: 20,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#c99a5b" stroke-width="1.5"><path d="M4 22V6l8-4 8 4v16 M8 22v-4a2 2 0 0 1 4 0v4 M10 10h4 M10 14h4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        styles: {},
        animations: []
      },
      // Footer - Text
      {
        id: 's6-footer-text',
        type: 'text',
        x: 75,
        y: 680,
        width: 650,
        height: 20,
        rotation: 0,
        content: 'Strategic Real Estate Advisory  •  Senior Living & Wellness Community  •  RR Nagar, Bengaluru',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '10px', fontWeight: '600', color: '#888888', textAlign: 'left' },
        animations: []
      },
      // Footer - Right Slide Counter
      {
        id: 's6-footer-counter',
        type: 'text',
        x: 1165,
        y: 680,
        width: 60,
        height: 20,
        rotation: 0,
        content: '6 / 10',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '700', color: '#18181b', textAlign: 'right' },
        animations: []
      }
    ]
  }
  ,
  {
    id: 'slide-7',
    title: 'Slide 7',
    background: '#faf9f7',
    transition: 'fade',
    elements: [
      // Right-side Top Image with soft gradient edge
      {
        id: 's7-top-img',
        type: 'image',
        x: 450,
        y: 0,
        width: 830,
        height: 420,
        rotation: 0,
        content: '/slide-phtos/slide-07/slide-07.webp',
        styles: { 
          objectFit: 'cover',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 100%), linear-gradient(to bottom, rgba(0,0,0,1) 50%, transparent 100%)',
          WebkitMaskComposite: 'source-in',
          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 30%)'
        },
        animations: []
      },

      // Main Headline
      {
        id: 's7-title',
        type: 'text',
        x: 45,
        y: 60,
        width: 600,
        height: 100,
        rotation: 0,
        content: "Low-Density\nCampus Master Plan",
        styles: {
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '42px',
          fontWeight: '800',
          color: '#121212',
          textAlign: 'left',
          lineHeight: 1.15
        },
        animations: []
      },

      // Gold Divider Line
      {
        id: 's7-gold-line',
        type: 'text',
        x: 45,
        y: 170,
        width: 70,
        height: 3,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '2px' },
        animations: []
      },
      // Gold dot after line
      {
        id: 's7-gold-dot',
        type: 'text',
        x: 125,
        y: 169,
        width: 5,
        height: 5,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '50%' },
        animations: []
      },

      // Tagline Header
      {
        id: 's7-tagline',
        type: 'text',
        x: 45,
        y: 200,
        width: 600,
        height: 20,
        rotation: 0,
        content: 'THOUGHTFULLY DESIGNED FOR NATURE, SAFETY & SEAMLESS LIVING',
        styles: {
          fontFamily: 'Montserrat, system-ui, sans-serif',
          fontSize: '12px',
          fontWeight: '800',
          color: '#617a55',
          textAlign: 'left',
          letterSpacing: '0.5px'
        },
        animations: []
      },
      // Subtitle
      {
        id: 's7-subtitle',
        type: 'text',
        x: 45,
        y: 230,
        width: 500,
        height: 40,
        rotation: 0,
        content: 'A low-density, human-centric campus that prioritizes greenery,\nseamless mobility, and integrated living.',
        styles: {
          fontFamily: 'Montserrat, system-ui, sans-serif',
          fontSize: '14px',
          fontWeight: '500',
          color: '#333333',
          textAlign: 'left',
          lineHeight: 1.5
        },
        animations: []
      },

      // --- CARD 1 ---
      {
        id: 's7-c1-bg',
        type: 'text',
        x: 45,
        y: 310,
        width: 380,
        height: 340,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' },
        animations: []
      },
      {
        id: 's7-c1-headerbg',
        type: 'text',
        x: 45,
        y: 310,
        width: 380,
        height: 50,
        rotation: 0,
        content: '',
        styles: { background: '#617a55', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' },
        animations: []
      },
      {
        id: 's7-c1-topicon',
        type: 'shape',
        x: 235, // 45 + 190
        y: 310,
        width: 50,
        height: 50,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><circle cx="25" cy="25" r="23" fill="#617a55" stroke="#ffffff" stroke-width="1.5"/><g stroke="#ffffff" stroke-width="1.5" fill="none"><path d="M25 35V20 M25 30c-4-2-8-6-8-10 0-4 4-4 8-4s8 0 8 4c0 4-4 8-8 10z"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)' },
        animations: []
      },
      {
        id: 's7-c1-headertitle',
        type: 'text',
        x: 45,
        y: 335,
        width: 380,
        height: 20,
        rotation: 0,
        content: 'THE GREEN SANCTUARY',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '700', color: '#ffffff', textAlign: 'center', letterSpacing: '0.5px' },
        animations: []
      },
      {
        id: 's7-c1-img',
        type: 'image',
        x: 45,
        y: 360,
        width: 380,
        height: 120,
        rotation: 0,
        content: '/slide-phtos/slide-07/slide-07-01.webp',
        styles: { objectFit: 'cover' },
        animations: []
      },
      {
        id: 's7-c1-bodyicon',
        type: 'shape',
        x: 65, // 45 + 20
        y: 500, // 310 + 190
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#617a55"/><g stroke="#ffffff" stroke-width="1.5" fill="none"><path d="M22 30V18 M22 26c-3-2-6-5-6-8 0-3 3-3 6-3s6 0 6 3c0 3-3 6-6 8z"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's7-c1-bodytitle',
        type: 'text',
        x: 120, // 45 + 75
        y: 502,
        width: 280,
        height: 25,
        rotation: 0,
        content: 'Biophilic Footprint',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '18px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's7-c1-bodydesc',
        type: 'text',
        x: 120,
        y: 530,
        width: 290,
        height: 90,
        rotation: 0,
        content: 'The G+7 residential towers are strategically positioned to leave a major portion of the site open. Centered around massive botanical courtyards, aromatic gardens, therapeutic sensory reflexology paths, and secure outdoor socialization zones.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#222222', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },
      {
        id: 's7-c1-bottomline',
        type: 'text',
        x: 215, // 45 + 170
        y: 635, // 310 + 325
        width: 40,
        height: 2,
        rotation: 0,
        content: '',
        styles: { background: '#222222' },
        animations: []
      },


      // --- CARD 2 ---
      {
        id: 's7-c2-bg',
        type: 'text',
        x: 450,
        y: 310,
        width: 380,
        height: 340,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' },
        animations: []
      },
      {
        id: 's7-c2-headerbg',
        type: 'text',
        x: 450,
        y: 310,
        width: 380,
        height: 50,
        rotation: 0,
        content: '',
        styles: { background: '#1c1b19', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' },
        animations: []
      },
      {
        id: 's7-c2-topicon',
        type: 'shape',
        x: 640, // 450 + 190
        y: 310,
        width: 50,
        height: 50,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><circle cx="25" cy="25" r="23" fill="#1c1b19" stroke="#ffffff" stroke-width="1.5"/><g stroke="#ffffff" stroke-width="1.5" fill="none"><path d="M14 26h22l-3-6H17l-3 6z M14 26v4 M36 26v4 M17 30h2 M31 30h2"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)' },
        animations: []
      },
      {
        id: 's7-c2-headertitle',
        type: 'text',
        x: 450,
        y: 335,
        width: 380,
        height: 20,
        rotation: 0,
        content: 'SUBTERRANEAN VEHICULAR FLOW',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '700', color: '#ffffff', textAlign: 'center', letterSpacing: '0.5px' },
        animations: []
      },
      {
        id: 's7-c2-img',
        type: 'image',
        x: 450,
        y: 360,
        width: 380,
        height: 120,
        rotation: 0,
        content: '/slide-phtos/slide-07/slide-07-02.webp',
        styles: { objectFit: 'cover' },
        animations: []
      },
      {
        id: 's7-c2-bodyicon',
        type: 'shape',
        x: 470, // 450 + 20
        y: 500,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#1c1b19"/><g stroke="#c99a5b" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16l6 6 6-6 M16 24l6 6 6-6"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's7-c2-bodytitle',
        type: 'text',
        x: 525, // 450 + 75
        y: 502,
        width: 280,
        height: 25,
        rotation: 0,
        content: '100% Car-Free Ground',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '18px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's7-c2-bodydesc',
        type: 'text',
        x: 525,
        y: 530,
        width: 290,
        height: 90,
        rotation: 0,
        content: 'All passenger drops, medical response bays, supply deliveries, and residential vehicles descend immediately via double-lane ramps into the 3 basements. Eliminates all vehicular hazards, emissions, and noise from the surface campus.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#222222', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },
      {
        id: 's7-c2-bottomline',
        type: 'text',
        x: 620, // 450 + 170
        y: 635,
        width: 40,
        height: 2,
        rotation: 0,
        content: '',
        styles: { background: '#222222' },
        animations: []
      },

      // --- CARD 3 ---
      {
        id: 's7-c3-bg',
        type: 'text',
        x: 855,
        y: 310,
        width: 380,
        height: 340,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' },
        animations: []
      },
      {
        id: 's7-c3-headerbg',
        type: 'text',
        x: 855,
        y: 310,
        width: 380,
        height: 50,
        rotation: 0,
        content: '',
        styles: { background: '#617a55', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' },
        animations: []
      },
      {
        id: 's7-c3-topicon',
        type: 'shape',
        x: 1045, // 855 + 190
        y: 310,
        width: 50,
        height: 50,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><circle cx="25" cy="25" r="23" fill="#617a55" stroke="#ffffff" stroke-width="1.5"/><g stroke="#ffffff" stroke-width="1.5" fill="none"><path d="M16 26a5 5 0 0 1 4-8 7 7 0 0 1 14 3 5 5 0 0 1-2 10H18a4 4 0 0 1-2-5z"/><path d="M21 34v2 M25 34v2 M29 34v2"/></g></svg>',
        styles: { transform: 'translate(-50%, -50%)' },
        animations: []
      },
      {
        id: 's7-c3-headertitle',
        type: 'text',
        x: 855,
        y: 335,
        width: 380,
        height: 20,
        rotation: 0,
        content: 'INTEGRATED COHESION',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '700', color: '#ffffff', textAlign: 'center', letterSpacing: '0.5px' },
        animations: []
      },
      {
        id: 's7-c3-img',
        type: 'image',
        x: 855,
        y: 360,
        width: 380,
        height: 120,
        rotation: 0,
        content: '/slide-phtos/slide-07/slide-07-03.webp',
        styles: { objectFit: 'cover' },
        animations: []
      },
      {
        id: 's7-c3-bodyicon',
        type: 'shape',
        x: 875, // 855 + 20
        y: 500,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#617a55"/><g stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12L14 15v6c0 6 8 11 8 11s8-5 8-11v-6z M18 21l3 3 5-5"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's7-c3-bodytitle',
        type: 'text',
        x: 930, // 855 + 75
        y: 502,
        width: 280,
        height: 25,
        rotation: 0,
        content: 'Weather-Proof Corridors',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '18px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left' },
        animations: []
      },
      {
        id: 's7-c3-bodydesc',
        type: 'text',
        x: 930,
        y: 530,
        width: 290,
        height: 90,
        rotation: 0,
        content: 'All wings of the residential towers are seamlessly linked to the central Clubhouse, medical diagnostics wing, and restaurant via covered, climate-resilient, step-free glass walkways. Zero architectural barriers for maximum mobility.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#222222', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },
      {
        id: 's7-c3-bottomline',
        type: 'text',
        x: 1025, // 855 + 170
        y: 635,
        width: 40,
        height: 2,
        rotation: 0,
        content: '',
        styles: { background: '#222222' },
        animations: []
      },


      // Footer - Logo icon
      {
        id: 's7-footer-logo',
        type: 'shape',
        x: 45,
        y: 676,
        width: 20,
        height: 20,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#c99a5b" stroke-width="1.5"><path d="M4 22V6l8-4 8 4v16 M8 22v-4a2 2 0 0 1 4 0v4 M10 10h4 M10 14h4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        styles: {},
        animations: []
      },
      // Footer - Text
      {
        id: 's7-footer-text',
        type: 'text',
        x: 75,
        y: 680,
        width: 650,
        height: 20,
        rotation: 0,
        content: 'Strategic Real Estate Advisory  •  Senior Living & Wellness Community  •  RR Nagar, Bengaluru',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '10px', fontWeight: '600', color: '#888888', textAlign: 'left' },
        animations: []
      },
      // Footer - Right Slide Counter
      {
        id: 's7-footer-counter',
        type: 'text',
        x: 1165,
        y: 680,
        width: 60,
        height: 20,
        rotation: 0,
        content: '7 / 10',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '700', color: '#18181b', textAlign: 'right' },
        animations: []
      }
    ]
  }
  ,
  {
    id: 'slide-8',
    title: 'Slide 8',
    background: '#faf9f7',
    transition: 'fade',
    elements: [
      // Faint Leaf SVG Top Right (Decorative)
      {
        id: 's8-bg-leaf-tr',
        type: 'shape',
        x: 1050,
        y: -50,
        width: 300,
        height: 300,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="#617a55" opacity="0.1"><path d="M50 100C50 100 10 50 10 20C10 0 50 20 50 20C50 20 90 0 90 20C90 50 50 100 50 100Z M50 100C50 100 30 70 20 40 M50 100C50 100 70 70 80 40"/></svg>',
        styles: { transform: 'rotate(120deg)' },
        animations: []
      },
      // Faint Leaf SVG Bottom Left (Decorative)
      {
        id: 's8-bg-leaf-bl',
        type: 'shape',
        x: -50,
        y: 550,
        width: 250,
        height: 250,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="#617a55" opacity="0.1"><path d="M50 100C50 100 10 50 10 20C10 0 50 20 50 20C50 20 90 0 90 20C90 50 50 100 50 100Z M50 100C50 100 30 70 20 40 M50 100C50 100 70 70 80 40"/></svg>',
        styles: { transform: 'rotate(-45deg)' },
        animations: []
      },

      // Main Headline
      {
        id: 's8-title',
        type: 'text',
        x: 55,
        y: 55,
        width: 1000,
        height: 60,
        rotation: 0,
        content: "A Serene Sanctuary Linked to Bengaluru's Core",
        styles: {
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '42px',
          fontWeight: '800',
          color: '#1a1a1a',
          textAlign: 'left',
          lineHeight: 1.15
        },
        animations: []
      },

      // Gold Divider Line
      {
        id: 's8-gold-line',
        type: 'text',
        x: 55,
        y: 130,
        width: 80,
        height: 3,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '2px' },
        animations: []
      },
      // Tagline
      {
        id: 's8-tagline',
        type: 'text',
        x: 160,
        y: 122,
        width: 800,
        height: 20,
        rotation: 0,
        content: 'SEAMLESS ACCESS  |  WORLD-CLASS INFRASTRUCTURE  |  UNMATCHED LIFESTYLE',
        styles: {
          fontFamily: 'Montserrat, system-ui, sans-serif',
          fontSize: '13px',
          fontWeight: '700',
          color: '#c99a5b',
          textAlign: 'left',
          letterSpacing: '2px'
        },
        animations: []
      },

      // --- CARD 1 ---
      {
        id: 's8-c1-shadow',
        type: 'text',
        x: 55,
        y: 170,
        width: 560,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: 'transparent', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' },
        animations: []
      },
      {
        id: 's8-c1-img',
        type: 'image',
        x: 55,
        y: 170,
        width: 240,
        height: 200,
        rotation: 0,
        content: '/slide-phtos/slide -08/slide-08-01.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' },
        animations: []
      },
      {
        id: 's8-c1-bar',
        type: 'text',
        x: 295,
        y: 170,
        width: 12,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: '#cf9a5a' },
        animations: []
      },
      {
        id: 's8-c1-bg',
        type: 'text',
        x: 307,
        y: 170,
        width: 308,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderTopRightRadius: '12px', borderBottomRightRadius: '12px' },
        animations: []
      },
      {
        id: 's8-c1-icon',
        type: 'shape',
        x: 335,
        y: 195,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#cf9a5a"/><g stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="10" width="16" height="20" rx="3"/><path d="M14 24h16 M22 30v4 M18 34h8 M17 15h10v5H17z M18 27h.01 M26 27h.01"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's8-c1-title',
        type: 'text',
        x: 335,
        y: 245,
        width: 260,
        height: 50,
        rotation: 0,
        content: 'Rapid Metropolitan Transit',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '18px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left', lineHeight: 1.2 },
        animations: []
      },
      {
        id: 's8-c1-desc',
        type: 'text',
        x: 335,
        y: 295,
        width: 260,
        height: 75,
        rotation: 0,
        content: "Located minutes from the Namma Metro network corridor, allowing residents, visiting families, and medical staff seamless, fast connections to Bengaluru's Central Business District.",
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#333333', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },

      // --- CARD 2 ---
      {
        id: 's8-c2-shadow',
        type: 'text',
        x: 665,
        y: 170,
        width: 560,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: 'transparent', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' },
        animations: []
      },
      {
        id: 's8-c2-img',
        type: 'image',
        x: 665,
        y: 170,
        width: 240,
        height: 200,
        rotation: 0,
        content: '/slide-phtos/slide -08/slide-08-02.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' },
        animations: []
      },
      {
        id: 's8-c2-bar',
        type: 'text',
        x: 905,
        y: 170,
        width: 12,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: '#617a55' },
        animations: []
      },
      {
        id: 's8-c2-bg',
        type: 'text',
        x: 917,
        y: 170,
        width: 308,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderTopRightRadius: '12px', borderBottomRightRadius: '12px' },
        animations: []
      },
      {
        id: 's8-c2-icon',
        type: 'shape',
        x: 945,
        y: 195,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#617a55"/><g stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 34L20 10h4l10 24 M22 14v4 M22 22v4 M22 30v4"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's8-c2-title',
        type: 'text',
        x: 945,
        y: 245,
        width: 260,
        height: 50,
        rotation: 0,
        content: 'Arterial Highway Infrastructure',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '18px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left', letterSpacing: '-0.3px', lineHeight: 1.2 },
        animations: []
      },
      {
        id: 's8-c2-desc',
        type: 'text',
        x: 945,
        y: 295,
        width: 260,
        height: 75,
        rotation: 0,
        content: 'Immediate connectivity to Mysore Road and the NICE Ring Road, linking the campus smoothly to prime electronic and manufacturing corridors.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#333333', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },

      // --- CARD 3 ---
      {
        id: 's8-c3-shadow',
        type: 'text',
        x: 55,
        y: 400,
        width: 560,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: 'transparent', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' },
        animations: []
      },
      {
        id: 's8-c3-img',
        type: 'image',
        x: 55,
        y: 400,
        width: 240,
        height: 200,
        rotation: 0,
        content: '/slide-phtos/slide -08/slide-08-03.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' },
        animations: []
      },
      {
        id: 's8-c3-bar',
        type: 'text',
        x: 295,
        y: 400,
        width: 12,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: '#222b32' },
        animations: []
      },
      {
        id: 's8-c3-bg',
        type: 'text',
        x: 307,
        y: 400,
        width: 308,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderTopRightRadius: '12px', borderBottomRightRadius: '12px' },
        animations: []
      },
      {
        id: 's8-c3-icon',
        type: 'shape',
        x: 335,
        y: 425,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#222b32"/><g stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 20h4v-4h8v4h4v8h-4v4h-8v-4h-4z"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's8-c3-title',
        type: 'text',
        x: 335,
        y: 475,
        width: 270,
        height: 50,
        rotation: 0,
        content: 'Advanced Multi-Specialty Healthcare',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '16px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left', letterSpacing: '-0.3px', lineHeight: 1.2 },
        animations: []
      },
      {
        id: 's8-c3-desc',
        type: 'text',
        x: 335,
        y: 525,
        width: 260,
        height: 75,
        rotation: 0,
        content: "Proximity to South Bengaluru's leading multi-specialty hospitals and trauma centers, ensuring emergency response and specialty consult times under 10 minutes.",
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#333333', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },

      // --- CARD 4 ---
      {
        id: 's8-c4-shadow',
        type: 'text',
        x: 665,
        y: 400,
        width: 560,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: 'transparent', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.06)' },
        animations: []
      },
      {
        id: 's8-c4-img',
        type: 'image',
        x: 665,
        y: 400,
        width: 240,
        height: 200,
        rotation: 0,
        content: '/slide-phtos/slide -08/slide-08-04.webp',
        styles: { objectFit: 'cover', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' },
        animations: []
      },
      {
        id: 's8-c4-bar',
        type: 'text',
        x: 905,
        y: 400,
        width: 12,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: '#617a55' },
        animations: []
      },
      {
        id: 's8-c4-bg',
        type: 'text',
        x: 917,
        y: 400,
        width: 308,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: '#fdfcfb', borderTopRightRadius: '12px', borderBottomRightRadius: '12px' },
        animations: []
      },
      {
        id: 's8-c4-icon',
        type: 'shape',
        x: 945,
        y: 425,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#617a55"/><g stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 34v-8 M22 26c-6 0-8-5-8-9 0-4 3-7 8-7s8 3 8 7c0 4-2 9-8 9z M18 20c-3 0-5-2-5-5 M26 20c3 0 5-2 5-5"/></g></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's8-c4-title',
        type: 'text',
        x: 945,
        y: 475,
        width: 260,
        height: 50,
        rotation: 0,
        content: 'Established Local Amenity Canopy',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '16px', fontWeight: '800', color: '#1a1a1a', textAlign: 'left', letterSpacing: '-0.2px', lineHeight: 1.2 },
        animations: []
      },
      {
        id: 's8-c4-desc',
        type: 'text',
        x: 945,
        y: 525,
        width: 260,
        height: 75,
        rotation: 0,
        content: 'Surrounded by quiet leafy avenues, mature gardens, organic food markets, shopping centers, temples, and premier educational infrastructure.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#333333', textAlign: 'left', lineHeight: 1.5 },
        animations: []
      },

      // Footer - Logo icon
      {
        id: 's8-footer-logo',
        type: 'shape',
        x: 45,
        y: 676,
        width: 20,
        height: 20,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#c99a5b" stroke-width="1.5"><path d="M4 22V6l8-4 8 4v16 M8 22v-4a2 2 0 0 1 4 0v4 M10 10h4 M10 14h4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        styles: {},
        animations: []
      },
      // Footer - Text
      {
        id: 's8-footer-text',
        type: 'text',
        x: 75,
        y: 680,
        width: 650,
        height: 20,
        rotation: 0,
        content: 'STRATEGIC REAL ESTATE ADVISORY  •  SENIOR LIVING & WELLNESS COMMUNITY  •  RR NAGAR, BENGALURU',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '10px', fontWeight: '600', color: '#888888', textAlign: 'left' },
        animations: []
      },
      // Footer - Right Slide Counter
      {
        id: 's8-footer-counter',
        type: 'text',
        x: 1165,
        y: 680,
        width: 60,
        height: 20,
        rotation: 0,
        content: '8 / 10',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '700', color: '#18181b', textAlign: 'right' },
        animations: []
      }
    ]
  }
  ,
  {
    id: 'slide-9',
    title: 'Slide 9',
    background: '#000000',
    transition: 'fade',
    elements: [
      // Full Background Image
      {
        id: 's9-bg-img',
        type: 'image',
        x: 0,
        y: 0,
        width: 1280,
        height: 720,
        rotation: 0,
        content: '/slide-phtos/slide-9.webp',
        styles: { objectFit: 'cover' },
        animations: []
      },
      // Dark Gradient Overlay for readability
      {
        id: 's9-gradient-overlay',
        type: 'text',
        x: 0,
        y: 0,
        width: 1280,
        height: 720,
        rotation: 0,
        content: '',
        styles: { background: 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)' },
        animations: []
      },

      // Main Headline
      {
        id: 's9-title',
        type: 'text',
        x: 50,
        y: 50,
        width: 600,
        height: 120,
        rotation: 0,
        content: "Unlocking Peak\nCapital Realization",
        styles: {
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '48px',
          fontWeight: '800',
          color: '#ffffff',
          textAlign: 'left',
          lineHeight: 1.15
        },
        animations: []
      },
      // Gold Divider Line
      {
        id: 's9-gold-line',
        type: 'text',
        x: 50,
        y: 180,
        width: 250,
        height: 2,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b' },
        animations: []
      },

      // --- MAIN BOX (Landowner Realization) ---
      {
        id: 's9-mainbox-bg',
        type: 'text',
        x: 50,
        y: 220,
        width: 640,
        height: 210,
        rotation: 0,
        content: '',
        styles: { 
          background: 'rgba(15, 15, 15, 0.45)', 
          border: '1px solid rgba(201, 154, 91, 0.6)',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 0 25px rgba(201, 154, 91, 0.15), inset 0 0 15px rgba(201, 154, 91, 0.1)'
        },
        animations: []
      },
      {
        id: 's9-mainbox-subtitle',
        type: 'text',
        x: 80,
        y: 245,
        width: 580,
        height: 20,
        rotation: 0,
        content: 'INDICATIVE LANDOWNER REALIZATION',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '700', color: '#c99a5b', textAlign: 'left', letterSpacing: '1px' },
        animations: []
      },
      {
        id: 's9-mainbox-value',
        type: 'text',
        x: 80,
        y: 275,
        width: 580,
        height: 80,
        rotation: 0,
        content: '100 Cr',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '64px', fontWeight: '800', color: '#ffffff', textAlign: 'left', textShadow: '0 4px 15px rgba(0,0,0,0.5)' },
        animations: []
      },
      {
        id: 's9-mainbox-desc',
        type: 'text',
        x: 80,
        y: 355,
        width: 580,
        height: 60,
        rotation: 0,
        content: 'To be unlocked through a professionally structured, luxury\nJoint Development Agreement (JDA) optimized for high-barrier\nsenior assets.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '15px', fontWeight: '500', color: '#dddddd', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },

      // --- BOTTOM BOX 1 ---
      {
        id: 's9-b1-bg',
        type: 'text',
        x: 50,
        y: 460,
        width: 335,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: 'rgba(15, 15, 15, 0.5)', border: '1px solid rgba(201, 154, 91, 0.3)', backdropFilter: 'blur(8px)' },
        animations: []
      },
      {
        id: 's9-b1-icon',
        type: 'shape',
        x: 75,
        y: 485,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21" stroke="#c99a5b" stroke-width="1.5" fill="none"/><path d="M10 25l4-10 4 6 4-8 4 8 4-6 4 10z M11 29h22" stroke="#c99a5b" stroke-width="1.5" fill="none" stroke-linejoin="round"/></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's9-b1-title',
        type: 'text',
        x: 135,
        y: 485,
        width: 230,
        height: 50,
        rotation: 0,
        content: 'Premium\nBrand Multiplier',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '700', color: '#c99a5b', textAlign: 'left', lineHeight: 1.2 },
        animations: []
      },
      {
        id: 's9-b1-desc',
        type: 'text',
        x: 75,
        y: 550,
        width: 285,
        height: 90,
        rotation: 0,
        content: 'By bypassing standard commercial or high-density residential models, we capitalize on JLL-confirmed 15–20% price premiums native to senior care.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '400', color: '#dddddd', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },

      // --- BOTTOM BOX 2 ---
      {
        id: 's9-b2-bg',
        type: 'text',
        x: 405,
        y: 460,
        width: 335,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: 'rgba(15, 15, 15, 0.5)', border: '1px solid rgba(201, 154, 91, 0.3)', backdropFilter: 'blur(8px)' },
        animations: []
      },
      {
        id: 's9-b2-icon',
        type: 'shape',
        x: 430,
        y: 485,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21" stroke="#c99a5b" stroke-width="1.5" fill="none"/><path d="M12 16l10-6 10 6v2H12z M15 20v10 M22 20v10 M29 20v10 M10 31h24v2H10z" stroke="#c99a5b" stroke-width="1.5" fill="none"/></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's9-b2-title',
        type: 'text',
        x: 490,
        y: 485,
        width: 230,
        height: 50,
        rotation: 0,
        content: 'Permanent\nLegacy Asset',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '700', color: '#c99a5b', textAlign: 'left', lineHeight: 1.2 },
        animations: []
      },
      {
        id: 's9-b2-desc',
        type: 'text',
        x: 430,
        y: 550,
        width: 285,
        height: 90,
        rotation: 0,
        content: 'Co-create a monumental architectural landmark that retains long-term structural prestige and exceptional local appreciation.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '400', color: '#dddddd', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },

      // --- BOTTOM BOX 3 ---
      {
        id: 's9-b3-bg',
        type: 'text',
        x: 760,
        y: 460,
        width: 335,
        height: 200,
        rotation: 0,
        content: '',
        styles: { background: 'rgba(15, 15, 15, 0.5)', border: '1px solid rgba(201, 154, 91, 0.3)', backdropFilter: 'blur(8px)' },
        animations: []
      },
      {
        id: 's9-b3-icon',
        type: 'shape',
        x: 785,
        y: 485,
        width: 44,
        height: 44,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21" stroke="#c99a5b" stroke-width="1.5" fill="none"/><path d="M22 10l9 4v6c0 6-9 12-9 12s-9-6-9-12v-6l9-4z" stroke="#c99a5b" stroke-width="1.5" fill="none"/><path d="M17 21l4 4 6-6" stroke="#c99a5b" stroke-width="1.5" fill="none"/></svg>',
        styles: {},
        animations: []
      },
      {
        id: 's9-b3-title',
        type: 'text',
        x: 845,
        y: 485,
        width: 230,
        height: 50,
        rotation: 0,
        content: 'Absolute\nRisk Mitigation',
        styles: { fontFamily: 'Playfair Display, Georgia, serif', fontSize: '20px', fontWeight: '700', color: '#c99a5b', textAlign: 'left', lineHeight: 1.2 },
        animations: []
      },
      {
        id: 's9-b3-desc',
        type: 'text',
        x: 785,
        y: 550,
        width: 285,
        height: 90,
        rotation: 0,
        content: 'Your development partner handles 100% of master planning, approvals, execution, and sales, ensuring a totally hands-off realization journey.',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '13px', fontWeight: '400', color: '#dddddd', textAlign: 'left', lineHeight: 1.6 },
        animations: []
      },

      // Footer - Text
      {
        id: 's9-footer-text',
        type: 'text',
        x: 50,
        y: 685,
        width: 650,
        height: 20,
        rotation: 0,
        content: 'Strategic Real Estate Advisory  •  Senior Living & Wellness Community  •  RR Nagar, Bengaluru',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '10px', fontWeight: '500', color: '#aaaaaa', textAlign: 'left' },
        animations: []
      },
      // Footer - Right Slide Counter
      {
        id: 's9-footer-counter',
        type: 'text',
        x: 1165,
        y: 685,
        width: 60,
        height: 20,
        rotation: 0,
        content: '9 / 10',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '600', color: '#aaaaaa', textAlign: 'right' },
        animations: []
      }
    ]
  }
  ,
  {
    id: 'slide-10',
    title: 'Thank You',
    background: '#000000',
    transition: 'fade',
    elements: [
      // Full Background Image
      {
        id: 's10-bg-img',
        type: 'image',
        x: 0,
        y: 0,
        width: 1280,
        height: 720,
        rotation: 0,
        content: '/senior_living_hero.jpg',
        styles: { objectFit: 'cover' },
        animations: []
      },
      // Dark Overlay
      {
        id: 's10-overlay',
        type: 'text',
        x: 0,
        y: 0,
        width: 1280,
        height: 720,
        rotation: 0,
        content: '',
        styles: { background: 'rgba(15, 15, 15, 0.85)' },
        animations: []
      },

      // Main Title
      {
        id: 's10-title',
        type: 'text',
        x: 140,
        y: 250,
        width: 1000,
        height: 60,
        rotation: 0,
        content: "Building Communities That Enrich Lives",
        styles: {
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '48px',
          fontWeight: '800',
          color: '#c99a5b',
          textAlign: 'center'
        },
        animations: []
      },
      
      // Body Text
      {
        id: 's10-body',
        type: 'text',
        x: 240,
        y: 350,
        width: 800,
        height: 100,
        rotation: 0,
        content: "Let us collaborate to unlock an exceptional realization of ₹105-110 Crores on your RR Nagar land parcel while creating Bengaluru's premier legacy of senior wellness.",
        styles: {
          fontFamily: 'Montserrat, system-ui, sans-serif',
          fontSize: '20px',
          fontWeight: '400',
          color: '#dddddd',
          textAlign: 'center',
          lineHeight: 1.6
        },
        animations: []
      },

      // Gold Divider Line
      {
        id: 's10-gold-line',
        type: 'text',
        x: 540,
        y: 480,
        width: 200,
        height: 2,
        rotation: 0,
        content: '',
        styles: { background: '#c99a5b', borderRadius: '2px' },
        animations: []
      },

      // Tagline
      {
        id: 's10-tagline',
        type: 'text',
        x: 240,
        y: 520,
        width: 800,
        height: 20,
        rotation: 0,
        content: 'STRATEGIC JOINT DEVELOPMENT PROPOSAL  •  STRICTLY CONFIDENTIAL',
        styles: {
          fontFamily: 'Montserrat, system-ui, sans-serif',
          fontSize: '13px',
          fontWeight: '600',
          color: '#c99a5b',
          textAlign: 'center',
          letterSpacing: '2px'
        },
        animations: []
      },

      // Footer Logo (Centered)
      {
        id: 's10-footer-logo',
        type: 'shape',
        x: 630,
        y: 645,
        width: 20,
        height: 20,
        rotation: 0,
        content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#c99a5b" stroke-width="1.5"><path d="M4 22V6l8-4 8 4v16 M8 22v-4a2 2 0 0 1 4 0v4 M10 10h4 M10 14h4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        styles: {},
        animations: []
      },

      // Footer - Text
      {
        id: 's10-footer-text',
        type: 'text',
        x: 140,
        y: 685,
        width: 1000,
        height: 20,
        rotation: 0,
        content: 'Strategic Real Estate Advisory  •  Senior Living & Wellness Community  •  RR Nagar, Bengaluru',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '500', color: '#aaaaaa', textAlign: 'center' },
        animations: []
      },
      // Footer - Right Slide Counter
      {
        id: 's10-footer-counter',
        type: 'text',
        x: 1165,
        y: 685,
        width: 60,
        height: 20,
        rotation: 0,
        content: '10 / 10',
        styles: { fontFamily: 'Montserrat, system-ui, sans-serif', fontSize: '11px', fontWeight: '600', color: '#aaaaaa', textAlign: 'right' },
        animations: []
      }
    ]
  }
];