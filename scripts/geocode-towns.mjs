// One-off data-prep script: geocodes every town in the autocomplete list via
// the free OSM Nominatim API (1 request/sec, per their usage policy) and
// writes the result to scripts/town-coordinates.json. Not used at runtime —
// src/lib/irish-towns.ts is generated from that JSON afterwards.

const ROI_TOWNS = [
  "Dublin", "Cork", "Limerick", "Galway", "Waterford", "Kilkenny", "Wexford",
  "Drogheda", "Dundalk", "Swords", "Bray", "Navan", "Ennis", "Tralee", "Carlow",
  "Naas", "Athlone", "Portlaoise", "Mullingar", "Letterkenny", "Sligo", "Clonmel",
  "Tullamore", "Killarney", "Arklow", "Cobh", "Castlebar", "Midleton", "Mallow",
  "Ballina", "Enniscorthy", "Wicklow", "Gorey", "Youghal", "Longford",
  "Ballinasloe", "Roscommon", "Nenagh", "Thurles", "Fermoy", "Macroom", "Bantry",
  "Dingle", "Listowel", "Tipperary", "Cashel", "New Ross", "Monaghan", "Cavan",
  "Carrick-on-Shannon", "Boyle", "Birr", "Edenderry", "Kildare", "Newbridge",
  "Leixlip", "Celbridge", "Maynooth", "Lucan", "Tallaght", "Blanchardstown",
  "Malahide", "Skerries", "Balbriggan", "Greystones", "Shannon", "Rathcoole",
  "Portmarnock", "Donabate", "Ratoath", "Dunboyne", "Trim", "Kells", "Athboy",
  "Carrickmacross", "Castleblayney", "Clones", "Ballybofey", "Buncrana",
  "Bundoran", "Donegal Town", "Ballyshannon", "Westport", "Ballinrobe",
  "Claremorris", "Ballaghaderreen", "Tuam", "Loughrea", "Oranmore", "Clifden",
  "Portumna", "Athenry", "Gort", "Kinvara", "Roscrea", "Templemore",
  "Carrick-on-Suir", "Dungarvan", "Lismore", "Tramore", "Portlaw", "Kilrush",
  "Kilkee", "Newmarket-on-Fergus", "Sixmilebridge", "Scariff", "Castleisland",
  "Kenmare", "Cahersiveen", "Clonakilty", "Skibbereen", "Bandon", "Carrigaline",
  "Kinsale", "Mitchelstown", "Charleville", "Kanturk", "Millstreet",
  "Passage West", "Ringaskiddy", "Rush", "Lusk", "Kilcock", "Sallins",
  "Monasterevin", "Athy", "Stradbally", "Mountmellick", "Portarlington",
  "Ferbane", "Banagher", "Moate", "Kinnegad", "Clara", "Castlepollard",
  "Granard", "Edgeworthstown", "Ballymahon", "Ardee", "Dunleer", "Duleek",
  "Laytown", "Slane", "Oldcastle", "Virginia", "Bailieborough", "Cootehill",
  "Ballyjamesduff", "Belturbet", "Swinford", "Charlestown", "Ballyhaunis",
  "Kiltimagh", "Crossmolina", "Foxford", "Belmullet", "Tubbercurry",
  "Ballymote", "Rathdrum", "Baltinglass", "Blessington", "Enniskerry",
  "Delgany", "Howth", "Dun Laoghaire", "Dalkey", "Clondalkin",
  "Rathfarnham", "Leopardstown", "Santry", "Clongriffin",
];

const NI_TOWNS = [
  "Belfast", "Derry", "Newry", "Lisburn", "Armagh", "Enniskillen", "Omagh",
  "Strabane", "Portadown", "Banbridge",
];

const results = {};
const failures = [];

async function geocode(name, suffix) {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
    `${name}, ${suffix}`
  )}&format=jsonv2&limit=1`;

  const res = await fetch(url, {
    headers: {
      "User-Agent": "ShareSeat-dev-script/1.0 (one-off town geocoding, contact: n/a)",
      "Accept-Language": "en",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!data[0]) return null;
  return { lat: Number(data[0].lat), lng: Number(data[0].lon) };
}

async function run() {
  const all = [
    ...ROI_TOWNS.map((name) => ({ name, suffix: "Ireland" })),
    ...NI_TOWNS.map((name) => ({ name, suffix: "Northern Ireland, United Kingdom" })),
  ];

  for (const { name, suffix } of all) {
    if (results[name]) continue; // de-dupe
    try {
      const coords = await geocode(name, suffix);
      if (coords) {
        results[name] = coords;
        console.log(`OK   ${name} -> ${coords.lat}, ${coords.lng}`);
      } else {
        failures.push(name);
        console.log(`MISS ${name}`);
      }
    } catch (err) {
      failures.push(name);
      console.log(`ERR  ${name}: ${err.message}`);
    }
    await new Promise((r) => setTimeout(r, 1100)); // respect 1 req/sec
  }

  const fs = await import("node:fs");
  fs.writeFileSync(
    new URL("./town-coordinates.json", import.meta.url),
    JSON.stringify({ results, failures }, null, 2)
  );
  console.log(`\nDone. ${Object.keys(results).length} resolved, ${failures.length} failed.`);
  if (failures.length) console.log("Failures:", failures.join(", "));
}

run();
