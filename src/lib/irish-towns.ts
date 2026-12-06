/**
 * A curated (not exhaustive) list of Irish cities and towns, covering all
 * counties of the Republic plus a handful of major Northern Ireland cities
 * relevant to cross-border commutes. Coordinates were geocoded once via the
 * OSM Nominatim API (scripts/geocode-towns.mjs) — not fetched live, since the
 * list is fixed and small. Used for the "From"/"To" autocomplete and the trip
 * map; routes are still stored as free text, so this list is a UX helper, not
 * a hard constraint.
 */
export type Town = { name: string; lat: number; lng: number };

export const IRISH_TOWNS: Town[] = [
  { name: "Ardee", lat: 53.8553092, lng: -6.5389138 },
  { name: "Arklow", lat: 52.798221, lng: -6.1540035 },
  { name: "Armagh", lat: 54.3161086, lng: -6.7189182 },
  { name: "Athboy", lat: 53.6164918, lng: -6.9032341 },
  { name: "Athenry", lat: 53.3014222, lng: -8.7488683 },
  { name: "Athlone", lat: 53.4228434, lng: -7.9425897 },
  { name: "Athy", lat: 52.9923938, lng: -6.9835926 },
  { name: "Bailieborough", lat: 53.9168576, lng: -6.9707125 },
  { name: "Balbriggan", lat: 53.6118769, lng: -6.1823282 },
  { name: "Ballaghaderreen", lat: 53.9013669, lng: -8.5788648 },
  { name: "Ballina", lat: 54.1143359, lng: -9.1532099 },
  { name: "Ballinasloe", lat: 53.3302722, lng: -8.221376 },
  { name: "Ballinrobe", lat: 53.6240883, lng: -9.2220833 },
  { name: "Ballybofey", lat: 54.7990639, lng: -7.7819496 },
  { name: "Ballyhaunis", lat: 53.7616691, lng: -8.7585405 },
  { name: "Ballyjamesduff", lat: 53.8639055, lng: -7.2061572 },
  { name: "Ballymahon", lat: 53.5617282, lng: -7.7617266 },
  { name: "Ballymote", lat: 54.0885294, lng: -8.5155338 },
  { name: "Ballyshannon", lat: 54.501979, lng: -8.1897659 },
  { name: "Baltinglass", lat: 52.9401946, lng: -6.7083978 },
  { name: "Banagher", lat: 53.1898776, lng: -7.9868525 },
  { name: "Banbridge", lat: 54.3514168, lng: -6.2714623 },
  { name: "Bandon", lat: 51.7461712, lng: -8.7369303 },
  { name: "Bantry", lat: 51.6797696, lng: -9.4523603 },
  { name: "Belfast", lat: 54.596391, lng: -5.9301829 },
  { name: "Belmullet", lat: 54.22411, lng: -9.9872173 },
  { name: "Belturbet", lat: 54.1007391, lng: -7.4440418 },
  { name: "Birr", lat: 53.1057254, lng: -7.7571956 },
  { name: "Blanchardstown", lat: 53.3844588, lng: -6.3829415 },
  { name: "Blessington", lat: 53.1726046, lng: -6.5330892 },
  { name: "Boyle", lat: 53.9906785, lng: -8.2664931 },
  { name: "Bray", lat: 53.2014604, lng: -6.1105049 },
  { name: "Buncrana", lat: 55.1353624, lng: -7.453109 },
  { name: "Bundoran", lat: 54.4788836, lng: -8.278252 },
  { name: "Cahersiveen", lat: 51.9471727, lng: -10.2238403 },
  { name: "Carlow", lat: 52.8408344, lng: -6.9261131 },
  { name: "Carrick-on-Shannon", lat: 53.9441461, lng: -8.0952772 },
  { name: "Carrick-on-Suir", lat: 52.349167, lng: -7.413056 },
  { name: "Carrickmacross", lat: 53.9770462, lng: -6.7193763 },
  { name: "Carrigaline", lat: 51.8149556, lng: -8.3922675 },
  { name: "Cashel", lat: 52.5167478, lng: -7.8879311 },
  { name: "Castlebar", lat: 53.8568418, lng: -9.297967 },
  { name: "Castleblayney", lat: 54.1202148, lng: -6.7404433 },
  { name: "Castleisland", lat: 52.2311711, lng: -9.4636716 },
  { name: "Castlepollard", lat: 53.6796939, lng: -7.2981856 },
  { name: "Cavan", lat: 54.034975, lng: -7.2937023 },
  { name: "Celbridge", lat: 53.3383004, lng: -6.5396223 },
  { name: "Charlestown", lat: 53.964167, lng: -8.794167 },
  { name: "Charleville", lat: 52.3546432, lng: -8.6828833 },
  { name: "Clara", lat: 53.3398163, lng: -7.616368 },
  { name: "Claremorris", lat: 53.7197301, lng: -8.9987858 },
  { name: "Clifden", lat: 53.4884916, lng: -10.0210673 },
  { name: "Clonakilty", lat: 51.6232159, lng: -8.8914072 },
  { name: "Clondalkin", lat: 53.3219624, lng: -6.3942689 },
  { name: "Clones", lat: 54.1792105, lng: -7.2320729 },
  { name: "Clongriffin", lat: 53.4026996, lng: -6.1489491 },
  { name: "Clonmel", lat: 52.3611052, lng: -7.6991779 },
  { name: "Cobh", lat: 51.8502284, lng: -8.2950649 },
  { name: "Cootehill", lat: 54.0725259, lng: -7.0822524 },
  { name: "Cork", lat: 51.8985136, lng: -8.4726423 },
  { name: "Crossmolina", lat: 54.1, lng: -9.316667 },
  { name: "Dalkey", lat: 53.2754681, lng: -6.1024788 },
  { name: "Delgany", lat: 53.13296, lng: -6.0917983 },
  { name: "Derry", lat: 54.9978678, lng: -7.3213056 },
  { name: "Dingle", lat: 52.1415342, lng: -10.2895173 },
  { name: "Donabate", lat: 53.4857483, lng: -6.1512942 },
  { name: "Donegal Town", lat: 54.6537924, lng: -8.1102616 },
  { name: "Drogheda", lat: 53.7149877, lng: -6.3524183 },
  { name: "Dublin", lat: 53.3493795, lng: -6.2605593 },
  { name: "Duleek", lat: 53.656337, lng: -6.4147493 },
  { name: "Dun Laoghaire", lat: 53.2922794, lng: -6.1360079 },
  { name: "Dunboyne", lat: 53.4194359, lng: -6.4760189 },
  { name: "Dundalk", lat: 54.0046033, lng: -6.4008879 },
  { name: "Dungarvan", lat: 52.0897488, lng: -7.6210306 },
  { name: "Dunleer", lat: 53.8316175, lng: -6.3950752 },
  { name: "Edenderry", lat: 53.3433656, lng: -7.0488576 },
  { name: "Edgeworthstown", lat: 53.6887624, lng: -7.6031144 },
  { name: "Ennis", lat: 52.8435152, lng: -8.983747 },
  { name: "Enniscorthy", lat: 52.5046084, lng: -6.5662858 },
  { name: "Enniskerry", lat: 53.1927323, lng: -6.1703572 },
  { name: "Enniskillen", lat: 54.3448171, lng: -7.638907 },
  { name: "Ferbane", lat: 53.2715862, lng: -7.8277732 },
  { name: "Fermoy", lat: 52.1381665, lng: -8.275223 },
  { name: "Foxford", lat: 53.9828717, lng: -9.1364984 },
  { name: "Galway", lat: 53.2744122, lng: -9.0490601 },
  { name: "Gorey", lat: 52.6712171, lng: -6.2920098 },
  { name: "Gort", lat: 53.0671685, lng: -8.8141817 },
  { name: "Granard", lat: 53.779362, lng: -7.4910079 },
  { name: "Greystones", lat: 53.1448901, lng: -6.0632184 },
  { name: "Howth", lat: 53.3858337, lng: -6.0651186 },
  { name: "Kanturk", lat: 52.1876848, lng: -8.9205697 },
  { name: "Kells", lat: 53.7271798, lng: -6.8767883 },
  { name: "Kenmare", lat: 51.8791008, lng: -9.583952 },
  { name: "Kilcock", lat: 53.399043, lng: -6.6688581 },
  { name: "Kildare", lat: 53.1568465, lng: -6.9117199 },
  { name: "Kilkee", lat: 52.679167, lng: -9.644167 },
  { name: "Kilkenny", lat: 52.6506255, lng: -7.2514438 },
  { name: "Killarney", lat: 52.0595746, lng: -9.505322 },
  { name: "Kilrush", lat: 52.7216632, lng: -7.8554547 },
  { name: "Kiltimagh", lat: 53.85, lng: -9 },
  { name: "Kinnegad", lat: 53.4548146, lng: -7.1011946 },
  { name: "Kinsale", lat: 51.705737, lng: -8.5229823 },
  { name: "Kinvara", lat: 53.1389892, lng: -8.9394261 },
  { name: "Laytown", lat: 53.6795281, lng: -6.242754 },
  { name: "Leixlip", lat: 53.3644766, lng: -6.4897438 },
  { name: "Leopardstown", lat: 53.2747217, lng: -6.1927577 },
  { name: "Letterkenny", lat: 54.9517941, lng: -7.7354368 },
  { name: "Limerick", lat: 52.661252, lng: -8.6301239 },
  { name: "Lisburn", lat: 54.5112856, lng: -6.046717 },
  { name: "Lismore", lat: 52.1368018, lng: -7.9330526 },
  { name: "Listowel", lat: 52.4472298, lng: -9.4846811 },
  { name: "Longford", lat: 53.7278, lng: -7.7963816 },
  { name: "Loughrea", lat: 53.1981624, lng: -8.5690594 },
  { name: "Lucan", lat: 53.3567157, lng: -6.4501534 },
  { name: "Lusk", lat: 53.5255827, lng: -6.1658125 },
  { name: "Macroom", lat: 51.9049705, lng: -8.9599195 },
  { name: "Malahide", lat: 53.4508401, lng: -6.15367 },
  { name: "Mallow", lat: 52.138912, lng: -8.6551101 },
  { name: "Maynooth", lat: 53.3830239, lng: -6.5922806 },
  { name: "Midleton", lat: 51.9211955, lng: -8.1756984 },
  { name: "Millstreet", lat: 52.060231, lng: -9.0640113 },
  { name: "Mitchelstown", lat: 52.2595146, lng: -8.2378442 },
  { name: "Moate", lat: 53.3962015, lng: -7.7240549 },
  { name: "Monaghan", lat: 54.2485576, lng: -6.9688855 },
  { name: "Monasterevin", lat: 53.1382507, lng: -7.0629159 },
  { name: "Mountmellick", lat: 53.1175082, lng: -7.3251863 },
  { name: "Mullingar", lat: 53.525822, lng: -7.341304 },
  { name: "Naas", lat: 53.2214677, lng: -6.6574093 },
  { name: "Navan", lat: 53.6530941, lng: -6.6840434 },
  { name: "Nenagh", lat: 52.861944, lng: -8.196667 },
  { name: "New Ross", lat: 52.3955671, lng: -6.9446066 },
  { name: "Newbridge", lat: 53.1801492, lng: -6.7981931 },
  { name: "Newmarket-on-Fergus", lat: 52.7605895, lng: -8.8961465 },
  { name: "Newry", lat: 54.1775283, lng: -6.337506 },
  { name: "Oldcastle", lat: 53.7692495, lng: -7.1625368 },
  { name: "Omagh", lat: 54.5992486, lng: -7.3029907 },
  { name: "Oranmore", lat: 53.2754881, lng: -8.9472704 },
  { name: "Passage West", lat: 51.8711088, lng: -8.3354199 },
  { name: "Portadown", lat: 54.4248201, lng: -6.4457422 },
  { name: "Portarlington", lat: 53.162222, lng: -7.191111 },
  { name: "Portlaoise", lat: 53.0340093, lng: -7.3000591 },
  { name: "Portlaw", lat: 52.3035857, lng: -7.3432455 },
  { name: "Portmarnock", lat: 53.4176576, lng: -6.1513171 },
  { name: "Portumna", lat: 53.0923333, lng: -8.2192922 },
  { name: "Rathcoole", lat: 52.7071832, lng: -7.1604975 },
  { name: "Rathdrum", lat: 52.930477, lng: -6.2261035 },
  { name: "Rathfarnham", lat: 53.2988099, lng: -6.2855388 },
  { name: "Ratoath", lat: 53.5072716, lng: -6.4640687 },
  { name: "Ringaskiddy", lat: 51.8302347, lng: -8.3207701 },
  { name: "Roscommon", lat: 53.6312446, lng: -8.19068 },
  { name: "Roscrea", lat: 52.9551598, lng: -7.7990264 },
  { name: "Rush", lat: 53.5220444, lng: -6.0908956 },
  { name: "Sallins", lat: 53.249033, lng: -6.665686 },
  { name: "Santry", lat: 53.3971578, lng: -6.2454723 },
  { name: "Scariff", lat: 53.3920453, lng: -6.3745255 },
  { name: "Shannon", lat: 53.0560242, lng: -8.2678918 },
  { name: "Sixmilebridge", lat: 52.7380977, lng: -8.7857729 },
  { name: "Skerries", lat: 53.5739887, lng: -6.1191749 },
  { name: "Skibbereen", lat: 51.5478232, lng: -9.2662109 },
  { name: "Slane", lat: 53.7085594, lng: -6.5431923 },
  { name: "Sligo", lat: 54.2720696, lng: -8.4751357 },
  { name: "Strabane", lat: 54.826115, lng: -7.4627993 },
  { name: "Stradbally", lat: 52.1307807, lng: -7.4616828 },
  { name: "Swinford", lat: 53.9435164, lng: -8.9498117 },
  { name: "Swords", lat: 53.4594799, lng: -6.219175 },
  { name: "Tallaght", lat: 53.2878082, lng: -6.362355 },
  { name: "Templemore", lat: 52.794722, lng: -7.833889 },
  { name: "Thurles", lat: 52.6766937, lng: -7.8219058 },
  { name: "Tipperary", lat: 52.4734839, lng: -8.1614446 },
  { name: "Tralee", lat: 52.2692116, lng: -9.7057047 },
  { name: "Tramore", lat: 52.1835974, lng: -7.1496199 },
  { name: "Trim", lat: 53.5542857, lng: -6.7897751 },
  { name: "Tuam", lat: 53.5147915, lng: -8.8512875 },
  { name: "Tubbercurry", lat: 54.0539302, lng: -8.730565 },
  { name: "Tullamore", lat: 53.2743768, lng: -7.4927486 },
  { name: "Virginia", lat: 53.8350708, lng: -7.0831588 },
  { name: "Waterford", lat: 52.2609997, lng: -7.1119081 },
  { name: "Westport", lat: 53.8000645, lng: -9.520218 },
  { name: "Wexford", lat: 52.3367671, lng: -6.4601397 },
  { name: "Wicklow", lat: 52.9802376, lng: -6.0414184 },
  { name: "Youghal", lat: 51.9494736, lng: -7.8431892 },
];

const TOWN_BY_NAME = new Map(IRISH_TOWNS.map((t) => [t.name.toLowerCase(), t]));

export function findTownByName(name: string): Town | undefined {
  return TOWN_BY_NAME.get(name.trim().toLowerCase());
}

type TripLike = {
  origin: string;
  originLat: number | null;
  originLng: number | null;
  destination: string;
  destinationLat: number | null;
  destinationLng: number | null;
};

/**
 * Prefers coordinates stored on the trip (resolved once at creation, covers
 * any place including ones outside the curated list); falls back to the
 * curated list by name for trips saved before that column existed.
 */
export function tripRoutePoints(trip: TripLike): { origin: Town; destination: Town } | null {
  const origin: Town | undefined =
    trip.originLat != null && trip.originLng != null
      ? { name: trip.origin, lat: trip.originLat, lng: trip.originLng }
      : findTownByName(trip.origin);
  const destination: Town | undefined =
    trip.destinationLat != null && trip.destinationLng != null
      ? { name: trip.destination, lat: trip.destinationLat, lng: trip.destinationLng }
      : findTownByName(trip.destination);

  if (!origin || !destination) return null;
  return { origin, destination };
}
