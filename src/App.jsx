import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowLeft, X, ExternalLink, Mail, Plus, Music, BookOpen, Terminal, Mic2, Sparkles, Disc } from 'lucide-react';

import microbioImg from './assets/projects/microbiology.png';
import streamlineImg from './assets/projects/streamline.png';
import menuImg from './assets/projects/getjoy.png';
import chatImg from './assets/projects/chat-platform.png';

import jazzBarImg from './assets/interests/at-jazz-bar.jpeg';
import bassPhotoImg from './assets/interests/bass-photo.jpg';
import bassPlayImg from './assets/interests/bass-playing.png';
import bassPortraitImg from './assets/interests/bass-portrait.png';
import dolceImg from './assets/interests/choir-dolce-cute.jpeg';
import bledImg from './assets/interests/choir-tour-lake-bled.JPG';
import churchImg from './assets/interests/choir-tour-slovenia-church.jpeg';
import vespersImg from './assets/interests/choir-vespers-sophomore.jpeg';
import croatiaImg from './assets/interests/croatia-venue.jpeg';
import marketImg from './assets/interests/gallway-market.jpeg';
import streetImg from './assets/interests/gallway-street.JPG';
import sweaterImg from './assets/interests/gallway-sweater.jpeg';
import cliffsImg from './assets/interests/gallwy-cliffs.png';
import fountainImg from './assets/interests/spain-fountain.png';
import sunsetImg from './assets/interests/spain-sunset.png';
import historyImg from './assets/interests/spain-history.png';

// --- DATA ---
const PROJECTS = [
  {
    id: '01',
    title: 'IDEAS Capstone: Ethical Analysis of AI Usage',
    category: 'Research / Ethical Frameworks',
    year: '2026',
    description: 'A research paper looking at AI through different ethical frameworks.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1600&h=900',
    details: 'Written for my senior IDEAS seminar. A fun look into my journey through the program, taking elements from both my concentrations. Looks at the techical, under-the-hood details of AI with ethical frameworks from famous philosophers of thought.'
  },
  {
    id: '02',
    title: 'Picture-Based Ordering Menu',
    category: 'AAC Device / Community-Partner / Square API',
    year: '2026',
    description: 'A semester-long, team project with a community partner to build a picture-based ordering menu for non-speaking customers.',
    image: menuImg,
    link: 'https://github.com/zzford/CSE310-Picture-Based-Menu',
    linkLabel: 'View GitHub Repo',
    details: 'For an Assisstive Technologies course Senior year, my team partnered with GetJoy, a local ice-cream and coffee shop in Bethlehem, PA. The shop is geared towards employing (and serving!) people with different abilities. As such, GetJoy reached out to us with the task of creating a picture-based ordering menu for non-speaking customers, so everyone feels welcome in their store.'
  },
  {
    id: '03',
    title: 'Basic Chat Platform',
    category: 'Team-Based Development / Full-Stack Application',
    year: '2025',
    description: 'Over a semester, my team built from the ground-up the framework for a working social media chat platform.',
    image: chatImg,
    link: 'https://drive.google.com/file/d/1tfOxR8hb3gAVHp6BQU2I15akdcWQnZI/view?usp=drive_link',
    linkLabel: 'View Project Folder',
    details: 'From backend developer to mobile developer -- to even project manager -- this project taught me life skills I continue to use every day.'
  },
  {
    id: '04',
    title: 'Gender-Centric Analysis of Lehigh’s Architecture',
    category: 'Social Impact / Spatial Design / Archival Research',
    year: '2026',
    description: 'Looks at how physical architecture and interior design of selected Lehigh University buildings have social, gendered impact.',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=1600&h=900',
    link: null,
    linkLabel: 'View Source / Live Demo',
    details: 'My main project at the Gender, Leadership, and Empowerment Center on campus. I delved into the Lehigh Special Collections archive, interviewed alumni, and gathered data from students, faculty, and staff to bring together this work.'
  },
  {
    id: '05',
    title: 'Microbiology Lab Technical Research Intern',
    category: 'Machine Learning / Study Abroad / Database Navigation',
    year: '2026',
    description: 'Interned at the University of Gallway Microbiology Lab, aiding a research project looking at antibiotic gene resistance.',
    image: microbioImg,
    link: 'https://github.com/rcs227/cse190_ncbi_research',
    linkLabel: 'View GitHub Repo',
    details: 'While a good chunk of the microbiology terms went over my head during my time at the Lab, I got valuable experience with databases and machine learning. After sifting through multiple biology databases like nih to gather necessary data, I built a ML model that trained on said data to analyse what the lab had gathered.'
  },
  {
    id: '06',
    title: 'Mock Medical Device Interface',
    category: 'Cloud Computing / Team Project',
    year: '2025',
    description: 'Hosted through AWS, my first forray into cloud computing was a mock medical device interface that used AI to triage through mock patient edge data.',
    image: streamlineImg,
    link: 'https://github.com/zzford/CSE398-StreamLine',
    linkLabel: 'View GitHub Repo',
    details: 'This project used ----- from AWS to send triage information to an intereface for doctors.'
  }
];

// Interactive items held in portrait
// Each collage item has x (%), y (%), w (px), rotate (deg), and z (layer order)
const INTEREST_ITEMS = [
  {
    id: 'bass',
    label: 'Bass Guitar',
    tag: '01 / Low End & Groove',
    icon: Music,
    x: 28,
    y: 58,
    headline: 'Holding down the pocket in jazz combos & indie bands.',
    story: 'Playing bass taught me how foundational architecture works: nobody notices when it’s running smoothly, but the entire structure collapses if the timing drifts. I’ve spent the last ten years playing everything from Motown lines to odd-meter indie funk.',
    highlights: ['Electric Bass Guitar', 'Memphis Jazz Collective', 'Acoustic Upright Bass'],
    collage: [
      {
        id: 'bass-1',
        type: 'polaroid',
        title: 'Late-Night Jazz Club',
        year: '2026',
        image: jazzBarImg,
        caption: 'I often go to underground jazz clubs to see emerging groups. This picture is of me at The Pocket in NYC.',
        x: 5,
        y: 6,
        w: 235,
        rotate: -4,
        z: 10
      },
      {
        id: 'bass-2',
        type: 'cassette',
        title: 'ESSENTIAL GROOVES',
        year: 'Spotify',
        subtitle: 'Jamerson • Palladino • Thundercat',
        caption: 'The tracks I put on whenever I need to lock into a pocket or practice ghost notes and syncopation.',
        link: 'https://open.spotify.com',
        x: 41,
        y: 8,
        w: 250,
        rotate: 3,
        z: 12
      },
      {
        id: 'bass-3',
        type: 'photostrip',
        title: 'Bass Portraits',
        year: '2025',
        images: [
          bassPhotoImg,
          bassPlayImg,
          bassPortraitImg
        ],
        caption: 'Some pictures of me with my first—and favorite—bass, Wesley. (Named, of course, after Star Trek’s Wesley Crusher.)',
        x: 72,
        y: 16,
        w: 135,
        rotate: 5,
        z: 14
      },
      {
        id: 'bass-4',
        type: 'scrap',
        title: 'Performance Venues',
        year: '2024',
        handwriting: '1. Sun Studio\n2. St. Jude Marathon\n3. Crosstown Concourse\n4. Lafayette’s Stage',
        caption: 'Some of my favorite places I’ve performed over the years, all based in Memphis, TN.',
        x: 18,
        y: 48,
        w: 235,
        rotate: -2,
        z: 11
      }
    ]
  },
  {
    id: 'choir',
    label: 'Choir Binder',
    tag: '02 / Ensemble & Voice',
    icon: Mic2,
    x: 68,
    y: 42,
    headline: 'Four years of collegiate chamber choir & sight-singing.',
    story: 'There is nothing quite like locking into a pure acoustic overtone with fifty other singers. Choir is my counterbalance to screen time—it requires precise listening, breath control, and technical blending to achieve a collective sound.',
    highlights: ['Soprano Section', 'Choral Arts Historian', 'Annual Tour'],
    collage: [
      {
        id: 'choir-1',
        type: 'polaroid',
        title: 'Candlelight Vespers',
        year: '2024',
        image: vespersImg,
        caption: 'Singing Lauridsen’s "O Magnum Mysterium" in the university chapel—still my favorite acoustic space on campus.',
        x: 6,
        y: 5,
        w: 230,
        rotate: -3,
        z: 11
      },
      {
        id: 'choir-2',
        type: 'cassette',
        title: 'POLYPHONY & OVERTONES',
        year: 'Spotify',
        subtitle: 'Whitacre • Tallis • Caroline Shaw',
        caption: 'Some of my favorite pieces throughout the years, from French Baroque to Contemporary.',
        link: 'https://open.spotify.com',
        x: 38,
        y: 6,
        w: 245,
        rotate: 3,
        z: 13
      },
      {
        id: 'choir-3',
        type: 'photostrip',
        title: 'Summer ’26 Tour',
        year: '2026',
        images: [
          churchImg,
          croatiaImg,
          bledImg
        ],
        caption: 'Slovenia → Croatia → Austria (12 days).',
        x: 70,
        y: 8,
        w: 135,
        rotate: 4,
        z: 14
      },
      {
        id: 'choir-4',
        type: 'photostrip',
        title: 'Summer ’24 Tour',
        year: '2024',
        images: [
          'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=500',
          'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=500',
          'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&q=80&w=500'
        ],
        caption: 'Portugal (10 days).',
        x: 12,
        y: 44,
        w: 135,
        rotate: -4,
        z: 12
      },
      {
        id: 'choir-5',
        type: 'polaroid',
        title: 'Dolce Treble Choir',
        year: '2026',
        image: dolceImg,
        caption: 'Performing and building community with Dolce Treble Choir at Lehigh.',
        x: 36,
        y: 46,
        w: 185,
        rotate: 2,
        z: 15
      }
    ]
  },
  {
    id: 'philosophy',
    label: 'Philosophy Textbooks',
    tag: '03 / Epistemology & Ethics',
    icon: BookOpen,
    x: 36,
    y: 34,
    headline: 'Asking "should we build this?" alongside "can we build this?"',
    story: 'My philosophy coursework focuses on philosophy of mind, formal logic, and technology ethics. Studying Wittgenstein and phenomenology completely changed how I design human-computer interfaces and think about machine intelligence.',
    highlights: ['Philosophy of Mind', 'Symbolic Logic', 'AI & Moral Agency'],
    collage: [
      {
        id: 'phil-1',
        type: 'scrap',
        title: 'Contemporary Philosophy Essay',
        year: '2025',
        handwriting: 'The Poetry of Nonsense:\nHeidegger’s Productive Silence vs.\nWittgenstein’s Logical Limits',
        caption: 'A short exploration of the similarities and fundamental differences between Heidegger’s and Wittgenstein’s theories on language, meaning, and reality.',
        x: 8,
        y: 10,
        w: 255,
        rotate: -3,
        z: 12
      },
      {
        id: 'phil-2',
        type: 'polaroid',
        title: 'Lehigh’s Philosophy Building',
        year: '2026',
        image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
        caption: 'This small building hosts the big discussions Philosophy Club has on life, death, time, and reality.',
        x: 47,
        y: 14,
        w: 255,
        rotate: 3,
        z: 11
      },
      {
        id: 'phil-3',
        type: 'scrap',
        title: 'Favorite Quote',
        year: 'Reading List',
        handwriting: 'The limits of my language\nmean the limits of my world.\n— Tractatus 5.6',
        caption: 'A reminder that the abstractions we choose in code shape what problems we can even imagine solving.',
        x: 27,
        y: 50,
        w: 245,
        rotate: -1,
        z: 13
      }
    ]
  },
  {
    id: 'study-abroad',
    label: 'Study Abroad',
    tag: '04 / International Exchanges',
    icon: Terminal,
    x: 64,
    y: 68,
    headline: 'Granada, Spain (2024) & Galway, Ireland (2026).',
    story: 'Studying abroad pushed me to adapt to new environments, languages, and academic perspectives—connecting technical problem-solving with cultural history, architecture, and archaeology.',
    highlights: ['Galway, Ireland ’26', 'Granada, Spain ’24', 'Anthropology Minor'],
    collage: [
      {
        id: 'abroad-1',
        type: 'polaroid',
        title: 'Ireland Friends!',
        year: '2026',
        image: cliffsImg,
        caption: 'These people have become some of the closest friends I’ve made at Lehigh—all through Lehigh’s Ireland Study Abroad Program.',
        x: 6,
        y: 5,
        w: 225,
        rotate: -3,
        z: 12
      },
      {
        id: 'abroad-2',
        type: 'scrap',
        title: 'Irish Archaeology Notes',
        year: '2026',
        handwriting: 'University of Galway:\nPassage tombs, material culture\n& early medieval settlements',
        caption: 'One of the courses I took at the University of Galway, Ireland, was Irish Archaeology. It was fascinating and ultimately led me to minor in Anthropology.',
        x: 38,
        y: 6,
        w: 230,
        rotate: 2,
        z: 13
      },
      {
        id: 'abroad-3',
        type: 'scrap',
        title: 'Spanish Architecture HW',
        year: '2024',
        handwriting: 'Granada Field Notes:\nSpatial rhythm, light\n& civic courtyards (en español)',
        caption: 'While studying abroad in Granada, Spain, I took a Spanish Art and Architecture course—visiting sites across the city and analyzing them in Spanish.',
        x: 54,
        y: 44,
        w: 230,
        rotate: -2,
        z: 14
      },
      {
        id: 'abroad-4',
        type: 'photostrip',
        title: 'Ireland Pictures',
        year: '2026',
        images: [
          sweaterImg,
          marketImg,
          streetImg
        ],
        caption: 'Some favorite pictures from my time in Ireland.',
        x: 8,
        y: 46,
        w: 135,
        rotate: -4,
        z: 11
      },
      {
        id: 'abroad-5',
        type: 'photostrip',
        title: 'Spain & Morocco',
        year: '2024',
        images: [
          fountainImg,
          sunsetImg,
          historyImg
        ],
        caption: 'Some favorite pictures from my time in Spain and our 3-day visit to Morocco.',
        x: 30,
        y: 48,
        w: 135,
        rotate: 4,
        z: 15
      }
    ]
  }
];

// --- UTILITY COMPONENTS ---

const useScrollReveal = (options = {}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return [ref, isVisible];
};

const Reveal = ({ children, delay = 0, className = '' }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- MAIN APPLICATION ---
export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(null);
  const [selectedInterest, setSelectedInterest] = useState(null);
  const [activeCollageItem, setActiveCollageItem] = useState(null);
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const cursorRef = useRef(null);

  // Load Google Fonts referenced in src/index.css
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const handleSelectInterest = (interest) => {
    setSelectedInterest(interest);
    setActiveCollageItem(interest?.collage?.[0] || null);
  };

  // Subtle, refined cursor follower
  useEffect(() => {
    let mouseX = -100;
    let mouseY = -100;
    let cursorX = -100;
    let cursorY = -100;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const render = () => {
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove);
    const animId = requestAnimationFrame(render);

    const handleMouseOver = (e) => {
      if (e.target.closest('button, a, .clickable')) setIsHoveringClickable(true);
    };
    const handleMouseOut = (e) => {
      if (e.target.closest('button, a, .clickable')) setIsHoveringClickable(false);
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  // Lock background scroll when modal or side drawer is open
  useEffect(() => {
    document.body.style.overflow = (activeProject || selectedInterest) ? 'hidden' : 'unset';
  }, [activeProject, selectedInterest]);

  return (
    <div className="bg-sand text-espresso min-h-screen selection:bg-chestnut selection:text-sand overflow-x-hidden font-sans">
      {/* Subtle Glass Cursor */}
      <div 
        ref={cursorRef}
        className={`fixed top-0 left-0 w-9 h-9 rounded-full border border-coyote/50 pointer-events-none z-[100] transition-all duration-300 ease-out hidden md:block ${
          isHoveringClickable ? 'scale-150 bg-chestnut/15 border-chestnut' : 'scale-100'
        }`}
      />

      {/* Minimalist Sticky Header */}
      <nav className="fixed top-0 left-0 w-full px-6 md:px-14 py-6 flex justify-between items-center z-40 bg-sand/85 backdrop-blur-md border-b border-coyote/20">
        <a href="#" className="font-code text-xs md:text-sm tracking-widest uppercase text-coyote font-medium hover:text-espresso transition-colors">
          Zoe Ford — ’27
        </a>
        <div className="flex gap-8 text-xs md:text-sm font-medium tracking-wide text-espresso/80">
          <a href="#work" className="hover:text-chestnut transition-colors">Projects</a>
          <a href="#about" className="hover:text-chestnut transition-colors">About & Interests</a>
          <a href="#contact" className="hover:text-chestnut transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="min-h-[92vh] flex flex-col justify-between px-6 md:px-14 pt-36 pb-16 max-w-7xl mx-auto">
        <div className="my-auto">
          <Reveal delay={50}>
            <p className="font-code text-xs md:text-sm uppercase tracking-[0.2em] text-coyote mb-6">
              Lehigh University Undergrad • Computer Science • Philosophy/Ethics
            </p>
          </Reveal>
          
          <Reveal delay={150}>
            <h1 className="text-5xl sm:text-7xl md:text-[5.75rem] font-semibold tracking-tight leading-[1.03] text-espresso">
              Integrated Degree of Engineering, Arts & Sciences{' '}
              <span className="font-editorial italic font-normal text-chestnut text-6xl sm:text-8xl md:text-[6.75rem]">
                Capstone Portfolio.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-12 md:mt-16 flex flex-col md:flex-row md:items-end justify-between gap-8 pt-8 border-t border-coyote/25">
              <p className="text-base md:text-lg text-espresso/80 max-w-xl leading-relaxed">
                My name is Zoe Ford, and I'm a senior at Lehigh University studying Computer Science, interested in cybersecurity, artificial intelligence, and the philosophical/ethical questions behind how and what we build.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#work" 
                  className="inline-flex items-center gap-3 bg-chestnut text-sand px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-coyote transition-colors clickable shadow-sm"
                >
                  Selected Projects <ArrowRight className="w-4 h-4" />
                </a>
                <a 
                  href="#about" 
                  className="inline-flex items-center gap-3 border border-coyote/40 text-espresso px-6 py-3.5 rounded-full text-sm font-medium hover:border-chestnut hover:bg-bronze/10 transition-colors clickable"
                >
                  About & Interests
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Selected Projects Section */}
      <main id="work" className="py-24 px-6 md:px-14 max-w-7xl mx-auto border-t border-coyote/25">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <span className="font-code text-xs uppercase tracking-widest text-coyote">01 / Selected Index</span>
              <h2 className="font-editorial text-5xl md:text-6xl text-espresso mt-2">Selected Projects</h2>
            </div>
            <p className="text-sm text-espresso/75 max-w-sm">
              Click any project card to learn more.
            </p>
          </div>
        </Reveal>

        <div className="space-y-12">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 100}>
              <article 
                onClick={() => setActiveProject(project)}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 md:p-8 rounded-3xl bg-sand-light border border-bronze/30 hover:border-chestnut hover:bg-sand-hover transition-all duration-500 cursor-pointer clickable shadow-sm"
              >
                {/* Project Image */}
                <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[16/10] bg-silver/30">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700"
                  />
                </div>

                {/* Project Meta & Summary */}
                <div className="lg:col-span-6 flex flex-col justify-between lg:pl-4">
                  <div>
                    <div className="flex items-center justify-between font-code text-xs text-coyote mb-4">
                      <span>{project.id} — {project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="text-2xl md:text-4xl font-semibold text-espresso tracking-tight mb-4 group-hover:text-chestnut transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-espresso/80 text-base leading-relaxed mb-8">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-sm font-semibold text-chestnut group-hover:translate-x-1 transition-transform">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4 text-coyote" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </main>

      {/* Interactive "About Me" Portrait Section */}
      <section id="about" className="py-28 px-6 md:px-14 bg-chestnut text-sand border-t border-coyote/30">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <span className="font-code text-xs uppercase tracking-widest text-sand/75">02 / Interactive Portrait</span>
              <h2 className="font-editorial text-5xl md:text-6xl text-sand mt-2 mb-4">
                What makes up me.
              </h2>
              <p className="text-base md:text-lg text-sand/90 leading-relaxed">
                Computer science is only one piece of the picture. Click on any of the items I’m holding to find out more about that interest.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Interactive Portrait Container */}
            <div className="lg:col-span-7">
              <Reveal delay={100}>
                <div className="relative rounded-3xl overflow-hidden border border-sand/30 bg-espresso aspect-[4/3] shadow-2xl">
                  {/* Replace this placeholder src with your actual photo holding your items! */}
                  <img 
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1600&h=900" 
                    alt="Interactive portrait holding bass guitar, choir binder, philosophy books, and keyboard"
                    className="w-full h-full object-cover opacity-85"
                  />
                  
                  {/* Subtle gradient for pin contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-espresso/20 pointer-events-none" />

                  {/* Interactive Hotspot Pins */}
                  {INTEREST_ITEMS.map((item) => {
                    const isSelected = selectedInterest?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectInterest(item)}
                        style={{ left: `${item.x}%`, top: `${item.y}%` }}
                        aria-label={`Explore ${item.label}`}
                        className="group absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-2.5 clickable focus:outline-none"
                      >
                        {/* Pulsing Radar Ring */}
                        <span className="relative flex h-10 w-10 items-center justify-center">
                          <span className="hotspot-pulse absolute inline-flex h-full w-full rounded-full bg-sand" />
                          <span 
                            className={`relative inline-flex items-center justify-center rounded-full h-9 w-9 border transition-all duration-300 ${
                              isSelected 
                                ? 'bg-sand text-chestnut border-sand scale-110' 
                                : 'bg-coyote/90 text-sand border-sand group-hover:bg-sand group-hover:text-espresso'
                            }`}
                          >
                            <Plus className={`w-4 h-4 transition-transform duration-300 ${isSelected ? 'rotate-45' : ''}`} />
                          </span>
                        </span>

                        {/* Floating Pill Label */}
                        <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full text-xs font-medium bg-espresso/85 backdrop-blur-md text-sand border border-sand/30 shadow-lg group-hover:border-sand transition-all whitespace-nowrap">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}

                  {/* Helper Caption inside bottom of photo */}
                  <div className="absolute bottom-4 left-5 right-5 flex justify-between items-center text-xs font-code text-sand/85 pointer-events-none">
                    <span>[ Select a pin to inspect ]</span>
                    <span>4 items</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Quick Directory / Bio Side Column */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal delay={200}>
                <h3 className="font-editorial text-3xl text-sand">
                  A little more context
                </h3>
                <p className="text-sand/90 leading-relaxed mt-3">
                  I’m currently finishing my B.S. in Computer Science (Class of 2027). Whether I’m debugging a web application, singing soprano cantatas, or reading philosophy of mind, I’m drawn to patterns that connect technical rigor with human expression.
                </p>

                <div className="pt-6 border-t border-sand/25 space-y-3">
                  <p className="font-code text-xs uppercase tracking-widest text-sand/70 mb-3">
                    Or jump directly to an item:
                  </p>
                  {INTEREST_ITEMS.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectInterest(item)}
                        className="w-full flex items-center justify-between p-4 rounded-2xl bg-bronze/40 border border-sand/20 hover:border-sand/60 hover:bg-bronze/65 transition-all text-left clickable group"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="p-2 rounded-xl bg-sand/15 text-sand">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-sand">{item.label}</div>
                            <div className="font-code text-xs text-sand/75">{item.tag}</div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-sand/70 group-hover:text-sand group-hover:translate-x-1 transition-all" />
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer id="contact" className="py-20 px-6 md:px-14 max-w-7xl mx-auto border-t border-coyote/25">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div>
            <span className="font-code text-xs uppercase tracking-widest text-coyote">03 / Get in Touch</span>
            <h2 className="font-editorial text-5xl md:text-7xl text-espresso mt-2">
              Let’s have a chat!
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <a href="mailto:zoezford@gmail.com" aria-label="Email" className="p-3.5 border border-coyote/40 text-espresso rounded-full hover:bg-chestnut hover:text-sand hover:border-chestnut transition-colors clickable">
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-3.5 border border-coyote/40 text-espresso rounded-full hover:bg-chestnut hover:text-sand hover:border-chestnut transition-colors clickable">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-coyote/20 flex flex-col sm:flex-row justify-between text-xs font-code text-coyote gap-4">
          <span>© 2026 Zoe Ford</span>
          <span>Built from scratch with React & Tailwind CSS</span>
        </div>
      </footer>

      {/* --- LEFT OVERVIEW DRAWER + RIGHT TACTILE SCRAPBOOK COLLAGE --- */}
      {selectedInterest && (
        <div className="fixed inset-0 z-50 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
          
          {/* 1. LEFT SIDEBAR: Overview & Story */}
          <aside className="w-full lg:w-[440px] xl:w-[480px] shrink-0 bg-sand text-espresso border-b lg:border-b-0 lg:border-r border-coyote/30 shadow-2xl flex flex-col justify-between p-8 md:p-10 lg:h-full lg:overflow-y-auto z-30">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-coyote/20">
                <span className="font-code text-xs uppercase tracking-widest text-coyote">
                  {selectedInterest.tag}
                </span>
                <button 
                  onClick={() => handleSelectInterest(null)}
                  className="p-2 rounded-full border border-coyote/40 text-espresso hover:bg-chestnut hover:text-sand hover:border-chestnut transition-colors clickable"
                  aria-label="Close side panel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bronze/20 text-chestnut text-xs font-semibold mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{selectedInterest.label}</span>
                </div>

                <h3 className="font-editorial text-4xl text-espresso leading-tight mb-6">
                  {selectedInterest.headline}
                </h3>

                <p className="text-espresso/85 text-base leading-relaxed mb-8">
                  {selectedInterest.story}
                </p>

                <div className="pt-6 border-t border-coyote/20">
                  <h4 className="font-code text-xs uppercase tracking-widest text-coyote mb-4">
                    Related Highlights
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedInterest.highlights.map((tag) => (
                      <span 
                        key={tag} 
                        className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-bronze/15 text-espresso border border-bronze/35"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Next / Previous Item Switcher inside Side Drawer */}
            <div className="pt-8 mt-8 border-t border-coyote/20 flex justify-between items-center">
              <span className="font-code text-xs text-coyote">Explore other items</span>
              <div className="flex gap-2">
                {INTEREST_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectInterest(item)}
                    className={`h-2.5 rounded-full transition-all clickable ${
                      selectedInterest.id === item.id ? 'bg-chestnut w-6' : 'w-2.5 bg-silver hover:bg-coyote'
                    }`}
                    aria-label={`Switch to ${item.label}`}
                  />
                ))}
              </div>
            </div>
          </aside>

          {/* 2. RIGHT BLURRED BACKDROP: Freeform Tactile Scrapbook Collage */}
          <div 
            onClick={() => handleSelectInterest(null)}
            className="relative flex-1 bg-espresso/75 backdrop-blur-xl p-6 sm:p-10 flex flex-col justify-between min-h-[680px] lg:h-full overflow-hidden"
          >
            {/* Top Subtle Instruction */}
            <div 
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between text-xs font-code text-sand/80 z-20"
            >
              <span>[ Scrapbook Archive — Click any overlapping piece to bring forward ]</span>
              <button 
                onClick={() => handleSelectInterest(null)}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-sand/30 text-sand hover:bg-chestnut hover:border-chestnut transition-colors clickable"
              >
                ESC / Close
              </button>
            </div>

            {/* Overlapping Scrapbook Canvas (Desktop: Freeform Layered; Mobile: Stacked) */}
            <div 
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 w-full max-w-4xl mx-auto my-4 flex flex-col md:block gap-6 overflow-y-auto md:overflow-visible py-4 md:py-0"
            >
              {selectedInterest.collage?.map((item, idx) => {
                const isActive = activeCollageItem?.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveCollageItem(item)}
                    style={{
                      '--x': `${item.x}%`,
                      '--y': `${item.y}%`,
                      '--w': `${item.w}px`,
                      '--rot': isActive ? '0deg' : `${item.rotate}deg`,
                      zIndex: isActive ? 40 : item.z,
                      animationDelay: `${idx * 75}ms`
                    }}
                    className={`animate-artifact md:absolute md:left-[var(--x)] md:top-[var(--y)] md:w-[var(--w)] mx-auto w-full max-w-[280px] cursor-pointer transition-all duration-300 ease-out clickable select-none ${
                      isActive ? 'scale-[1.06] drop-shadow-[0_28px_40px_rgba(0,0,0,0.65)]' : 'hover:scale-[1.02] drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]'
                    }`}
                  >
                    <div 
                      style={{ transform: `rotate(var(--rot))` }}
                      className="transition-transform duration-300 relative"
                    >
                      {/* ARTIFACT TYPE 1: Taped Polaroid Photo */}
                      {item.type === 'polaroid' && (
                        <div className={`bg-paper p-3 pb-4 rounded-[3px] text-espresso border transition-colors ${isActive ? 'ring-2 ring-bronze' : 'border-black/10'}`}>
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-sand/90 backdrop-blur-[1px] rotate-[-2deg] shadow-sm border-x border-black/5" />
                          
                          <div className="aspect-[4/3] w-full overflow-hidden bg-espresso mb-2.5">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex items-baseline justify-between px-0.5">
                            <span className="font-handwriting text-xl font-semibold leading-none text-espresso">
                              {item.title}
                            </span>
                            <span className="font-code text-[10px] text-coyote">{item.year}</span>
                          </div>
                        </div>
                      )}

                      {/* ARTIFACT TYPE 2: Retro Cassette Tape (Spotify Link) */}
                      {item.type === 'cassette' && (
                        <div className={`bg-espresso p-3 rounded-lg border-2 text-paper shadow-inner ${isActive ? 'border-bronze' : 'border-coyote/50'}`}>
                          <div className="bg-sand text-espresso rounded-[4px] p-2.5 relative overflow-hidden">
                            <div className="h-2 -mx-2.5 -mt-2.5 mb-2 bg-chestnut" />
                            <div className="flex justify-between items-center text-[9px] font-code uppercase tracking-wider text-coyote mb-0.5">
                              <span>SIDE A • 90 MIN</span>
                              <span>SPOTIFY MIX</span>
                            </div>
                            <div className="font-code text-xs font-bold tracking-tight truncate text-espresso">
                              {item.title}
                            </div>
                            <div className="font-handwriting text-base leading-tight text-chestnut truncate">
                              {item.subtitle}
                            </div>

                            <div className="mt-2 bg-espresso rounded-full py-1.5 px-4 flex items-center justify-between border border-black/30">
                              <Disc className={`w-5 h-5 text-sand ${isActive ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
                              <div className="h-2.5 w-12 bg-[#16100C] rounded-sm border border-white/10" />
                              <Disc className={`w-5 h-5 text-sand ${isActive ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
                            </div>
                          </div>
                          <div className="mt-2 mx-auto w-3/4 h-2.5 bg-[#16100C] rounded-t-sm border-t border-white/10" />
                        </div>
                      )}

                      {/* ARTIFACT TYPE 3: Vertical Photobooth Strip */}
                      {item.type === 'photostrip' && (
                        <div className={`bg-chestnut p-2.5 rounded-[2px] shadow-md border ${isActive ? 'ring-2 ring-sand' : 'border-black/20'}`}>
                          <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-bronze shadow-sm border border-black/10" />
                          <div className="space-y-2">
                            {item.images.map((src, i) => (
                              <div key={i} className="aspect-[4/3] w-full overflow-hidden bg-black">
                                <img src={src} alt="" className="w-full h-full object-cover grayscale contrast-125" />
                              </div>
                            ))}
                          </div>
                          <div className="mt-2 text-center font-code text-[9px] tracking-widest text-sand uppercase">
                            {item.year}
                          </div>
                        </div>
                      )}

                      {/* ARTIFACT TYPE 4: Torn / Lined Paper Scrap */}
                      {item.type === 'scrap' && (
                        <div 
                          className={`bg-paper p-4 pt-5 rounded-[2px] text-espresso relative border ${isActive ? 'ring-2 ring-bronze' : 'border-black/10'}`}
                          style={{
                            backgroundImage: 'repeating-linear-gradient(transparent, transparent 23px, rgba(130, 102, 50, 0.18) 24px)'
                          }}
                        >
                          <div className="absolute -top-2.5 left-6 w-12 h-5 bg-bronze/85 rotate-[3deg] shadow-sm" />
                          
                          <div className="font-code text-[10px] uppercase tracking-wider text-coyote mb-1.5">
                            {item.title}
                          </div>
                          <p className="font-handwriting text-2xl leading-[24px] text-espresso whitespace-pre-line">
                            {item.handwriting}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Floating Story Caption Card */}
            <div 
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl mx-auto w-full z-40"
            >
              {activeCollageItem && (
                <div className="p-5 rounded-2xl bg-sand text-espresso border border-coyote/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xl">
                  <div>
                    <div className="flex items-center gap-2 font-code text-xs text-coyote mb-1">
                      <span className="font-semibold text-chestnut">{activeCollageItem.title}</span>
                      <span>•</span>
                      <span>{activeCollageItem.year}</span>
                    </div>
                    <p className="text-sm text-espresso/85 leading-relaxed">
                      {activeCollageItem.caption}
                    </p>
                  </div>

                  {activeCollageItem.link && (
                    <a 
                      href={activeCollageItem.link} 
                      target="_blank" 
                      rel="noreferrer"
                      className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-chestnut text-sand text-xs font-semibold hover:bg-coyote transition-colors clickable"
                    >
                      Listen on Spotify <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- FULL-SCREEN CASE STUDY OVERLAY --- */}
      <div 
        className={`fixed inset-0 z-50 bg-sand text-espresso transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col overflow-y-auto ${
          activeProject ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {activeProject && (
          <div className="min-h-screen flex flex-col relative pb-24">
            <div className="sticky top-0 px-6 md:px-14 py-6 flex justify-between items-center z-30 bg-sand/90 backdrop-blur-md border-b border-coyote/25 w-full">
              <button 
                onClick={() => setActiveProject(null)}
                className="flex items-center gap-2.5 text-sm font-medium text-espresso hover:text-chestnut hover:-translate-x-1 transition-all clickable"
              >
                <ArrowLeft className="w-4 h-4 text-coyote" /> Back to Portfolio
              </button>
              <button 
                onClick={() => setActiveProject(null)}
                className="p-2 border border-coyote/40 rounded-full text-espresso hover:bg-chestnut hover:text-sand hover:border-chestnut transition-colors clickable"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-w-5xl mx-auto w-full px-6 md:px-14 pt-12">
              <div className="font-code text-xs uppercase tracking-widest text-coyote mb-3">
                {activeProject.id} // {activeProject.category} • {activeProject.year}
              </div>
              
              <h1 className="font-editorial text-5xl md:text-7xl text-espresso leading-tight mb-10">
                {activeProject.title}
              </h1>

              <div className="w-full aspect-[16/9] rounded-3xl overflow-hidden border border-bronze/30 mb-14 bg-silver/30 shadow-md">
                <img 
                  src={activeProject.image} 
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-4 space-y-6">
                  <div className="border-t border-coyote/25 pt-4">
                    <h3 className="font-code text-xs uppercase tracking-widest text-coyote mb-1">Context</h3>
                    <p className="text-sm font-medium text-espresso">Undergraduate CS Project</p>
                  </div>
                  <div className="border-t border-coyote/25 pt-4">
                    <h3 className="font-code text-xs uppercase tracking-widest text-coyote mb-1">Technologies</h3>
                    <p className="text-sm font-medium text-espresso">{activeProject.category}</p>
                  </div>
                  <div className="pt-4">
                    <button className="flex items-center justify-center gap-2.5 bg-chestnut text-sand px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-coyote transition-colors clickable w-full shadow-sm">
                      View Source / Live Demo <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="md:col-span-8 space-y-6">
                  <h2 className="text-2xl md:text-3xl font-medium text-espresso leading-snug">
                    {activeProject.description}
                  </h2>
                  <p className="text-espresso/85 text-base md:text-lg leading-relaxed">
                    {activeProject.details}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}