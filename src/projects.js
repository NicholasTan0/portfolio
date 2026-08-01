export const projects = [
  {
    id: 1,
    title: 'Network Traffic Analyzer',
    description: 'A Python tool that monitors live or recorded network traffic, extracts packet details using Scapy, and detects services like HTTP, TLS, and DNS even when they are running on non-standard ports.',
    tags: ['python', 'wireshark']
  },
  {
    id: 2,
    title: 'TCP Service Fingerprinting Tool',
    description: 'A network scanner written in Python that identifies active services by combining SYN scanning, banner grabbing, and TLS certificate inspection to figure out what protocols a server is running.',
    tags: ['python']
  },
  {
    id: 3,
    title: 'Linux Credential Collection Simulation',
    description: 'A lab project that simulates common credential harvesting techniques—like extracting SSH keys and shell histories—to see how attackers operate and help figure out better ways to detect them.',
    tags: ['python', 'linux']
  },
  {
    id: 4,
    title: 'Reverse Engineering & Binary Analysis Lab',
    description: 'A reverse-engineering project using Ghidra and Radare2 to analyze compiled Linux binaries, uncover hidden input validation logic, and document how the code works under the hood.',
    tags: ['linux']
  },
  {
    id: 5,
    title: 'Iterative DNS Resolver',
    description: 'A custom Python-based DNS lookup utility (similar to `dig`) that manually queries root, TLD, and authoritative servers step-by-step to resolve domain names and handle aliases.',
    tags: ['python']
  },
  {
    id: 6,
    title: 'TCP Flow & Congestion Analysis Tool',
    description: 'A network analysis script that parses raw PCAP files, reconstructs TCP conversations from scratch, and calculates metrics like throughput, round-trip time, and packet loss.',
    tags: ['python']
  },
  {
    id: 7,
    title: 'Backup Automation Tool',
    description: 'A simple Bash utility that compresses and archives directories automatically, complete with logging, error checks, and a dry-run mode so you can test it before running.',
    tags: ['bash']
  },
  {
    id: 8,
    title: 'Political Voting Data Analytics Platform',
    description: 'An interactive web app built with React, Leaflet, and Recharts that maps voter registration stats and renders detailed charts to help spot trends and anomalies in political data.',
    tags: ['react', 'javascript', 'html', 'css', 'postgresql', 'spring boot']
  },
  {
    id: 9,
    title: 'Flashcard Application',
    description: 'A full-stack web app that lets users create, edit, and practice custom study decks, built using React, Node.js, Express, and MongoDB.',
    tags: ['mongodb', 'express.js', 'node.js', 'javascript', 'react', 'html', 'css']
  },
  {
    id: 10,
    title: 'Reddit Clone',
    description: 'A simplified Reddit alternative where users can create accounts, set up communities, post content, vote, and leave comments on threads.',
    tags: ['mongodb', 'express.js', 'node.js', 'javascript', 'react', 'html', 'css']
  },
  {
    id: 11,
    title: 'Potion Master',
    description: 'A fast-paced 2D game built in Python using PyGame during a 48-hour hackathon, which took 1st place for Best GameDev Hack.',
    tags: ['python']
  },
  {
    id: 12,
    title: 'First Personal Website',
    description: 'The first iteration of my personal website that I used in 2025.',
    tags: ['react', 'javascript', 'html', 'css', 'tailwind'],
  }
];