/* All site content. Mirrors data.json for the static export: every block has a _help note.
   confirm:true  = fact from the undated festival bio, check with Natalie.
   placeholder:true = value to replace. Turn markers off with site.showDraftMarkers = false. */
window.FS_DATA = {
  site: {
    _help: "Global details. Email and form endpoint are placeholders. Never add a phone number or street address.",
    name: "Natalie Wong", given: "Natalie", surname: "Wong", role: "Cellist",
    city: "Ottawa", email: "hello@natalie-wong.example", emailPlaceholder: true,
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
    _help: "Short line under the name on Prelude.",
    text: "Cellist from Edmonton, Alberta. Fourth-year Bachelor of Music at the University of Ottawa, studying with Paul Marleyn.",
    confirm: true
  },
  statement: {
    _help: "Two or three sentences in Natalie's voice. Lights up word by word. Draft for Natalie to rewrite.",
    text: "I grew up playing in Edmonton and came to Ottawa to study with Paul Marleyn. I play concertos, recitals and chamber music, and I am booking performances for the coming seasons.",
    draft: true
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
    _help: "One entry per concert. Dates in the past move to Earlier performances automatically. photo = file in photos/web shown when hovering the venue. season = label for the archive.",
    items: [
      { id: "p-2027-04", date: "2027-04-10", time: "20:00", durationMinutes: 120, title: "Concerto appearance", venue: "Venue to confirm", city: "Ottawa, Ontario", with: "Orchestra to confirm", programme: [{ composer: "Elgar", work: "Cello Concerto in E minor, Op. 85" }], photo: "", placeholder: true },
      { id: "p-2027-02", date: "2027-02-19", time: "19:30", durationMinutes: 120, title: "Recital", venue: "Venue to confirm", city: "Ottawa, Ontario", with: "Pianist to confirm", programme: [{ composer: "Composer", work: "Programme to be announced" }], photo: "", placeholder: true },
      { id: "p-2026-10", date: "2026-10-24", time: "19:30", durationMinutes: 120, title: "Ottawa Pops Orchestra", venue: "Venue to confirm", city: "Ottawa, Ontario", with: "Principal cello", programme: [{ composer: "Composer", work: "Programme to be added" }], photo: "IMG_2052.jpg", placeholder: true },
      { id: "p-2026-07", date: "2026-07-18", time: "19:00", durationMinutes: 90, title: "Festival concert", venue: "Venue to confirm", city: "City to confirm", with: "", programme: [{ composer: "Composer", work: "Programme to be added" }], photo: "IMG_4486.jpg", placeholder: true },
      { id: "p-2026-03", date: "2026-03-14", time: "19:30", durationMinutes: 120, title: "Chamber music", venue: "Venue to confirm", city: "Ottawa, Ontario", with: "Ensemble to confirm", programme: [{ composer: "Composer", work: "Programme to be added" }], photo: "IMG_9127.jpg", placeholder: true },
      { id: "p-2025-11", date: "2025-11-15", time: "19:30", durationMinutes: 120, title: "Soloist appearance, uOttawa Concerto Competition prize", venue: "Venue to confirm", city: "Ottawa, Ontario", with: "Orchestra to confirm", programme: [{ composer: "Composer", work: "Concerto to confirm" }], photo: "IMG_4489.jpg", placeholder: true, confirm: true },
      { id: "p-2025-07", date: "2025-07-12", time: "19:30", durationMinutes: 90, title: "Bowdoin International Music Festival", venue: "Venue to confirm", city: "Brunswick, Maine", with: "", programme: [{ composer: "Composer", work: "Programme to be added" }], photo: "IMG_6081.jpg", placeholder: true, confirm: true },
      { id: "p-2024-07", date: "2024-07-20", time: "19:00", durationMinutes: 90, title: "Center Stage Strings", venue: "Venue to confirm", city: "Michigan", with: "", programme: [{ composer: "Composer", work: "Programme to be added" }], photo: "IMG_0866.jpg", placeholder: true, confirm: true }
    ]
  },
  highlights: {
    _help: "Prelude timeline, in order. Years to add.",
    items: [
      { place: "Edmonton", title: "Early training and festival prizes", body: "Second place at the Alberta Provincial Music Festival. Performed at the Canada West Music Festival. Supported by the Edmonton Community Foundation.", year: "", confirm: true },
      { place: "University of Ottawa", title: "Top prize, uOttawa Concerto Competition", body: "The prize included a soloist appearance.", year: "", confirm: true },
      { place: "Ottawa Pops Orchestra", title: "Principal cello", body: "", year: "", confirm: true },
      { place: "Ottawa Symphony Orchestra", title: "Mentorship position", body: "", year: "", confirm: true },
      { place: "Summer festivals", title: "Bowdoin, Center Stage Strings, uOttawa Summer String Academy", body: "Brunswick, Maine; Michigan; Ottawa.", year: "", confirm: true }
    ]
  },
  bio: {
    _help: "Third person. Short is for programmes; long is for the Biography page. Titles of works go in <cite>.",
    short: "Natalie Wong is a cellist from Edmonton, Alberta, in the fourth year of a Bachelor of Music at the University of Ottawa with Paul Marleyn. She won top prize in the uOttawa Concerto Competition, is principal cello of the Ottawa Pops Orchestra and holds a mentorship position with the Ottawa Symphony Orchestra.",
    long: [
      "Natalie Wong is a cellist from Edmonton, Alberta. She is in the fourth year of a Bachelor of Music at the University of Ottawa, where she studies with Paul Marleyn.",
      "She won top prize in the uOttawa Concerto Competition, which brought a soloist appearance. She is principal cello of the Ottawa Pops Orchestra and holds a mentorship position with the Ottawa Symphony Orchestra.",
      "Before moving to Ottawa she placed second at the Alberta Provincial Music Festival and performed at the Canada West Music Festival. She also placed second in the BIPOC Composer competition.",
      "Her summers have included the Bowdoin International Music Festival in Maine, Center Stage Strings in Michigan and the uOttawa Summer String Academy. Her studies have been supported by the Edmonton Community Foundation.",
      "Away from the cello she runs, mountain bikes, skis and climbs."
    ],
    confirm: true
  },
  teachers: {
    _help: "Principal teacher sits apart. Others drift in the marquee rows.",
    principal: { name: "Paul Marleyn", role: "Principal teacher, University of Ottawa" },
    others: ["Laurence Lesser", "Richard Aaron", "Denise Djokic", "Edward Arron", "David Ying", "Amir Eldan", "Leo Singer", "Horacio Contreras", "Denis Brott", "Leana Rutt", "Caroline Stinson", "David Evenchick", "Shimon Walt", "Wendy Warner"],
    confirm: true
  },
  map: {
    _help: "Training map points. lat/lon in degrees. kind: home, study or summer.",
    points: [
      { id: "edm", label: "Edmonton", sub: "Alberta · Home", lat: 53.55, lon: -113.49, kind: "home" },
      { id: "ott", label: "Ottawa", sub: "University of Ottawa", lat: 45.42, lon: -75.70, kind: "study" },
      { id: "bow", label: "Brunswick, Maine", sub: "Bowdoin International Music Festival", lat: 43.91, lon: -69.96, kind: "summer" },
      { id: "csm", label: "Michigan", sub: "Center Stage Strings", lat: 42.28, lon: -83.74, kind: "summer" }
    ],
    arcs: [["edm", "ott"], ["ott", "bow"], ["ott", "csm"]]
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
