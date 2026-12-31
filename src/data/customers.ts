import type { Customer } from "@/types";

const DAY = 86_400_000;

/** [first name, last name, line 1, city, county, postcode, days since registering] */
const PEOPLE: [string, string, string, string, string, string, number][] = [
  ["Charlotte", "Hughes", "14 Elmsworth Terrace", "Bath", "Somerset", "BA1 2QX", 340],
  ["Oliver", "Bennett", "Flat 3, 82 Harrow Mews", "London", "Greater London", "W2 4RT", 322],
  ["Amara", "Okafor", "27 Linden Grove", "Manchester", "Greater Manchester", "M20 3PL", 305],
  ["James", "Whitfield", "5 Quarry Lane", "Harrogate", "North Yorkshire", "HG2 8NB", 290],
  ["Priya", "Sharma", "61 Victoria Crescent", "Leicester", "Leicestershire", "LE2 1TD", 276],
  ["Eleanor", "Marsh", "The Old Bakery, Church Street", "Ludlow", "Shropshire", "SY8 1AP", 261],
  ["Callum", "Fraser", "19 Dundas Row", "Edinburgh", "Midlothian", "EH3 6QG", 248],
  ["Sophie", "Turner", "44 Seaview Road", "Brighton", "East Sussex", "BN2 5HD", 230],
  ["Yusuf", "Rahman", "108 Moseley Park Road", "Birmingham", "West Midlands", "B13 8LN", 214],
  ["Isla", "Campbell", "7 Kelvin Gardens", "Glasgow", "Lanarkshire", "G12 9YR", 199],
  ["Thomas", "Reed", "33 Mill Bank", "Norwich", "Norfolk", "NR3 1TW", 186],
  ["Grace", "Llewellyn", "12 Cathedral Walk", "Cardiff", "South Glamorgan", "CF11 9LL", 172],
  ["Daniel", "Osei", "Flat 11, Copper Wharf", "Bristol", "Avon", "BS1 6UJ", 158],
  ["Harriet", "Pembroke", "Rose Cottage, Mill Lane", "Oxford", "Oxfordshire", "OX2 7DS", 143],
  ["Ben", "Carver", "90 Sharrow Vale", "Sheffield", "South Yorkshire", "S11 8ZF", 130],
  ["Mei", "Tan", "26 Station Approach", "Cambridge", "Cambridgeshire", "CB1 2JW", 116],
  ["Niamh", "Gallagher", "8 Lagan View", "Belfast", "County Antrim", "BT7 1NN", 101],
  ["Rupert", "Ashdown", "2 Weald Place", "Tunbridge Wells", "Kent", "TN1 1YX", 88],
  ["Fatima", "Malik", "51 Roundhay Avenue", "Leeds", "West Yorkshire", "LS8 4DH", 71],
  ["Lucy", "Harding", "17 Priory Close", "Exeter", "Devon", "EX4 3AT", 59],
  ["Marcus", "Bell", "73 Jesmond Dene", "Newcastle upon Tyne", "Tyne and Wear", "NE2 2EY", 44],
  ["Evelyn", "Frost", "4 Castle Rise", "Lincoln", "Lincolnshire", "LN1 3BL", 30],
  ["Theo", "Wainwright", "39 Albert Dock Road", "Liverpool", "Merseyside", "L3 4AF", 17],
  ["Zara", "Ahmed", "66 Willow Way", "Reading", "Berkshire", "RG1 5SN", 6],
];

export function createSeedCustomers(): Customer[] {
  const now = Date.now();
  return PEOPLE.map(([firstName, lastName, line1, city, county, postcode, days], i) => ({
    id: `cust-${String(i + 1).padStart(3, "0")}`,
    firstName,
    lastName,
    email: `${firstName}.${lastName}@example.com`.toLowerCase(),
    // 07700 900000 to 900999 is reserved by Ofcom for fictional use.
    phone: `07700 900${String(101 + i * 7)}`,
    address: { line1, line2: "", city, county, postcode },
    createdAt: new Date(now - days * DAY).toISOString(),
  }));
}
