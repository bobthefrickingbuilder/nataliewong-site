/* All site content. Mirrors data.json for the static export: every block has a _help note.
   confirm:true  = fact to check with Natalie. Facts now come from her CV (November 2026).
   placeholder:true = value to replace. Turn markers off with site.showDraftMarkers = false. */
window.FS_DATA = {
  site: {
    _help: "Global details. Email is from her CV; the form endpoint is still a placeholder. Never add a phone number or street address.",
    name: "Natalie Wong", given: "Natalie", surname: "Wong", role: "Cellist",
    city: "Ottawa", email: "nat.w457@gmail.com", emailPlaceholder: false,
    domain: "natalie-wong.example", domainPlaceholder: true,
    formEndpoint: "https://formsubmit.co/ajax/PLACEHOLDER",
    social: [
      { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/natalie_c_wong/", placeholder: false },
      { label: "YouTube", icon: "youtube", url: "https://www.youtube.com/@nataliewong3330" }
    ],
    showDraftMarkers: true
  },
  strings: {
    _help: "The four open strings, lowest to highest. Each one is a page. Frequencies are the real open-string pitches.",
    items: [
      { note: "C", pitch: "C2", freq: 65.41, name: "Biography", href: "Biography.dc.html" },
      { note: "G", pitch: "G2", freq: 98.0, name: "Performances", href: "Programme.dc.html" },
      { note: "D", pitch: "D3", freq: 146.83, name: "Photos", href: "Photos.dc.html" },
      { note: "A", pitch: "A3", freq: 220.0, name: "Contact", href: "Contact.dc.html" }
    ],
    prelude: { name: "Home", href: "Prelude.dc.html" },
    landing: "Landing.dc.html"
  },
  intro: {
    "_help": "Short line under the name on Home.",
    "text": "Cellist from Edmonton, Alberta, based in Ottawa. Principal cellist of the Ottawa Pops Orchestra and a prizewinner in the University of Ottawa Concerto Competition.",
    "confirm": false
  },
  statement: {
    "_help": "Two or three sentences in Natalie's voice. Lights up word by word. Draft for Natalie to rewrite.",
    "text": "A few sentences in Natalie's own words will go here, about the music she loves to play and what she hopes listeners take away from it.",
    "draft": true
  },
  media: {
    _help: "Featured video uses youtube-nocookie. Audio excerpts: add an mp3/ogg path in src. With no src, a soft synthesised placeholder plays so the player and reactive strings can be tested.",
    featured: { youtubeId: "CnnYjo1q96w", start: 68, work: "Cello Concerto in E minor, Op. 85", composer: "Elgar", venue: "Venue", year: "Year", placeholder: false },
    audio: [
      { id: "a1", src: "", work: "Work title", movement: "Movement", composer: "Composer", venue: "Venue", year: "Year", placeholder: true, synth: [65.41, 98, 146.83, 130.81, 146.83, 98] },
      { id: "a2", src: "", work: "Work title", movement: "Movement", composer: "Composer", venue: "Venue", year: "Year", placeholder: true, synth: [146.83, 220, 196, 174.61, 164.81, 146.83] },
      { id: "a3", src: "", work: "Work title", movement: "Movement", composer: "Composer", venue: "Venue", year: "Year", placeholder: true, synth: [98, 123.47, 146.83, 196, 146.83, 123.47] }
    ]
  },
  performances: {
    "_help": "One entry per concert. Dates in the past move to Earlier performances automatically. when = the label to show when the exact day is not known (date then only sorts and groups). photo = file in photos/web. No upcoming dates yet: add them here as they are booked, with a real date and time.",
    "items": [
      {
        "id": "p-2026-07",
        "date": "2026-07-15",
        "when": "Summer 2026",
        "title": "Center Stage Strings",
        "venue": "University of Michigan",
        "city": "Ann Arbor, Michigan",
        "with": "Third summer at the festival",
        "programme": [],
        "photo": "IMG_0866.jpg"
      },
      {
        "id": "p-2026-04",
        "date": "2026-04-15",
        "when": "April 2026",
        "title": "Music for a Mission",
        "venue": "Charity concert",
        "city": "Ottawa, Ontario",
        "with": "Organized by Natalie. Raised $700 for the uOttawa Food Bank and St. John the Evangelist Anglican Church.",
        "programme": [],
        "photo": ""
      },
      {
        "id": "p-2025-07b",
        "date": "2025-07-20",
        "when": "Summer 2025",
        "title": "Bowdoin International Music Festival",
        "venue": "",
        "city": "Brunswick, Maine",
        "with": "",
        "programme": [],
        "photo": "IMG_6081.jpg"
      },
      {
        "id": "p-2025-07a",
        "date": "2025-07-10",
        "when": "Summer 2025",
        "title": "Center Stage Strings",
        "venue": "University of Michigan",
        "city": "Ann Arbor, Michigan",
        "with": "",
        "programme": [],
        "photo": ""
      },
      {
        "id": "p-2025-02",
        "date": "2025-02-15",
        "when": "February 2025",
        "title": "Concerto Competition, prizewinner",
        "venue": "University of Ottawa",
        "city": "Ottawa, Ontario",
        "with": "",
        "programme": [],
        "photo": ""
      },
      {
        "id": "p-2024-07",
        "date": "2024-07-15",
        "when": "Summer 2024",
        "title": "Center Stage Strings",
        "venue": "University of Michigan",
        "city": "Ann Arbor, Michigan",
        "with": "",
        "programme": [],
        "photo": ""
      },
      {
        "id": "p-2024-03",
        "date": "2024-03-20",
        "when": "March 2024",
        "title": "Ottawa Pops Orchestra",
        "venue": "",
        "city": "Ottawa, Ontario",
        "with": "Principal cellist",
        "programme": [],
        "photo": ""
      },
      {
        "id": "p-2023-07",
        "date": "2023-07-15",
        "when": "Summer 2023",
        "title": "Summer Strings Academy",
        "venue": "University of Ottawa",
        "city": "Ottawa, Ontario",
        "with": "",
        "programme": [],
        "photo": ""
      },
      {
        "id": "p-2022-07",
        "date": "2022-07-15",
        "when": "Summer 2022",
        "title": "Amici Stringfest",
        "venue": "",
        "city": "Calgary, Alberta",
        "with": "",
        "programme": [],
        "photo": ""
      }
    ]
  },
  engagements: {
    "_help": "Selected freelance engagements from the CV (February 2025 onward), shown on the Performances page. Dates not given.",
    "items": [
      {
        "title": "Celebration of Alexander Shelley and Christopher Deacon",
        "place": "French Embassy, Ottawa"
      },
      {
        "title": "Spain Day with the Embassy of Spain",
        "place": "National Gallery of Canada"
      },
      {
        "title": "Arnie Vered Award presentation",
        "place": "National Arts Centre"
      },
      {
        "title": "Installation of the President and Vice-Chancellor",
        "place": "University of Ottawa"
      },
      {
        "title": "Weddings and private events",
        "place": "Ottawa and area"
      }
    ]
  },
  highlights: {
    "_help": "Home timeline, most recent first. uOttawa prizes lead (2026 first prize), then by latest year and start year. Festivals stay last. place carries the years.",
    "items": [
      {
        "place": "University of Ottawa · 2024–2026",
        "title": "Concerto and chamber music prizes",
        "body": "Concerto Competition finalist in 2024 and prizewinner in 2025. First prize in the Chamber Music Competition in 2026."
      },
      {
        "place": "Ottawa Symphony Orchestra · 2025–2026",
        "title": "Mentorship cellist",
        "body": ""
      },
      {
        "place": "Winspear Centre · 2023–2026",
        "title": "Winspear Scholarship for Advanced Classical Musicians",
        "body": "Awarded four years running."
      },
      {
        "place": "Ottawa Pops Orchestra · 2024",
        "title": "Principal cellist",
        "body": ""
      },
      {
        "place": "Edmonton · 2023",
        "title": "First place overall, Edmonton Speech and Arts Festival",
        "body": "Cello, 17 and under, with the Chateau Lacombe Hotel Scholarship. Second place overall at the Alberta Provincial Music Festival the same spring."
      },
      {
        "place": "Festivals",
        "title": "Texas Cello School, Center Stage Strings, Bowdoin, Agassiz",
        "body": "Fredericksburg, Texas; the University of Michigan, 2024 to 2026; the Bowdoin International Music Festival, 2025; and the Agassiz International Cello Festival of Canada as an Emerging Cellist."
      }
    ]
  },
  bio: {
    "_help": "Third person, from her CV (November 2026). Short is for programmes; long is for the Biography page.",
    "short": "Natalie Wong is a cellist from Edmonton, Alberta, based in Ottawa. A prizewinner in the University of Ottawa Concerto Competition and first-prize winner of its Chamber Music Competition, she has been principal cellist of the Ottawa Pops Orchestra and a mentorship cellist with the Ottawa Symphony Orchestra. She has received the Winspear Scholarship for Advanced Classical Musicians four times.",
    "long": [
      "Natalie Wong is a cellist from Edmonton, Alberta, based in Ottawa, where she is completing a Bachelor of Music at the University of Ottawa.",
      "She was a prizewinner in the University of Ottawa Concerto Competition and won first prize in its Chamber Music Competition. She has been principal cellist of the Ottawa Pops Orchestra and a mentorship cellist with the Ottawa Symphony Orchestra, and has received the Winspear Scholarship for Advanced Classical Musicians four years running.",
      "Her festivals include the Texas Cello School, Center Stage Strings, the Bowdoin International Music Festival and the Agassiz International Cello Festival of Canada, and she has played in masterclasses for Laurence Lesser, Johannes Moser and Alban Gerhardt, among others.",
      "She also performs for weddings and events, with appearances at the French Embassy, the National Gallery of Canada and the National Arts Centre."
    ],
    "confirm": false
  },
  teachers: {
    "_help": "Masterclasses from her CV. No principal teacher is named on the site.",
    "masterclasses": [
      "Laurence Lesser",
      "Richard Aaron",
      "Lluís Claret",
      "Clive Greensmith",
      "Johannes Moser",
      "Bryan Cheng",
      "Alban Gerhardt",
      "Amir Eldan",
      "John Kadz",
      "Shimon Walt",
      "Brian Yoon"
    ]
  },
  map: {
    "_help": "Where she has trained. lat/lon in degrees. kind: home, study, summer or festival.",
    "points": [
      {
        "id": "edm",
        "label": "Edmonton",
        "sub": "Alberta · Home",
        "lat": 53.55,
        "lon": -113.49,
        "kind": "home"
      },
      {
        "id": "ott",
        "label": "Ottawa",
        "sub": "University of Ottawa · Summer Strings Academy",
        "lat": 45.42,
        "lon": -75.7,
        "kind": "study"
      },
      {
        "id": "tx",
        "label": "Fredericksburg, Texas",
        "sub": "Texas Cello School",
        "lat": 30.27,
        "lon": -98.87,
        "kind": "summer"
      },
      {
        "id": "csm",
        "label": "Ann Arbor, Michigan",
        "sub": "Center Stage Strings, University of Michigan · 2024–2026",
        "lat": 42.28,
        "lon": -83.74,
        "kind": "summer"
      },
      {
        "id": "bow",
        "label": "Brunswick, Maine",
        "sub": "Bowdoin International Music Festival · 2025",
        "lat": 43.91,
        "lon": -69.96,
        "kind": "summer"
      },
      {
        "id": "wpg",
        "label": "Winnipeg, Manitoba",
        "sub": "Agassiz International Cello Festival of Canada · Emerging Cellist",
        "lat": 49.9,
        "lon": -97.14,
        "kind": "festival"
      },
      {
        "id": "cgy",
        "label": "Calgary, Alberta",
        "sub": "Amici Stringfest · 2022",
        "lat": 51.05,
        "lon": -114.07,
        "kind": "summer"
      }
    ],
    "arcs": [
      [
        "edm",
        "ott"
      ],
      [
        "edm",
        "cgy"
      ],
      [
        "ott",
        "csm"
      ],
      [
        "ott",
        "bow"
      ],
      [
        "ott",
        "tx"
      ],
      [
        "ott",
        "wpg"
      ]
    ]
  },
  photos: {
    _help: "Files live in photos/web/. items are in the order shown on the Photos page. w/h are pixel sizes, focal is the object-position for crops. cat: performances, portraits or backstage. caption shows in the viewer. credit is the photographer (shown when filled in).",
    hero: { file: "osw-sofa-smile-wide.jpg", w: 1600, h: 1067, focal: "50% 35%", alt: "Natalie Wong smiling on a white sofa with her cello", credit: "" },
    items: [
      {
        "file": "osw-sofa-smile-tall.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong smiling on a white sofa, leaning on her cello",
        "w": 1116,
        "h": 1600,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "IMG_9127.jpg",
        "cat": "performances",
        "caption": "Recital with piano",
        "alt": "Natalie Wong performing with a pianist on a concert stage",
        "w": 1600,
        "h": 905,
        "focal": "50% 55%",
        "credit": ""
      },
      {
        "file": "osw-flowers-laughing.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong laughing, resting her head on her cello's scroll among flowers",
        "w": 1600,
        "h": 1067,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "IMG_4480.jpg",
        "cat": "performances",
        "caption": "With piano, Ottawa Chamberfest",
        "alt": "Natalie Wong playing cello beside a pianist, a Chamberfest banner behind them",
        "w": 1600,
        "h": 1072,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "osw-arches-wide.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong seated with her cello in a white room with tall arches",
        "w": 1600,
        "h": 988,
        "focal": "50% 55%",
        "credit": ""
      },
      {
        "file": "IMG_1002.jpg",
        "cat": "portraits",
        "caption": "Outdoor portrait",
        "alt": "Natalie Wong outdoors in a gown, holding her cello",
        "w": 1067,
        "h": 1600,
        "focal": "50% 30%",
        "credit": ""
      },
      {
        "file": "osw-standing.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong standing beside her cello in a white studio",
        "w": 1067,
        "h": 1600,
        "focal": "50% 30%",
        "credit": ""
      },
      {
        "file": "IMG_4483.jpg",
        "cat": "backstage",
        "caption": "Before a quartet concert",
        "alt": "Natalie Wong and three friends standing with their instrument cases",
        "w": 1175,
        "h": 1600,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "osw-flowers-playing.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong playing cello between columns of pink and peach flowers",
        "w": 1067,
        "h": 1600,
        "focal": "50% 30%",
        "credit": ""
      },
      {
        "file": "IMG_6081.jpg",
        "cat": "performances",
        "caption": "String quartet",
        "alt": "String quartet performing in a glass-walled hall",
        "w": 1600,
        "h": 1066,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "osw-sofa-playing.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong playing cello on a white sofa",
        "w": 1600,
        "h": 1062,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "IMG_4486.jpg",
        "cat": "performances",
        "caption": "Cello ensemble, outdoor stage",
        "alt": "Natalie Wong playing in a cello ensemble on an outdoor stage",
        "w": 1600,
        "h": 1067,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "osw-arch-seated.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong seated in a white arch, leaning on her cello",
        "w": 1027,
        "h": 1600,
        "focal": "50% 70%",
        "credit": ""
      },
      {
        "file": "IMG_2052.jpg",
        "cat": "performances",
        "caption": "Quartet concert",
        "alt": "Natalie Wong playing cello in a string quartet on a wood-panelled stage",
        "w": 1600,
        "h": 939,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "osw-sofa-laughing.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong laughing on a white sofa with her cello",
        "w": 1600,
        "h": 1068,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "IMG_4485.jpg",
        "cat": "backstage",
        "caption": "With the ensemble",
        "alt": "Natalie Wong walking outside with her ensemble",
        "w": 1198,
        "h": 1600,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "osw-playing-closeup.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Close-up of Natalie Wong playing cello, eyes closed",
        "w": 1067,
        "h": 1600,
        "focal": "50% 25%",
        "credit": ""
      },
      {
        "file": "743b707b183a07b90576d2087ca56cb0.jpg",
        "cat": "performances",
        "caption": "Under red stage lights",
        "alt": "Natalie Wong playing cello with an ensemble under red stage lights",
        "w": 1600,
        "h": 1064,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "osw-flowers-standing.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong standing with her cello in front of flower columns",
        "w": 1600,
        "h": 1088,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "IMG_4489.jpg",
        "cat": "performances",
        "caption": "Evening concert outdoors",
        "alt": "Natalie Wong playing cello at an outdoor evening concert",
        "w": 1600,
        "h": 1069,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "osw-sofa-smile-wide.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong smiling on a white sofa with her cello",
        "w": 1600,
        "h": 1067,
        "focal": "50% 35%",
        "credit": ""
      },
      {
        "file": "20251019_151853~2.jpg",
        "cat": "backstage",
        "caption": "October 2025",
        "alt": "Natalie Wong with fellow musicians after a concert, October 2025",
        "w": 1600,
        "h": 1308,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "osw-sofa-smile.jpg",
        "cat": "portraits",
        "caption": "Portrait",
        "alt": "Natalie Wong smiling on a white sofa, her cello across her lap",
        "w": 1600,
        "h": 1062,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "IMG_9576.jpg",
        "cat": "performances",
        "caption": "Chamber music by string lights",
        "alt": "Chamber ensemble performing beneath strings of lights",
        "w": 1600,
        "h": 934,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "150-587-0558_9fz7_198.jpg",
        "cat": "portraits",
        "caption": "Portrait in red qipao",
        "alt": "Natalie Wong seated, playing her cello in a red qipao",
        "w": 1280,
        "h": 1600,
        "focal": "50% 30%",
        "credit": ""
      },
      {
        "file": "IMG_4497-stage.jpg",
        "cat": "performances",
        "caption": "Chamber ensemble",
        "alt": "Chamber ensemble performing on a wood-panelled concert stage",
        "w": 1600,
        "h": 893,
        "focal": "50% 60%",
        "credit": ""
      },
      {
        "file": "a576556b483846eb45b1dfa791fbfd11.jpg",
        "cat": "backstage",
        "caption": "In academic gowns",
        "alt": "Natalie Wong and fellow musicians in academic gowns, carrying their instruments",
        "w": 1600,
        "h": 1067,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "IMG_0866.jpg",
        "cat": "performances",
        "caption": "Ensemble performance",
        "alt": "Natalie Wong performing with an ensemble in front of Canadian flags",
        "w": 1600,
        "h": 1067,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "IMG_7374.jpg",
        "cat": "portraits",
        "caption": "Studio portrait",
        "alt": "Natalie Wong smiling, holding her cello in a white studio",
        "w": 1200,
        "h": 1600,
        "focal": "50% 30%",
        "credit": ""
      },
      {
        "file": "IMG_4481.jpg",
        "cat": "performances",
        "caption": "In the quartet",
        "alt": "Natalie Wong playing cello between two violinists",
        "w": 1600,
        "h": 1079,
        "focal": "50% 40%",
        "credit": ""
      },
      {
        "file": "IMG_2226.jpg",
        "cat": "backstage",
        "caption": "With fellow musicians",
        "alt": "Natalie Wong with fellow musicians, several in traditional dress",
        "w": 1440,
        "h": 960,
        "focal": "50% 40%",
        "credit": ""
      }
    ],
    press: [
      { file: "osw-standing.jpg", title: "Standing with cello", w: 1067, h: 1600, alt: "Natalie Wong standing beside her cello in a white studio", credit: "" },
      { file: "osw-sofa-smile-tall.jpg", title: "Seated with cello", w: 1116, h: 1600, alt: "Natalie Wong smiling on a white sofa, leaning on her cello", credit: "" },
      { file: "osw-sofa-smile-wide.jpg", title: "Seated with cello, landscape", w: 1600, h: 1067, alt: "Natalie Wong smiling on a white sofa with her cello", credit: "" },
      { file: "osw-flowers-standing.jpg", title: "With flowers, landscape", w: 1600, h: 1088, alt: "Natalie Wong standing with her cello in front of flower columns", credit: "" },
      { file: "osw-flowers-playing.jpg", title: "Playing, with flowers", w: 1067, h: 1600, alt: "Natalie Wong playing cello between columns of pink and peach flowers", credit: "" },
      { file: "osw-playing-closeup.jpg", title: "Playing, close-up", w: 1067, h: 1600, alt: "Close-up of Natalie Wong playing cello, eyes closed", credit: "" },
      { file: "IMG_1002.jpg", title: "Outdoor portrait", w: 1067, h: 1600, alt: "Natalie Wong outdoors in a gown, holding her cello", credit: "" }
    ]
  }
};
