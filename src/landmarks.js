// Landmark data: positions, building geometry, and info about Ishaan
export const landmarks = [
  {
    id: 'main-quad',
    name: 'THE MAIN QUAD',
    position: { x: 0, z: 0 },
    buildingColor: 0xa29bfe,
    accentColor: 0x6c5ce7,
    glowColor: '#a29bfe',
    tag: 'MISSION & VISION',
    title: 'The Main Quad',
    content: `
      <p><span class="highlight">Ishaan Chamoli</span> is a Computer Science student at UIUC, on a mission to <span class="highlight">build AI for the developing world</span>.</p>
      <p>As an <span class="highlight">a16z Speedrun Founder</span>, he's building at the intersection of technology and social impact — creating tools that make a real difference.</p>
      <div class="divider"></div>
      <p>"404: Normalcy Not Found" — self-proclaimed proud card-carrying member of the nerd brigade.</p>
      <div style="margin-top:10px">
        <span class="tag">CS @ UIUC</span>
        <span class="tag">a16z Speedrun</span>
        <span class="tag">AI for Good</span>
        <span class="tag">Builder</span>
      </div>
    `,
    buildings: [
      // Central open quad area with low decorative walls
      { w: 12, h: 0.5, d: 0.3, ox: 0, oy: 0.25, oz: -6, color: 0x636e72 },
      { w: 12, h: 0.5, d: 0.3, ox: 0, oy: 0.25, oz: 6, color: 0x636e72 },
      { w: 0.3, h: 0.5, d: 12, ox: -6, oy: 0.25, oz: 0, color: 0x636e72 },
      { w: 0.3, h: 0.5, d: 12, ox: 6, oy: 0.25, oz: 0, color: 0x636e72 },
      // Lamp posts at corners
      { w: 0.3, h: 3, d: 0.3, ox: -5, oy: 1.5, oz: -5, color: 0xffeaa7, emissive: 0xffeaa7 },
      { w: 0.3, h: 3, d: 0.3, ox: 5, oy: 1.5, oz: -5, color: 0xffeaa7, emissive: 0xffeaa7 },
      { w: 0.3, h: 3, d: 0.3, ox: -5, oy: 1.5, oz: 5, color: 0xffeaa7, emissive: 0xffeaa7 },
      { w: 0.3, h: 3, d: 0.3, ox: 5, oy: 1.5, oz: 5, color: 0xffeaa7, emissive: 0xffeaa7 },
    ]
  },
  {
    id: 'illini-union',
    name: 'ILLINI UNION',
    position: { x: -40, z: -10 },
    buildingColor: 0xe17055,
    accentColor: 0xd63031,
    glowColor: '#e17055',
    tag: 'LIFE & INTERESTS',
    title: 'Illini Union',
    content: `
      <p>Beyond code, Ishaan is a person of many talents and passions:</p>
      <div class="divider"></div>
      <p><span class="highlight">Model UN Legend</span> — attended 60+ conferences and founded DIY MUN, a network of 10 charity events engaging 1,000 participants.</p>
      <p><span class="highlight">Athlete</span> — sub-national level air pistol shooter, competitive sports climber, and search & rescue trained.</p>
      <p><span class="highlight">Speedcuber</span> — because why not solve a Rubik's cube at speed?</p>
      <div style="margin-top:10px">
        <span class="tag">60+ MUNs</span>
        <span class="tag">Air Pistol</span>
        <span class="tag">Climbing</span>
        <span class="tag">Speedcuber</span>
        <span class="tag">Search & Rescue</span>
      </div>
    `,
    buildings: [
      // Main Union building - large brick structure
      { w: 14, h: 6, d: 8, ox: 0, oy: 3, oz: 0, color: 0xe17055 },
      // Upper section
      { w: 10, h: 3, d: 6, ox: 0, oy: 7.5, oz: 0, color: 0xd63031 },
      // Tower element
      { w: 3, h: 4, d: 3, ox: 0, oy: 11, oz: 0, color: 0xc0392b },
      // Entrance columns
      { w: 0.5, h: 4, d: 0.5, ox: -3, oy: 2, oz: 4.5, color: 0xfab1a0 },
      { w: 0.5, h: 4, d: 0.5, ox: -1, oy: 2, oz: 4.5, color: 0xfab1a0 },
      { w: 0.5, h: 4, d: 0.5, ox: 1, oy: 2, oz: 4.5, color: 0xfab1a0 },
      { w: 0.5, h: 4, d: 0.5, ox: 3, oy: 2, oz: 4.5, color: 0xfab1a0 },
      // Entrance overhang
      { w: 8, h: 0.4, d: 2, ox: 0, oy: 4.2, oz: 5, color: 0xd63031 },
      // Windows (lit up)
      { w: 1.5, h: 1.5, d: 0.1, ox: -4, oy: 4, oz: 4.05, color: 0xffeaa7, emissive: 0xffeaa7 },
      { w: 1.5, h: 1.5, d: 0.1, ox: 4, oy: 4, oz: 4.05, color: 0xffeaa7, emissive: 0xffeaa7 },
      { w: 1.5, h: 1.5, d: 0.1, ox: -4, oy: 7, oz: 4.05, color: 0xffeaa7, emissive: 0x997700 },
      { w: 1.5, h: 1.5, d: 0.1, ox: 4, oy: 7, oz: 4.05, color: 0xffeaa7, emissive: 0x997700 },
    ]
  },
  {
    id: 'foellinger',
    name: 'FOELLINGER',
    position: { x: 0, z: -35 },
    buildingColor: 0xfab1a0,
    accentColor: 0xe17055,
    glowColor: '#fab1a0',
    tag: 'EDUCATION',
    title: 'Foellinger Auditorium',
    content: `
      <p>The iconic auditorium at the south end of the Quad — just like Ishaan's CS journey at Illinois.</p>
      <div class="divider"></div>
      <p><span class="highlight">Computer Science</span> at the University of Illinois Urbana-Champaign — one of the top CS programs in the world.</p>
      <p>Studying at the intersection of <span class="highlight">AI, product design, and social impact</span> — building skills that bridge technology with real-world problems.</p>
      <div style="margin-top:10px">
        <span class="tag">Computer Science</span>
        <span class="tag">UI/UX Design</span>
        <span class="tag">Product Design</span>
        <span class="tag">Web Development</span>
        <span class="tag">AI/ML</span>
      </div>
    `,
    buildings: [
      // Main auditorium body
      { w: 12, h: 7, d: 10, ox: 0, oy: 3.5, oz: 0, color: 0xfab1a0 },
      // Triangular pediment (approximated with thin box)
      { w: 10, h: 0.5, d: 8, ox: 0, oy: 7.25, oz: 0, color: 0xe17055 },
      { w: 8, h: 0.5, d: 6, ox: 0, oy: 7.75, oz: 0, color: 0xe17055 },
      { w: 6, h: 0.5, d: 4, ox: 0, oy: 8.25, oz: 0, color: 0xe17055 },
      { w: 4, h: 0.5, d: 3, ox: 0, oy: 8.75, oz: 0, color: 0xe17055 },
      { w: 2, h: 0.5, d: 2, ox: 0, oy: 9.25, oz: 0, color: 0xd63031 },
      // Grand columns at front
      { w: 0.6, h: 7, d: 0.6, ox: -4.5, oy: 3.5, oz: 5.5, color: 0xdfe6e9 },
      { w: 0.6, h: 7, d: 0.6, ox: -2.5, oy: 3.5, oz: 5.5, color: 0xdfe6e9 },
      { w: 0.6, h: 7, d: 0.6, ox: -0.5, oy: 3.5, oz: 5.5, color: 0xdfe6e9 },
      { w: 0.6, h: 7, d: 0.6, ox: 1.5, oy: 3.5, oz: 5.5, color: 0xdfe6e9 },
      { w: 0.6, h: 7, d: 0.6, ox: 3.5, oy: 3.5, oz: 5.5, color: 0xdfe6e9 },
      // Steps
      { w: 12, h: 0.3, d: 1.5, ox: 0, oy: 0.15, oz: 6.5, color: 0xdfe6e9 },
      { w: 11, h: 0.3, d: 1.5, ox: 0, oy: 0.45, oz: 6, color: 0xb2bec3 },
      { w: 10, h: 0.3, d: 1.5, ox: 0, oy: 0.75, oz: 5.5, color: 0xdfe6e9 },
    ]
  },
  {
    id: 'cif',
    name: 'CIF',
    position: { x: 35, z: 15 },
    buildingColor: 0x74b9ff,
    accentColor: 0x0984e3,
    glowColor: '#74b9ff',
    tag: 'PROJECTS & IMPACT',
    title: 'Campus Instructional Facility',
    content: `
      <p>Where ideas become projects — Ishaan's work creating real-world impact:</p>
      <div class="divider"></div>
      <p><span class="highlight">SafeR</span> — a web-based safety initiative and geographic safety mapping platform at safermaps.org.</p>
      <p><span class="highlight">AI Youth Council</span> — leadership role in youth-focused AI advocacy, pushing for responsible AI development.</p>
      <p><span class="highlight">DIY MUN</span> — founded a Model UN network of 10 charity events, funding education for <span class="highlight">100 rural Himalayan students</span>.</p>
      <div style="margin-top:10px">
        <span class="tag">SafeR Maps</span>
        <span class="tag">AI Youth Council</span>
        <span class="tag">DIY MUN</span>
        <span class="tag">Social Reform</span>
      </div>
    `,
    buildings: [
      // Modern glass-style building
      { w: 10, h: 5, d: 8, ox: 0, oy: 2.5, oz: 0, color: 0x74b9ff },
      // Glass panels (emissive for glow)
      { w: 9, h: 4, d: 0.1, ox: 0, oy: 3, oz: 4.05, color: 0x74b9ff, emissive: 0x0984e3 },
      { w: 9, h: 4, d: 0.1, ox: 0, oy: 3, oz: -4.05, color: 0x74b9ff, emissive: 0x0984e3 },
      // Upper level
      { w: 8, h: 3, d: 6, ox: 0, oy: 6.5, oz: 0, color: 0x0984e3 },
      // Rooftop accent
      { w: 4, h: 0.5, d: 3, ox: 0, oy: 8.25, oz: 0, color: 0x74b9ff, emissive: 0x0984e3 },
      // Entrance
      { w: 3, h: 3, d: 1, ox: 0, oy: 1.5, oz: 4.5, color: 0xdfe6e9, emissive: 0x444444 },
    ]
  },
  {
    id: 'grainger',
    name: 'GRAINGER LIBRARY',
    position: { x: -30, z: 30 },
    buildingColor: 0xffeaa7,
    accentColor: 0xfdcb6e,
    glowColor: '#ffeaa7',
    tag: 'IMPACT & AFFILIATIONS',
    title: 'Grainger Library',
    content: `
      <p>Where knowledge lives — Ishaan's impact reaches far beyond campus:</p>
      <div class="divider"></div>
      <p><span class="highlight">Global Affiliations</span> — recognized by the UN, World Economic Forum, Intel, and India's Ministry of Science & Technology.</p>
      <p><span class="highlight">Visually Impaired Support</span> — pitched and led a 4-day outdoor education program for the National Women's Blind Cricket Team with Samarthanam Trust.</p>
      <p><span class="highlight">Social Reform</span> — active work with Jansuraaj organization in India.</p>
      <div style="margin-top:10px">
        <span class="tag">United Nations</span>
        <span class="tag">World Economic Forum</span>
        <span class="tag">Intel</span>
        <span class="tag">IIT KGP Foundation</span>
        <span class="tag">Times of India</span>
      </div>
    `,
    buildings: [
      // Main library - classical style
      { w: 14, h: 5, d: 10, ox: 0, oy: 2.5, oz: 0, color: 0xffeaa7 },
      // Roof
      { w: 15, h: 0.5, d: 11, ox: 0, oy: 5.25, oz: 0, color: 0xfdcb6e },
      // Upper section
      { w: 10, h: 3, d: 7, ox: 0, oy: 7, oz: 0, color: 0xf9ca24 },
      // Dome approximation
      { w: 4, h: 2, d: 4, ox: 0, oy: 9.5, oz: 0, color: 0xfdcb6e },
      { w: 2.5, h: 1.5, d: 2.5, ox: 0, oy: 11.25, oz: 0, color: 0xf9ca24, emissive: 0x665500 },
      // Columns
      { w: 0.5, h: 5, d: 0.5, ox: -5, oy: 2.5, oz: 5.5, color: 0xdfe6e9 },
      { w: 0.5, h: 5, d: 0.5, ox: -2.5, oy: 2.5, oz: 5.5, color: 0xdfe6e9 },
      { w: 0.5, h: 5, d: 0.5, ox: 0, oy: 2.5, oz: 5.5, color: 0xdfe6e9 },
      { w: 0.5, h: 5, d: 0.5, ox: 2.5, oy: 2.5, oz: 5.5, color: 0xdfe6e9 },
      { w: 0.5, h: 5, d: 0.5, ox: 5, oy: 2.5, oz: 5.5, color: 0xdfe6e9 },
      // Windows
      { w: 2, h: 2, d: 0.1, ox: -4, oy: 3, oz: 5.05, color: 0xffeaa7, emissive: 0xffeaa7 },
      { w: 2, h: 2, d: 0.1, ox: 0, oy: 3, oz: 5.05, color: 0xffeaa7, emissive: 0xffeaa7 },
      { w: 2, h: 2, d: 0.1, ox: 4, oy: 3, oz: 5.05, color: 0xffeaa7, emissive: 0xffeaa7 },
    ]
  }
];

export const INTERACT_DISTANCE = 12;
