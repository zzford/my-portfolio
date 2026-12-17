import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowLeft, X, ExternalLink, Mail, Plus, Music, BookOpen, Terminal, Mic2, Sparkles, Disc } from 'lucide-react';

import microbioImg from '../assets/projects/microbiology.png';
import streamlineImg from '../assets/projects/streamline.png';
import menuImg from '../assets/projects/getjoy.png';
import chatImg from '../assets/projects/chat-platform.png';
import genImg from '../assets/projects/genderedspaces.jpg';
import ideaImg from '../assets/projects/ideas.jpg';
import aipdf from '../assets/projects/ai-ethics.pdf';

export const PROJECTS = [
  {
    id: '01',
    title: 'IDEAS Capstone: Ethical Analysis of AI Usage',
    category: 'Research / Ethical Frameworks',
    year: '2026',
    description: 'A research paper looking at AI through different ethical frameworks.',
    image: ideaImg,
    link: aipdf,
    linkLabel: 'Read Critical Analysis',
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
    image: genImg,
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