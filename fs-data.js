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
      { label: "Instagram", icon: "instagram", url: "#", placeholder: true },
      { label: "YouTube", icon: "youtube", url: "#", placeholder: true }
    ],
    showDraftMarkers: true
  },
  strings: {
    _help: "The four open strings, lowest to highest. Each one is a page. Frequencies are the real open-string pitches.",
    items: [
      { note: "C", pitch: "C2", freq: 65.41, name: "Biography", href: "Biography.dc.html" },
      { note: "G", pitch: "G2", freq: 98.0, name: "Programme", href: "Programme.dc.html" },
      { note: "D", pitch: "D3", freq: 146.83, name: "Photos", href: "Photos.dc.html" },
      { note: "A", pitch: "A3", freq: 220.0, name: "Contact", href: "Contact.dc.html" }
    ],
    prelude: { name: "Home", href: "Prelude.dc.html" },
    landing: "Landing.dc.html"
  },
  intro: {
    "_help": "Short line under the name on Home.",
    "text": "Cellist from Edmonton, Alberta, based in Ottawa. A prizewinner in the University of Ottawa Concerto Competition, she has been principal cellist of the Ottawa Pops Orchestra and a mentorship cellist with the Ottawa Symphony Orchestra.",
    "confirm": false
  },
  statement: {
    "_help": "Two or three sentences in Natalie's voice. Lights up word by word. Draft for Natalie to rewrite.",
    "text": "I grew up playing in Edmonton and now make my musical home in Ottawa. I play concertos, recitals and chamber music, as well as music for weddings and events, and I am booking performances for the coming seasons.",
    "draft": true
  },
  media: {
    _help: "Featured video uses youtube-nocookie. Audio excerpts: add an mp3/ogg path in src. With no src, a soft synthesised placeholder plays so the player and reactive strings can be tested.",
    featured: { youtubeId: "", work: "Cello Concerto in E minor, Op. 85", composer: "Elgar", venue: "Venue", year: "Year", placeholder: true },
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
    "_help": "Selected freelance engagements from the CV (February 2025 onward), shown on the Concerts page. Dates not given.",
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
    "_help": "Home timeline, in order. place carries the years.",
    "items": [
      {
        "place": "Edmonton · 2023",
        "title": "First place overall, Edmonton Speech and Arts Festival",
        "body": "Cello, 17 and under, with the Chateau Lacombe Hotel Scholarship. Second place overall at the Alberta Provincial Music Festival the same spring."
      },
      {
        "place": "Winspear Centre · 2023–2026",
        "title": "Winspear Scholarship for Advanced Classical Musicians",
        "body": "Awarded four years running."
      },
      {
        "place": "University of Ottawa · 2024–2026",
        "title": "Concerto and chamber music prizes",
        "body": "Concerto Competition finalist in 2024 and prizewinner in 2025. First prize in the Chamber Music Competition in 2026."
      },
      {
        "place": "Ottawa Pops Orchestra · 2024",
        "title": "Principal cellist",
        "body": ""
      },
      {
        "place": "Ottawa Symphony Orchestra · 2025–2026",
        "title": "Mentorship cellist",
        "body": ""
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
      "She was a prizewinner in the University of Ottawa Concerto Competition in 2025, after reaching the final in 2024, and won first prize in the university's Chamber Music Competition in 2026. She has been principal cellist of the Ottawa Pops Orchestra and a mentorship cellist with the Ottawa Symphony Orchestra, and is a member of the Local 180 Musicians' Association.",
      "She has received the Winspear Scholarship for Advanced Classical Musicians every year from 2023 to 2026, along with the Anne Burrows Scholarship, the University of Ottawa's Calixa-Lavallée and Gouin-Boudreau scholarships, and first place for the ADÉMSA Scholarship. She also took second prize in the university's BIPOC Solo Composers Competition.",
      "In Alberta she won first place overall in cello, 17 and under, at the Edmonton Speech and Arts Festival, with the Chateau Lacombe Hotel Scholarship, and second place overall at the Alberta Provincial Music Festival.",
      "Her festivals include the Texas Cello School, Center Stage Strings at the University of Michigan, the Bowdoin International Music Festival and the Agassiz International Cello Festival of Canada, where she was an Emerging Cellist. She has played in masterclasses for Laurence Lesser, Richard Aaron, Lluís Claret, Clive Greensmith, Johannes Moser, Alban Gerhardt and Amir Eldan, among others.",
      "She performs for weddings and events, and has played at the French Embassy, for Spain Day at the National Gallery of Canada, at the Arnie Vered Award presentation at the National Arts Centre, and at the installation of the University of Ottawa's President and Vice-Chancellor. In 2026 she organized Music for a Mission, a charity concert that raised $700 for the uOttawa Food Bank and St. John the Evangelist Anglican Church.",
      "Away from the cello she holds a first-degree black belt in karate."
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
  repertoire: {
    _help: "Grouped list. Composer first in small caps, work in <cite>.",
    groups: [
      { group: "Concertos", items: [{ composer: "Elgar", work: "Cello Concerto in E minor, Op. 85" }], placeholder: true },
      { group: "Sonatas", items: [{ composer: "Composer", work: "To be added" }], placeholder: true },
      { group: "Solo Bach", items: [{ composer: "Bach", work: "Suites for solo cello, to be listed" }], placeholder: true },
      { group: "Chamber", items: [{ composer: "Composer", work: "To be added" }], placeholder: true }
    ]
  },
  photos: {
    _help: "Files live in photos/web/. w/h are pixel sizes (to confirm), focal is the object-position for crops. cat: performances, portraits or backstage. credit is the photographer.",
    hero: { file: "agassiz-festival-profile.jpg", w: 1600, h: 1404, focal: "50% 35%", alt: "Natalie Wong smiling, against a grey backdrop", credit: "" },
    shoots: [
      { id: "agassiz", title: "Festival profile", kind: "Portraits", where: "Agassiz festival", year: "" },
      { id: "studio", title: "Studio portraits", kind: "Portraits", where: "Session to confirm", year: "" },
      { id: "session", title: "Portrait session", kind: "Portraits", where: "Session to confirm", year: "" },
      { id: "quartet", title: "Quartet concert", kind: "Performances", where: "Venue to confirm", year: "" },
      { id: "concerts", title: "Concerts", kind: "Performances", where: "Venues to confirm", year: "" },
      { id: "backstage", title: "Backstage", kind: "Backstage", where: "Friends and ensembles", year: "" }
    ],
    items: [
      { file: "IMG_7368.jpg", cat: "portraits", shoot: "studio", w: 1085, h: 1600, focal: "50% 30%", alt: "Studio portrait with cello", credit: "" },
      { file: "IMG_7371.jpg", cat: "portraits", shoot: "studio", w: 1280, h: 1600, focal: "50% 30%", alt: "Studio portrait", credit: "" },
      { file: "IMG_7374.jpg", cat: "portraits", shoot: "studio", w: 1200, h: 1600, focal: "50% 30%", alt: "Studio portrait", credit: "" },
      { file: "150-587-0558_9fz7_198.jpg", cat: "portraits", shoot: "session", w: 1280, h: 1600, focal: "50% 30%", alt: "Portrait", credit: "" },
      { file: "150-587-0558_6zf7_196.jpg", cat: "portraits", shoot: "session", w: 1280, h: 1600, focal: "50% 30%", alt: "Portrait", credit: "" },
      { file: "IMG_1002.jpg", cat: "portraits", shoot: "session", w: 1067, h: 1600, focal: "50% 30%", alt: "Portrait", credit: "" },
      { file: "IMG_4484.jpg", cat: "portraits", shoot: "quartet", w: 1188, h: 1600, focal: "50% 30%", alt: "Portrait", credit: "" },
      { file: "IMG_4480.jpg", cat: "performances", shoot: "quartet", w: 1600, h: 1072, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "IMG_4489.jpg", cat: "performances", shoot: "quartet", w: 1600, h: 1069, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "IMG_4486.jpg", cat: "performances", shoot: "quartet", w: 1600, h: 1067, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "IMG_9127.jpg", cat: "performances", shoot: "concerts", w: 1600, h: 905, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "743b707b183a07b90576d2087ca56cb0.jpg", cat: "performances", shoot: "concerts", w: 1600, h: 1064, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "IMG_4497.jpg", cat: "performances", shoot: "quartet", w: 1600, h: 1199, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "IMG_6081.jpg", cat: "performances", shoot: "concerts", w: 1600, h: 1066, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "IMG_0866.jpg", cat: "performances", shoot: "concerts", w: 1600, h: 1067, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "IMG_2052.jpg", cat: "performances", shoot: "concerts", w: 1600, h: 939, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "IMG_9576.jpg", cat: "performances", shoot: "concerts", w: 1600, h: 934, focal: "50% 40%", alt: "Natalie Wong performing", credit: "" },
      { file: "IMG_4483.jpg", cat: "backstage", shoot: "backstage", w: 1175, h: 1600, focal: "50% 40%", alt: "Backstage with friends", caption: "Backstage, quartet concert", credit: "" },
      { file: "IMG_4485.jpg", cat: "backstage", shoot: "backstage", w: 1198, h: 1600, focal: "50% 40%", alt: "Backstage with the ensemble", caption: "With the ensemble", credit: "" },
      { file: "20251019_151853~2.jpg", cat: "backstage", shoot: "backstage", w: 1600, h: 1308, focal: "50% 40%", alt: "Backstage, October 2025", caption: "October 2025", credit: "" },
      { file: "a576556b483846eb45b1dfa791fbfd11.jpg", cat: "backstage", shoot: "backstage", w: 1600, h: 1067, focal: "50% 40%", alt: "Backstage with friends", caption: "Caption to add", credit: "" },
      { file: "IMG_2226.jpg", cat: "backstage", shoot: "backstage", w: 1440, h: 960, focal: "50% 40%", alt: "Backstage", caption: "Caption to add", credit: "" }
    ],
    press: [
      { file: "agassiz-festival-profile.jpg", title: "Festival profile", w: 1600, h: 1404, alt: "Natalie Wong smiling, grey backdrop", credit: "" },
      { file: "IMG_7368.jpg", title: "Studio portrait with cello", w: 1085, h: 1600, alt: "Studio portrait with cello", credit: "" },
      { file: "IMG_7371.jpg", title: "Studio portrait", w: 1280, h: 1600, alt: "Studio portrait", credit: "" },
      { file: "150-587-0558_9fz7_198.jpg", title: "Portrait, standing", w: 1280, h: 1600, alt: "Portrait", credit: "" },
      { file: "IMG_1002.jpg", title: "Portrait", w: 1067, h: 1600, alt: "Portrait", credit: "" },
      { file: "IMG_4484.jpg", title: "Portrait, quartet concert", w: 1188, h: 1600, alt: "Portrait", credit: "" }
    ]
  }
};
