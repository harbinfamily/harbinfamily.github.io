/* Everything the site shows about each person lives in this file.
   born/died: shown in full. by/dy: years for the small cards.
   place: birthplace colour key (md, sc, ga, in) or null when no record says.
   kind: "line" = direct ancestor, "spouse" = other marriage, "sib" = brother or sister. */
const FS = "https://www.familysearch.org/ark:/61903/";
const PEOPLE = {
  marion: {
    first: "Marion Lane", last: "Harbin", kind: "line", sex: "m",
    by: "1921", dy: "2018", born: "26 January 1921, East Point, Georgia", died: "29 July 2018, Columbus, Georgia",
    place: "ga", father: "curtis", mother: "annie",
    brief: "Owned Lane, Regal and Harbin Jewelers.",
    facts: [
      ["1942", "Registered for the draft at 21. He was living on Ben Hill Road, Atlanta, and working for Walter R. Thomas at 2 Edgewood Avenue. He did not serve in the military."],
      ["Later", "Owned Lane, Regal and Harbin Jewelers."]
    ],
    records: [["1942 draft card", FS + "1:1:Q2QH-VCJJ"], ["2018 obituary", FS + "1:1:61XJ-DL4N"]]
  },
  curtis: {
    first: "Curtis Clifford", last: "Harbin Sr.", kind: "line", sex: "m",
    by: "1893", dy: "1978", born: "7 June 1893, Douglas County, Georgia", died: "3 May 1978, Atlanta, Georgia",
    place: "ga", father: "charles", spouses: ["annie"],
    brief: "Bank clerk in Atlanta in 1917.",
    facts: [
      ["1917", "Registered for the First World War draft at 24. He was married, living in East Point, and working as a clerk at the Third National Bank in Atlanta. The card describes him as medium build, with grey eyes and brown hair."]
    ],
    records: [["1917 draft card", FS + "1:1:KZZ8-9WV"]]
  },
  charles: {
    first: "Charles Barry", last: "Harbin", kind: "line", sex: "m",
    by: "1866", dy: "1928", born: "15 January 1866, Gwinnett County, Georgia", died: "13 November 1928, Atlanta, Georgia",
    place: "ga", father: "john4", mother: "maryann",
    brief: "Grew up in Gwinnett County, died in Atlanta.",
    facts: [
      ["1870", "Age 5 and called Charley in the census, at home in Gwinnett County."],
      ["1880", "Age 14, listed as Charley B., still at home in Gwinnett County."]
    ],
    records: [["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"]]
  },
  john4: {
    first: "John Toliver", last: "Harbin", kind: "line", sex: "m",
    by: "1831", dy: "1909", born: "28 May 1831, Gwinnett County, Georgia", died: "11 November 1909, Gwinnett County, Georgia",
    place: "ga", father: "richard", spouses: ["maryann", "nancy"],
    brief: "Small farmer, Confederate conscript, and father of at least 14.",
    intro: "John Toliver spent most of his life as a small farmer in Gwinnett County. He married twice and had at least 14 children. Much of what we know comes from his own sworn pension application.",
    facts: [
      ["1850", "Living at 18 in his father’s household in Gwinnett County. On 17 December he married Mary Ann Johnson."],
      ["1860", "Farming in Gwinnett County. He owned no land and had $280 in personal property."],
      ["1862", "Conscripted in July at Calhoun, Georgia. He was assigned to the 38th Georgia but kept at Calhoun as a post guard for about two years."],
      ["1864", "Sent to Maxwell’s Battery, Georgia Light Artillery, on the coast below Savannah."],
      ["1865", "At home on sick furlough when the Confederacy surrendered. He was paroled in Atlanta."],
      ["1874", "Asked the county court to protect his household goods from creditors. The list came to $690.45: a bay mare and colt, a yoke of oxen, three cows with calves, about 14 hogs, 10 sheep, seven plows, a loom, two spinning wheels, three feather beds, a clock and a looking glass."],
      ["1882", "Married Nancy E. Gresham on 31 December, after Mary Ann’s death."],
      ["1897", "Living near Chapel Hill in Douglas County with Nancy and six young children. He was granted a Confederate pension of $60 a year."],
      ["1900", "Moved back to Gwinnett County, where he drew the pension through 1909."]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3K9"], ["1850 marriage", FS + "1:1:FWQ9-S6N"], ["1860 census", FS + "1:1:MZMV-XNM"], ["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"], ["1882 marriage", FS + "1:1:FWQ9-ZYZ"], ["Pension, Douglas County", FS + "1:1:73FQ-RS6Z"], ["Pension, Gwinnett County", FS + "1:1:73FQ-RSW2"], ["1900 census", FS + "1:1:M3NJ-Z45"]]
  },
  maryann: {
    first: "Mary Ann", last: "Johnson", kind: "line", sex: "f",
    by: "about 1833", dy: "1880–82", born: "About 1833", died: "Between 1880 and 1882",
    place: null, father: "joel", spouses: ["john4"],
    brief: "First wife of John Toliver Harbin.",
    facts: [
      ["1850", "Married John Toliver Harbin in Gwinnett County on 17 December."],
      ["1870", "Keeping house in Gwinnett County at 37, with seven children at home."],
      ["1880", "Age 47 in the census. She had died by the end of 1882, when John remarried."]
    ],
    records: [["1850 marriage", FS + "1:1:FWQ9-S6N"], ["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"]]
  },
  nancy: {
    first: "Nancy E.", last: "Gresham", kind: "spouse", sex: "f",
    by: "about 1852", dy: "", born: "About 1852", died: "After February 1910",
    place: null, spouses: ["john4"],
    brief: "Second wife of John Toliver Harbin.",
    facts: [
      ["1882", "Married John Toliver Harbin in Gwinnett County on 31 December."],
      ["1900", "Age 48, living at Chapel Hill in Douglas County with John and their children."],
      ["1910", "Applied for a widow’s pension in February."]
    ],
    records: [["1882 marriage", FS + "1:1:FWQ9-ZYZ"], ["1900 census", FS + "1:1:M3NJ-Z45"]]
  },
  joel: {
    first: "Joel", last: "Johnson", kind: "line", sex: "m",
    by: "", dy: "by 1881", born: "Not known", died: "By 1881",
    place: null,
    brief: "Father of Mary Ann Johnson.",
    facts: [["1873–79", "His son-in-law John Toliver Harbin hauled and did farm work for him. The estate paid John $29.85 for it in 1881."]],
    records: []
  },
  richard: {
    first: "Richard George", last: "Harbin", kind: "line", sex: "m",
    by: "about 1807", dy: "1865", born: "About 1807, South Carolina", died: "November 1865, Powder Springs, Georgia",
    place: "sc", father: "john6",
    brief: "Born in South Carolina, raised six sons in Georgia.",
    facts: [
      ["1850", "Living in Gwinnett County with his sons and daughters."],
      ["1865", "Died at Powder Springs, Cobb County, in November."]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3K9"]]
  },
  john6: {
    first: "John S.", last: "Harbin", kind: "line", sex: "m",
    by: "1782", dy: "1869", born: "1782, Camden, South Carolina", died: "1869, Gwinnett County, Georgia",
    place: "sc", father: "nathaniel",
    brief: "Born in South Carolina, died in Gwinnett County, Georgia.", facts: [], records: []
  },
  nathaniel: {
    first: "Nathaniel", last: "Harbin", kind: "line", sex: "m",
    by: "1740", dy: "1837", born: "1740, Prince George’s County, Maryland", died: "1837, Habersham County, Georgia",
    place: "md", father: "john8",
    brief: "Born in Maryland, died in Georgia.",
    intro: "In Nathaniel’s lifetime the family moved from Maryland to the Pendleton District of South Carolina in the 1790s, and on to north Georgia in the 1820s and 1830s.",
    facts: [], records: []
  },
  john8: {
    first: "John", last: "Harbin Sr.", kind: "line", sex: "m",
    by: "1711", dy: "1795", born: "1711, Prince George’s County, Maryland", died: "1795, Charles County, Maryland",
    place: "md", father: "william",
    brief: "Lived and died in colonial and early American Maryland.", facts: [], records: []
  },
  william: {
    first: "William", last: "Harbin", kind: "line", sex: "m",
    by: "", dy: "1733", born: "Not known", died: "1733, Prince George’s County, Maryland",
    place: null, spouses: ["mary9"],
    brief: "The earliest Harbin we can document, in Maryland by 1709.",
    intro: "William is the earliest Harbin the records can prove on this line.",
    facts: [
      ["1709", "Witnessed a will in Prince George’s County, Maryland. This is his first appearance in any record we have."],
      ["1711–27", "His children were baptized in Prince George’s Parish."],
      ["1717", "Bought 300 acres called “Gleaning” for £45 on 9 December. His will places it on Goose Creek, later called Tiber Creek, in what became Washington, D.C."],
      ["1733", "His will named six sons and three daughters, with his second wife, Mary, as executrix."]
    ],
    records: [["Purchase of Gleaning, abstract", "https://www.colonial-settlers-md-va.us/getperson.php?personID=I8248&tree=Tree1&sitever=standard"], ["Will, abstract", "https://www.colonial-settlers-md-va.us/getperson.php?personID=I15235&tree=tree1&sitever=mobile"]]
  },
  mary9: {
    first: "Mary", last: "", kind: "spouse", sex: "f", by: "", dy: "", born: "Not known", died: "Not known",
    place: null, spouses: ["william"],
    brief: "Second wife of William Harbin.",
    facts: [["1733", "Named as executrix in William’s will."]], records: []
  },

  wben: { first: "William Benjamin", last: "Harbin", kind: "sib", sex: "m", by: "1837", dy: "", born: "1837", died: "Not known", place: null, father: "richard", brief: "Brother of John Toliver.", facts: [["1860–61", "Borrowed money jointly with his brother John Toliver and their brother-in-law John C. Crowe."]], records: [] },
  wiley: { first: "Wiley Bridges", last: "Harbin", kind: "sib", sex: "m", by: "1838", dy: "", born: "1838", died: "Not known", place: null, father: "richard", brief: "Brother of John Toliver.", facts: [["1870", "Living in Floyd County, Georgia."]], records: [] },
  jrich: { first: "James Richard", last: "Harbin", kind: "sib", sex: "m", by: "1842", dy: "", born: "1842", died: "Not known", place: null, father: "richard", brief: "Brother of John Toliver.", facts: [], records: [] },
  thomasf: { first: "Thomas F.", last: "Harbin", kind: "sib", sex: "m", by: "1845", dy: "", born: "1845", died: "Not known", place: null, father: "richard", brief: "Brother of John Toliver.", facts: [], records: [] },
  berry: { first: "Berry Taylor", last: "Harbin", kind: "sib", sex: "m", by: "1847", dy: "", born: "1847", died: "Not known", place: null, father: "richard", brief: "Brother of John Toliver.", facts: [], records: [] },

  cwilliam: { first: "William", last: "Harbin", kind: "sib", sex: "m", by: "about 1853", dy: "", born: "About 1853", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Brother of Charles Barry.", facts: [["1870", "Working as a farm laborer at 17."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"]] },
  amanda: { first: "Amanda", last: "Harbin", kind: "sib", sex: "f", by: "about 1856", dy: "", born: "About 1856", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Sister of Charles Barry.", facts: [["1870", "Age 14, at home in Gwinnett County."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"]] },
  ann: { first: "Ann", last: "Harbin", kind: "sib", sex: "f", by: "about 1858", dy: "", born: "About 1858", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Sister of Charles Barry.", facts: [["1870", "Age 12, at home in Gwinnett County."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"]] },
  george: { first: "George", last: "Harbin", kind: "sib", sex: "m", by: "about 1860", dy: "", born: "About 1860", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Brother of Charles Barry.", facts: [["1870", "Age 10, at home in Gwinnett County."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"]] },
  alexander: { first: "Alexander", last: "Harbin", kind: "sib", sex: "m", by: "about 1863", dy: "", born: "About 1863", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Brother of Charles Barry.", facts: [["1870", "Age 7, at home in Gwinnett County."], ["1880", "Age 16, still at home."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"]] },
  minerva: { first: "Minerva", last: "Harbin", kind: "sib", sex: "f", by: "about 1869", dy: "", born: "About 1869", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Sister of Charles Barry.", facts: [["1870", "Age 1, at home in Gwinnett County."], ["1880", "Age 10, still at home."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"]] },
  johnr: { first: "John R.", last: "Harbin", kind: "sib", sex: "m", by: "about 1874", dy: "", born: "About 1874", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Brother of Charles Barry.", facts: [["1880", "Age 6, at home in Gwinnett County."]], records: [["1880 census", FS + "1:1:M8G3-9P1"]] },

  annie: {
    first: "Annie Mae", last: "Gossett", kind: "line", sex: "f",
    by: "1894", dy: "1975", born: "8 October 1894, Georgia", died: "16 December 1975, Atlanta, Georgia",
    place: "ga", father: "jamesf", mother: "mollie", spouses: ["curtis"],
    brief: "Joins the Gossett and Harbin families.",
    intro: "Annie Mae was the eldest child of James Franklin and Mollie Gossett. Her marriage to Curtis Harbin joined the two families.",
    facts: [], records: []
  },
  jamesf: {
    first: "James Franklin", last: "Gossett", kind: "line", sex: "m",
    by: "1864", dy: "1939", born: "13 September 1864, Georgia", died: "6 January 1939, Atlanta, Georgia",
    place: "ga", father: "jamesh", mother: "sarah", spouses: ["mollie"],
    brief: "Salesman and repairman in Atlanta.",
    intro: "James’s own death certificate gives his parents as “don’t know.” Census and Social Security records supplied their names in December 2026.",
    facts: [
      ["1870", "Living in Jeffersonville, Indiana, with his parents and two sisters."],
      ["1880", "Back in Atlanta and at school, age 15."],
      ["1893", "Married Mary Jane “Mollie” Wilson in Fulton County."],
      ["1910", "Living in Kirkwood, DeKalb County. By 1920 the family was in Atlanta."],
      ["1939", "Died at 74. He had worked as a salesman and repairman and lived at 243 Wellington Street, Atlanta. He was buried at East View Cemetery."]
    ],
    records: [["1870 census", FS + "1:1:MXX7-5GL"], ["1880 census", FS + "1:1:M8L1-824"], ["1893 marriage", FS + "1:1:KXVD-LZ4"], ["1939 death certificate", FS + "3:1:939F-9M3Z-KW"]]
  },
  mollie: {
    first: "Mary Jane “Mollie”", last: "Wilson", kind: "line", sex: "f",
    by: "1874", dy: "1938", born: "1874, Elberton, Georgia", died: "1938",
    place: "ga", spouses: ["jamesf"],
    brief: "Mother of eight children.",
    facts: [["1893", "Married James Franklin Gossett in Fulton County."]],
    records: [["1893 marriage", FS + "1:1:KXVD-LZ4"]]
  },
  jamesh: {
    first: "James H.", last: "Gossett", kind: "line", sex: "m",
    by: "about 1843", dy: "1880–1900", born: "About 1843, South Carolina", died: "Between 1880 and 1900",
    place: "sc", spouses: ["sarah"],
    brief: "A butcher in Atlanta, born in South Carolina.",
    facts: [
      ["1863", "Married Sarah Tidwell in Fulton County, Georgia, on 31 December."],
      ["1870", "Living in Jeffersonville, Indiana, across the Ohio River from Louisville. The family had moved north around 1868 or 1869."],
      ["1880", "Back in Atlanta, working as a butcher, with six children at home. The census says both his parents were born in South Carolina."],
      ["1900", "Sarah is listed as a widow, so he had died by then."]
    ],
    records: [["1863 marriage", FS + "1:1:FWD9-R4X"], ["1870 census", FS + "1:1:MXX7-5GL"], ["1880 census", FS + "1:1:M8L1-824"]]
  },
  sarah: {
    first: "Sarah “Sallie”", last: "Tidwell", kind: "line", sex: "f",
    by: "about 1843", dy: "", born: "About 1843, Georgia", died: "After 1900",
    place: "ga", spouses: ["jamesh"],
    brief: "Mother of 12 children, seven of them living in 1900.",
    facts: [
      ["1863", "Married James H. Gossett in Fulton County on 31 December."],
      ["1896", "Listed as Sallie Gossett in the Atlanta city census."],
      ["1900", "A widow in Atlanta’s Ward 1, living with Laura, Melvin and Ollie. She had borne 12 children, and seven were living."]
    ],
    records: [["1863 marriage", FS + "1:1:FWD9-R4X"], ["1896 Atlanta census", FS + "1:1:QL3Q-6YGC"], ["1900 census", FS + "1:1:M3N5-K7J"], ["Edward’s Social Security application", FS + "1:1:6KSY-WYN6"]]
  },

  laura: { first: "Laura", last: "Gossett Waits", kind: "sib", sex: "f", by: "about 1866", dy: "1951", born: "About 1866", died: "1951", place: null, father: "jamesh", mother: "sarah", brief: "Sister of James Franklin.", facts: [["1900", "Living in Atlanta with her widowed mother. She later became Mrs. Waits."]], records: [["Grave", FS + "1:1:73P8-LLN2"]] },
  lillie: { first: "Lillie", last: "Gossett", kind: "sib", sex: "f", by: "about 1869", dy: "", born: "About 1869, Indiana", died: "Not known", place: "in", father: "jamesh", mother: "sarah", brief: "Born while the family lived in Indiana.", facts: [["1870", "Nine months old in Jeffersonville, Indiana."], ["1880", "Living in Atlanta with her parents."]], records: [["1870 census", FS + "1:1:MXX7-5GL"], ["1880 census", FS + "1:1:M8L1-824"]] },
  fanny: { first: "Fanny", last: "Gossett", kind: "sib", sex: "f", by: "about 1875", dy: "", born: "About 1875", died: "Not known", place: null, father: "jamesh", mother: "sarah", brief: "Sister of James Franklin.", facts: [["1880", "Age 5, living in Atlanta."]], records: [["1880 census", FS + "1:1:M8L1-824"]] },
  edward: { first: "Edward D.", last: "Gossett", kind: "sib", sex: "m", by: "about 1877", dy: "", born: "About 1877 to 1880, Atlanta, Georgia", died: "Not known", place: "ga", father: "jamesh", mother: "sarah", brief: "His Social Security form named the family’s parents.", facts: [["1880", "Called Eddie, age 3, in the Atlanta census."], ["1939", "His Social Security application gave his birth as 1 September 1880 and named his parents as James Gossett and Sarah Tidwell."]], records: [["1880 census", FS + "1:1:M8L1-824"], ["Social Security application", FS + "1:1:6KSY-WYN6"]] },
  melvin: { first: "Melvin James", last: "Gossett Sr.", kind: "sib", sex: "m", by: "1878", dy: "1946", born: "1878", died: "1946", place: null, father: "jamesh", mother: "sarah", brief: "Brother of James Franklin.", facts: [["1880", "Age 1, living in Atlanta."], ["1900", "Living in Atlanta with his widowed mother."]], records: [["1880 census", FS + "1:1:M8L1-824"], ["Grave", FS + "1:1:6NLZ-S2LC"]] },
  ollie: { first: "Ollie", last: "Gossett", kind: "sib", sex: null, by: "1884", dy: "", born: "1884", died: "Not known", place: null, father: "jamesh", mother: "sarah", brief: "Youngest known child of James H. and Sarah.", facts: [["1900", "Living in Atlanta with Sarah, who was by then a widow."]], records: [["1900 census", FS + "1:1:M3N5-K7J"]] },

  mildred: { first: "Mildred Irene", last: "Gossett", kind: "sib", sex: "f", by: "1897", dy: "", born: "1897", died: "Not known", place: null, father: "jamesf", mother: "mollie", brief: "Sister of Annie Mae.", facts: [], records: [] },
  jamesb: { first: "James B.", last: "Gossett", kind: "sib", sex: "m", by: "about 1899", dy: "", born: "About 1899", died: "Not known", place: null, father: "jamesf", mother: "mollie", brief: "Brother of Annie Mae.", facts: [["1939", "Gave the information for his father’s death certificate."]], records: [["Father’s death certificate", FS + "3:1:939F-9M3Z-KW"]] },
  margaretta: { first: "Margaretta Estelle", tree: "Margaretta", last: "Gossett Chastain", kind: "sib", sex: "f", by: "1902", dy: "1924", born: "1902", died: "1924", place: null, father: "jamesf", mother: "mollie", brief: "Sister of Annie Mae. Married a Chastain.", facts: [], records: [] },
  lilly: { first: "Lilly Mae", last: "Gossett", kind: "sib", sex: "f", by: "1904", dy: "", born: "1904", died: "Not known", place: null, father: "jamesf", mother: "mollie", brief: "Sister of Annie Mae.", facts: [], records: [] },
  otis: { first: "Otis Wilson", last: "Gossett", kind: "sib", sex: "m", by: "1905", dy: "", born: "1905", died: "Not known", place: null, father: "jamesf", mother: "mollie", brief: "Brother of Annie Mae.", facts: [], records: [] },
  myrtis: { first: "Myrtis", last: "Gossett", kind: "sib", sex: null, by: "1908", dy: "infant", born: "1908", died: "As an infant", place: null, father: "jamesf", mother: "mollie", brief: "Died as an infant.", facts: [], records: [] },
  maryagnes: { first: "Mary Agnes", last: "Gossett", kind: "sib", sex: "f", by: "1910", dy: "", born: "1910", died: "Not known", place: null, father: "jamesf", mother: "mollie", brief: "Youngest sister of Annie Mae.", facts: [], records: [] }
};
