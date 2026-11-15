/**
 * A curated (not exhaustive) list of Irish cities and towns, covering all
 * counties of the Republic plus a handful of major Northern Ireland cities
 * relevant to cross-border commutes. Used for the "From"/"To" autocomplete —
 * routes are still stored as free text, so this list is a UX helper, not a
 * hard constraint.
 */
export const IRISH_TOWNS: string[] = [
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
  "Delgany", "Celbridge", "Howth", "Dun Laoghaire", "Dalkey", "Clondalkin",
  "Rathfarnham", "Leopardstown", "Santry", "Clongriffin",
  // Northern Ireland (cross-border commuting)
  "Belfast", "Derry", "Newry", "Lisburn", "Armagh", "Enniskillen", "Omagh",
  "Strabane", "Portadown", "Banbridge",
].sort((a, b) => a.localeCompare(b));
