import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowLeft, X, ExternalLink, Mail, Plus, Music, BookOpen, Terminal, Mic2, Sparkles, Disc } from 'lucide-react';

import jazzBarImg from '../assets/interests/at-jazz-bar.jpeg';
import bassPhotoImg from '../assets/interests/bass-photo.jpg';
import bassPlayImg from '../assets/interests/bass-playing.png';
import bassPortraitImg from '../assets/interests/bass-portrait.png';
import dolceImg from '../assets/interests/choir-dolce-cute.jpeg';
import bledImg from '../assets/interests/choir-tour-lake-bled.JPG';
import churchImg from '../assets/interests/choir-tour-slovenia-church.jpeg';
import vespersImg from '../assets/interests/choir-vespers-sophomore.jpeg';
import croatiaImg from '../assets/interests/croatia-venue.jpeg';
import marketImg from '../assets/interests/gallway-market.jpeg';
import streetImg from '../assets/interests/gallway-street.JPG';
import sweaterImg from '../assets/interests/gallway-sweater.jpeg';
import cliffsImg from '../assets/interests/gallwy-cliffs.png';
import fountainImg from '../assets/interests/spain-fountain.png';
import sunsetImg from '../assets/interests/spain-sunset.png';
import historyImg from '../assets/interests/spain-history.png';
import portImg from '../assets/interests/portugal-church.png';
import portSImg from '../assets/interests/portugal-shop.JPG';
import portStImg from '../assets/interests/portugal-street.JPG';
import philImg from '../assets/interests/philb.jpg';

// Interactive items held in portrait
// Each collage item has x (%), y (%), w (px), rotate (deg), and z (layer order)
export const INTEREST_ITEMS = [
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
        subtitle: 'Jaco Pastorius • Mo-town • Thundercat',
        caption: 'The tracks I put on whenever I need to lock into a pocket or practice ghost notes and syncopation.',
        link: 'https://open.spotify.com/playlist/4zDpWBePXzhj32BuimwDGT',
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
          portImg,
          portSImg,
          portStImg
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
        image: philImg,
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