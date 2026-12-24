/* Everything the site shows about each person lives in this file.
   born/died: shown in full. by/dy: years for the small cards.
   place: birthplace colour key (md, nc, sc, ga, pa, in, it, ie) or null when no record says.
   living: true = name and birth year only, no dates or places.
   facts: [year, text, map spot, year to sort by when the first has none]. The spot is a name from SPOTS_AT in events.js; older entries list theirs in WHERE there.
   kind: "line" = direct ancestor, "spouse" = other marriage, "sib" = brother or sister. */
const FS = "https://www.familysearch.org/ark:/61903/";
const PEOPLE = {
  marion: { first: "Marion Lane", last: "Harbin", kind: "line", sex: "m", by: "1921", dy: "2018", born: "26 January 1921, East Point, Georgia", died: "29 July 2018, Columbus, Georgia", place: "ga", father: "curtis", mother: "annie", spouses: ["mildredm"], brief: "Owned Lane, Regal and Harbin Jewelers.",
    facts: [
      ["1942","Registered for the draft at 21, giving his mother as his contact. He was living on Ben Hill Road, Atlanta, and working for Walter R. Thomas at 2 Edgewood Avenue. He did not serve in the military.","atlantaga"],
      ["After 1942","Owned Lane, Regal and Harbin Jewelers."]
    ],
    records: [["1942 draft card", FS + "1:1:Q2QH-VCJJ"], ["2018 obituary", FS + "1:1:61XJ-DL4N"]] },
  curtis: { first: "Curtis Clifford", last: "Harbin Sr.", kind: "line", sex: "m", by: "1893", dy: "1978", born: "7 June 1893, Douglas County, Georgia", died: "3 May 1978, Atlanta, Georgia", place: "ga", father: "charles", mother: "marylou", spouses: ["annie"], brief: "Bank clerk in Atlanta in 1917.",
    facts: [
      ["1916","Married Annie Mae Gossett in Fulton County on 18 September.","fultonga"],
      ["1917","Registered for the First World War draft at 24. He was married, living in East Point, and working as a clerk at the Third National Bank in Atlanta. He asked for an exemption to support his wife, and no record shows that he served. The card describes him as medium build, with grey eyes and brown hair.","eastpointga"]
    ],
    records: [["1917 draft card", FS + "1:1:KZZ8-9WV"]] },
  charles: {
    first: "Charles Barry", last: "Harbin", kind: "line", sex: "m",
    by: "1866", dy: "1928", born: "15 January 1866, Gwinnett County, Georgia", died: "13 November 1928, Atlanta, Georgia",
    place: "ga", father: "john4", mother: "maryann", spouses: ["marylou"],
    brief: "Grew up in Gwinnett County, died in Atlanta.",
    facts: [
      ["1870", "Age 5 and called Charley in the census, at home in Gwinnett County."],
      ["1880", "Age 14, listed as Charley B., still at home in Gwinnett County."],
      ["1891", "Married Mary Lou Thomas in Douglas County on 23 August."]
    ],
    records: [["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"]]
  },
  john4: { first: "John Toliver", last: "Harbin", kind: "line", sex: "m", by: "1831", dy: "1909", born: "28 May 1831, Gwinnett County, Georgia", died: "11 November 1909, Gwinnett County, Georgia", place: "ga", father: "richard", spouses: ["maryann","nancy"], brief: "Small farmer, Confederate conscript, and father of at least 14.", intro: "John Toliver spent most of his life as a small farmer in Gwinnett County. He married twice and had at least 14 children. Much of what we know comes from his own sworn pension application.",
    facts: [
      ["1850","Living at 18 in his father’s household in Gwinnett County. On 17 December he married Mary Ann Johnson.","gwinnettga"],
      ["1860","Farming in Gwinnett County, with Mary and four young children at home. He owned no land and had $280 in personal property.","gwinnettga"],
      ["1862","Conscripted in July at Calhoun, Georgia. He was assigned to the 38th Georgia but kept at Calhoun as a post guard for about two years.","calhounga"],
      ["1864","Sent to Maxwell’s Battery, Georgia Light Artillery, on the coast below Savannah.","coast"],
      ["1865","At home on sick furlough when the Confederacy surrendered. He was paroled in Atlanta. He had served about two years and three months.","atlantaga"],
      ["1870","Working as a laborer in Gwinnett County, with Mary and seven children at home. The census marks him, Mary and their eldest, William, as unable to read or write.","gwinnettga"],
      ["1874","Asked the county court to protect his household goods from creditors. The list came to $690.45: a bay mare and colt, a yoke of oxen, three cows with calves, about 14 hogs, 10 sheep, geese and chickens, an ox wagon and cart, seven plows, 600 pounds of bacon, corn and fodder, a loom, two spinning wheels, three feather beds, a clock, a looking glass and a single-barrel shotgun."],
      ["1880","Farming in Gwinnett County, with four children still at home.","gwinnettga"],
      ["1882","Married Nancy E. Gresham on 31 December, after Mary Ann’s death.","gwinnettga"],
      ["1897","Living near Chapel Hill in Douglas County with Nancy and six young children, with property worth $30 to $40. He was granted a Confederate pension of $60 a year. He signed with a mark. Levi Chewning, who had served with him at Calhoun, swore to his story.","douglasga"],
      ["1900","Moved back to Gwinnett County, where he drew the pension through 1909.","gwinnettga"],
      ["1904","Pension papers say he had dropsy and paralysis. Doctors had found heart disease in 1897, and by 1907 he had been bedridden for six years.","gwinnettga"],
      ["1909","Died in Gwinnett County on 11 November. The family bought his burial outfit the next day for $48.85.","gwinnettga"]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3K9"], ["1850 marriage", FS + "1:1:FWQ9-S6N"], ["1860 census", FS + "1:1:MZMV-XNM"], ["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"], ["1882 marriage", FS + "1:1:FWQ9-ZYZ"], ["Pension, Douglas County", FS + "1:1:73FQ-RS6Z"], ["Pension, Gwinnett County", FS + "1:1:73FQ-RSW2"], ["1900 census", FS + "1:1:M3NJ-Z45"], ["Army service index", FS + "1:1:F9XZ-NM3"]] },
  maryann: { first: "Mary Ann", last: "Johnson", kind: "line", sex: "f", by: "about 1833", dy: "1880–82", born: "About 1833", died: "Between 1880 and 1882", place: null, father: "joel", spouses: ["john4"], brief: "First wife of John Toliver Harbin.",
    facts: [
      ["1850","Married John Toliver Harbin in Gwinnett County on 17 December.","gwinnettga"],
      ["1860","Age 27, in Gwinnett County with John and four young children.","gwinnettga"],
      ["1870","Keeping house in Gwinnett County at 37, with seven children at home. The census marks her as unable to read or write.","gwinnettga"],
      ["1880","Age 47 in the census. She had died by the end of 1882, when John remarried.","gwinnettga"]
    ],
    records: [["1850 marriage", FS + "1:1:FWQ9-S6N"], ["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"], ["1860 census", FS + "1:1:MZMV-XNM"]] },
  nancy: { first: "Nancy E.", last: "Gresham", kind: "spouse", sex: "f", by: "about 1852", dy: "", born: "About 1852", died: "After February 1910", place: null, spouses: ["john4"], brief: "Second wife of John Toliver Harbin.",
    facts: [
      ["1882","Married John Toliver Harbin in Gwinnett County on 31 December.","gwinnettga"],
      ["1900","Age 48, living at Chapel Hill in Douglas County with John, his son John and six children aged 7 to 16. The census index reads their names as Mary, Lila, Richard, Sarah, Grover and Zedia.","douglasga"],
      ["1910","Applied for a widow’s pension in February. J. R. Harbin was her witness."]
    ],
    records: [["1882 marriage", FS + "1:1:FWQ9-ZYZ"], ["1900 census", FS + "1:1:M3NJ-Z45"]] },
  joel: {
    first: "Joel", last: "Johnson", kind: "line", sex: "m",
    by: "1803", dy: "1879", born: "5 September 1803, Oglethorpe County, Georgia", died: "28 August 1879, Gwinnett County, Georgia",
    place: "ga",
    brief: "Father of Mary Ann Johnson.",
    facts: [["1873–79", "His son-in-law John Toliver Harbin hauled and did farm work for him. The estate paid John $29.85 for it in 1881."], ["1879", "Buried at Johnson Cemetery, Gwinnett County."]],
    records: [["FamilySearch page and sources", FS + "4:1:LDP7-QWN"]]
  },
  richard: { first: "Richard George", last: "Harbin", kind: "line", sex: "m", by: "about 1807", dy: "1865", born: "About 1807, South Carolina", died: "November 1865, Powder Springs, Georgia", place: "sc", father: "john6", brief: "Born in South Carolina, raised six sons in Georgia.",
    facts: [
      ["1850","Living in Gwinnett County with his sons and daughters, next door to John S. Harbin.","gwinnettga"],
      ["1865","Died at Powder Springs, Cobb County, in November.","powderspringsga"]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3K9"]] },
  john6: { first: "John S.", last: "Harbin", kind: "line", sex: "m", by: "1782", dy: "1869", born: "1782, Camden, South Carolina", died: "1869, Gwinnett County, Georgia", place: "sc", father: "nathaniel", brief: "Born in South Carolina, died in Gwinnett County, Georgia.",
    facts: [
      ["1850","Age 68, in Gwinnett County, Georgia, next door to Richard George. The census says he was born in South Carolina.","gwinnettga"],
      ["1860","Still in Gwinnett County.","gwinnettga"]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3KH"], ["1860 census", FS + "1:1:MZMV-3K5"]] },
  nathaniel: { first: "Nathaniel", last: "Harbin", kind: "line", sex: "m", by: "1740", dy: "1837", born: "1740, Prince George’s County, Maryland", died: "1837, Habersham County, Georgia", place: "md", father: "john8", brief: "Born in Maryland, died in Georgia.", intro: "Nathaniel was living in the Pendleton District of South Carolina by 1798. The family moved on to north Georgia in the 1820s and 1830s.",
    facts: [
      ["1798","Bought land in the Pendleton District of South Carolina from Isaac Lynch in June, for £80.","pendletonsc"]
    ],
    records: [["1798 deed", FS + "3:1:3Q9M-CS73-MS2Q-R"]] },
  john8: {
    first: "John", last: "Harbin Sr.", kind: "line", sex: "m",
    by: "1711", dy: "1795", born: "1711, Prince George’s County, Maryland", died: "1795, Charles County, Maryland",
    place: "md", father: "william",
    brief: "Lived and died in colonial and early American Maryland.", facts: [], records: []
  },
  william: { first: "William", last: "Harbin", kind: "line", sex: "m", by: "", dy: "1733", born: "Not known", died: "1733, Prince George’s County, Maryland", place: null, spouses: ["mary9"], brief: "The earliest Harbin we can document, in Maryland by 1709.", intro: "William is the earliest Harbin the records can prove on this line.",
    facts: [
      ["1709","Witnessed a will in Prince George’s County, Maryland. This is his first appearance in any record we have.","princegeorgesmd"],
      ["1711–27","His children were baptized in Prince George’s Parish.","princegeorgesmd"],
      ["1717","Bought 300 acres called “Gleaning” for £45 on 9 December, from the estate of Thomas Fletchall. His will places it on Goose Creek, later called Tiber Creek, in what became Washington, D.C.","tiber"],
      ["1726–27","Chosen church warden and vestryman at Rock Creek Church, according to a family history."],
      ["1733","His will named six sons and three daughters, with his second wife, Mary, as executrix.","princegeorgesmd"]
    ],
    records: [["Purchase of Gleaning, abstract", "https://www.colonial-settlers-md-va.us/getperson.php?personID=I8248&tree=Tree1&sitever=standard"], ["Will, abstract", "https://www.colonial-settlers-md-va.us/getperson.php?personID=I15235&tree=tree1&sitever=mobile"]] },
  mary9: {
    first: "Mary", last: "", kind: "spouse", sex: "f", by: "", dy: "", born: "Not known", died: "Not known",
    place: null, spouses: ["william"],
    brief: "Second wife of William Harbin.",
    facts: [["1733", "Named as executrix in William’s will."]], records: []
  },

  wben: { first: "William Benjamin", last: "Harbin", kind: "sib", sex: "m", by: "1837", dy: "", born: "1837, Georgia", died: "Not known", place: "ga", father: "richard", brief: "John Toliver’s brother. A sergeant in the 35th Georgia Infantry.", intro: "William and two of his brothers, Wiley and James, served in the Confederate army in Company F, 35th Georgia Infantry. The army records match him by name, age and home county, though none names his parents.",
    facts: [
      ["1850","Age 13, at home in Gwinnett County with his parents, brothers and sisters.","gwinnettga"],
      ["1860–61","Borrowed money jointly with his brother John Toliver and their brother-in-law John C. Crowe."],
      ["Civil War","Joined Company F, 35th Georgia Infantry, as a private and rose to sergeant. The company was raised in Gwinnett County and the regiment fought in Virginia until the surrender at Appomattox.","",1861]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3K9"], ["Army service index", FS + "1:1:F9XZ-447"]] },
  wiley: { first: "Wiley Bridges", last: "Harbin", kind: "sib", sex: "m", by: "1838", dy: "", born: "1838, Georgia", died: "Not known", place: "ga", father: "richard", brief: "John Toliver’s brother. Served in the 35th Georgia Infantry.", intro: "Wiley and two of his brothers, William and James, served in the Confederate army in Company F, 35th Georgia Infantry. The army records match him by name, age and home county, though none names his parents.",
    facts: [
      ["1850","Age 12, at home in Gwinnett County with his parents, brothers and sisters.","gwinnettga"],
      ["Civil War","Served in Company F, 35th Georgia Infantry, a company raised in Gwinnett County.","",1861],
      ["1870","Living in Floyd County, Georgia.","floydga"],
      ["1895–98","A Wiley B. Harbin is on Georgia’s Confederate pension rolls in Walton County. A W. B. Harbin of Company F is on them in Gwinnett County, who could be Wiley or his brother William.","waltonga"]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3K9"], ["Army service index", FS + "1:1:F9XZ-44Q"], ["Pension roll", FS + "1:1:73N9-X13Z"]] },
  jrich: { first: "James Richard", last: "Harbin", kind: "sib", sex: "m", by: "1842", dy: "", born: "1842, Georgia", died: "Not known", place: "ga", father: "richard", brief: "John Toliver’s brother. Wounded at Mechanicsville in 1862.", intro: "James told his own war story in a sworn pension application in 1913. Two of his brothers, William and Wiley, served in the same company. The army records match him by name, age and home county, though none names his parents.",
    facts: [
      ["1850","Age 9, at home in Gwinnett County with his parents, brothers and sisters.","gwinnettga"],
      ["1861","Enlisted at Lawrenceville on 1 August as a private in Company F, 35th Georgia Infantry.","lawrencevillega"],
      ["1862","Wounded at Mechanicsville, Virginia, in June.","mechanicsvilleva"],
      ["1865","Discharged on 9 April, the day Lee surrendered at Appomattox."],
      ["1913","Applied for a Confederate pension in Alabama at 72. He was living at Piedmont, Calhoun County. A comrade from the 35th Georgia vouched for him.","piedmontal"]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3K9"], ["Army service index", FS + "1:1:FS7P-X49"], ["1913 pension application", FS + "1:1:WWPB-9LN2"]] },
  thomasf: { first: "Thomas F.", last: "Harbin", kind: "sib", sex: "m", by: "1845", dy: "", born: "1845, Georgia", died: "Not known", place: "ga", father: "richard", brief: "Brother of John Toliver.",
    facts: [
      ["1850","Age 6, at home in Gwinnett County with his parents, brothers and sisters.","gwinnettga"]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3K9"]] },
  berry: { first: "Berry Taylor", last: "Harbin", kind: "sib", sex: "m", by: "1847", dy: "", born: "1847, Georgia", died: "Not known", place: "ga", father: "richard", brief: "Brother of John Toliver.",
    facts: [
      ["1850","Age 3, at home in Gwinnett County with his parents, brothers and sisters.","gwinnettga"]
    ],
    records: [["1850 census", FS + "1:1:MZY5-3K9"]] },
  cwilliam: { first: "William", last: "Harbin", kind: "sib", sex: "m", by: "about 1853", dy: "", born: "About 1853", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Brother of Charles Barry.", facts: [["1870", "Working as a farm laborer at 17."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"]] },
  amanda: { first: "Amanda", last: "Harbin", kind: "sib", sex: "f", by: "about 1856", dy: "", born: "About 1856", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Sister of Charles Barry.", facts: [["1870", "Age 14, at home in Gwinnett County."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"]] },
  ann: { first: "Ann", last: "Harbin", kind: "sib", sex: "f", by: "about 1858", dy: "", born: "About 1858", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Sister of Charles Barry.", facts: [["1870", "Age 12, at home in Gwinnett County."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"]] },
  george: { first: "George", last: "Harbin", kind: "sib", sex: "m", by: "about 1860", dy: "", born: "About 1860", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Brother of Charles Barry.", facts: [["1870", "Age 10, at home in Gwinnett County."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"]] },
  alexander: { first: "Alexander", last: "Harbin", kind: "sib", sex: "m", by: "about 1863", dy: "", born: "About 1863", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Brother of Charles Barry.", facts: [["1870", "Age 7, at home in Gwinnett County."], ["1880", "Age 16, still at home."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"]] },
  minerva: { first: "Minerva", last: "Harbin", kind: "sib", sex: "f", by: "about 1869", dy: "", born: "About 1869", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Sister of Charles Barry.", facts: [["1870", "Age 1, at home in Gwinnett County."], ["1880", "Age 10, still at home."]], records: [["1870 census", FS + "1:1:MC3Q-24Z"], ["1880 census", FS + "1:1:M8G3-9P1"]] },
  johnr: { first: "John R.", last: "Harbin", kind: "sib", sex: "m", by: "about 1874", dy: "", born: "About 1874", died: "Not known", place: null, father: "john4", mother: "maryann", brief: "Brother of Charles Barry.", facts: [["1880", "Age 6, at home in Gwinnett County."]], records: [["1880 census", FS + "1:1:M8G3-9P1"]] },

  annie: { first: "Annie Mae", last: "Gossett", kind: "line", sex: "f", by: "1894", dy: "1975", born: "8 October 1894, Georgia", died: "16 December 1975, Atlanta, Georgia", place: "ga", father: "jamesf", mother: "mollie", spouses: ["curtis"], brief: "Joins the Gossett and Harbin families.", intro: "Annie Mae was the eldest child of James Franklin and Mollie Gossett. Her marriage to Curtis Harbin joined the two families.",
    facts: [
      ["1916","Married Curtis Clifford Harbin in Fulton County on 18 September.","fultonga"]
    ],
    records: [] },
  jamesf: { first: "James Franklin", last: "Gossett", kind: "line", sex: "m", by: "1864", dy: "1939", born: "13 September 1864, Georgia", died: "6 January 1939, Atlanta, Georgia", place: "ga", father: "jamesh", mother: "sarah", spouses: ["mollie"], brief: "Salesman and repairman in Atlanta.", intro: "James’s own death certificate gives his parents as “don’t know.” Census and Social Security records supplied their names in December 2026.",
    facts: [
      ["1870","Living in Jeffersonville, Indiana, with his parents and two sisters.","jeffersonvillein"],
      ["1880","Back in Atlanta and at school, age 15.","atlantaga"],
      ["1893","Married Mary Jane “Mollie” Wilson in Fulton County.","fultonga"],
      ["1900","Living in Fulton County.","fultonga"],
      ["1910","Living in Kirkwood, DeKalb County. By 1920 the family was in Atlanta.","kirkwood"],
      ["1939","Died at 74. He had worked as a salesman and repairman and lived at 243 Wellington Street, Atlanta. He was buried at East View Cemetery.","atlantaga"]
    ],
    records: [["1870 census", FS + "1:1:MXX7-5GL"], ["1880 census", FS + "1:1:M8L1-824"], ["1893 marriage", FS + "1:1:KXVD-LZ4"], ["1939 death certificate", FS + "3:1:939F-9M3Z-KW"]] },
  mollie: { first: "Mary Jane “Mollie”", last: "Wilson", kind: "line", sex: "f", by: "1874", dy: "1938", born: "1874, Elberton, Georgia", died: "1938", place: "ga", father: "wilson", mother: "gurganus", spouses: ["jamesf"], brief: "Mother of eight children.",
    facts: [
      ["1893","Married James Franklin Gossett in Fulton County.","fultonga"],
      ["1900","Living in Fulton County.","fultonga"],
      ["1910","Living in Kirkwood, DeKalb County. By 1920 the family was in Atlanta.","kirkwood"]
    ],
    records: [["1893 marriage", FS + "1:1:KXVD-LZ4"]] },
  jamesh: { first: "James H.", last: "Gossett", kind: "line", sex: "m", by: "about 1843", dy: "1880–1900", born: "About 1843, South Carolina", died: "Between 1880 and 1900", place: "sc", spouses: ["sarah"], brief: "A butcher in Atlanta, born in South Carolina.",
    facts: [
      ["1863","Married Sarah Tidwell in Fulton County, Georgia, on 31 December.","fultonga"],
      ["1870","Living in Jeffersonville, Indiana, across the Ohio River from Louisville. The family had moved north around 1868 or 1869, and was back in Atlanta by about 1875.","jeffersonvillein"],
      ["1880","Back in Atlanta, working as a butcher, with six children at home. The census says both his parents were born in South Carolina.","atlantaga"],
      ["1900","Sarah is listed as a widow, so he had died by then."]
    ],
    records: [["1863 marriage", FS + "1:1:FWD9-R4X"], ["1870 census", FS + "1:1:MXX7-5GL"], ["1880 census", FS + "1:1:M8L1-824"]] },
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

  laura: { first: "Laura", last: "Gossett Waits", kind: "sib", sex: "f", by: "about 1866", dy: "1951", born: "About 1866", died: "1951", place: null, father: "jamesh", mother: "sarah", brief: "Sister of James Franklin.",
    facts: [
      ["1870","Age 3, living in Jeffersonville, Indiana.","jeffersonvillein"],
      ["1880","Age 14, living in Atlanta with her parents.","atlantaga"],
      ["1900","Living in Atlanta with her widowed mother. She later became Mrs. Waits.","atlantaga"]
    ],
    records: [["1870 census", FS + "1:1:MXX7-5GL"], ["1880 census", FS + "1:1:M8L1-824"], ["Grave", FS + "1:1:73P8-LLN2"]] },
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
  maryagnes: { first: "Mary Agnes", last: "Gossett", kind: "sib", sex: "f", by: "1910", dy: "", born: "1910", died: "Not known", place: null, father: "jamesf", mother: "mollie", brief: "Youngest sister of Annie Mae.", facts: [], records: [] },
  jeremy: {first: "Jeremy", last: "Harbin", kind: "line", sex: "m", by: "1986", dy: "", born: "1986", died: "", place: null, brief: "The tree starts with Jeremy.", facts: [], records: [], living: true, father: "barry", mother: "donna", spouses: ["lily"]},
  lily: {first: "Lily", last: "Buckley", kind: "line", sex: "f", by: "1985", dy: "", born: "1985", died: "", place: null, brief: "Jeremy’s wife.", facts: [], records: [], living: true, spouses: ["jeremy"]},
  barry: {first: "Barry", last: "Harbin", kind: "line", sex: "m", by: "1952", dy: "", born: "1952", died: "", place: null, brief: "Son of Marion Harbin and Mildred Milner.", facts: [], records: [], living: true, father: "marion", mother: "mildredm", spouses: ["donna"]},
  donna: {first: "Donna", last: "Harbin Kash", kind: "line", sex: "f", by: "", dy: "", born: "", died: "", place: null, brief: "Daughter of Urbano Principe and Dorothy Buckles.", facts: [], records: [], living: true, father: "urbano", mother: "dorothy", spouses: ["barry"]},
  gary: {first: "Gary Lane", last: "Harbin", kind: "sib", sex: "m", by: "1949", dy: "2020", born: "29 April 1949", died: "16 May 2020, Dothan, Alabama", place: null, brief: "Barry’s brother.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:GCFB-2H1"]], father: "marion", mother: "mildredm"},
  curtisjr: {first: "Curtis Clifford", last: "Harbin Jr.", kind: "sib", sex: "m", by: "1920", dy: "1991", born: "1920", died: "1991", place: null, brief: "Marion’s brother.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:GCJD-WJX"]], tree: "Curtis Jr.", father: "curtis", mother: "annie"},
  maurice: {first: "Maurice “Mannie” Henderson", last: "Harbin", kind: "sib", sex: "m", by: "1922", dy: "2006", born: "1922", died: "2006", place: null, brief: "Marion’s brother.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:GV1F-LV9"]], tree: "Mannie", father: "curtis", mother: "annie"},
  maryv: {first: "Mary Vivian", last: "Harbin", kind: "sib", sex: "f", by: "1924", dy: "2020", born: "1924", died: "2020", place: null, brief: "Marion’s sister.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:GV1F-RBL"]], tree: "Mary Vivian", father: "curtis", mother: "annie"},
  travis: {first: "Travis Malcolm", last: "Harbin", kind: "sib", sex: "m", by: "1926", dy: "1998", born: "1926", died: "1998", place: null, brief: "Marion’s brother.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:GCJD-SGR"]], tree: "Travis", father: "curtis", mother: "annie"},
  marylou: {first: "Mary Lou", last: "Thomas", kind: "line", sex: "f", by: "1876", dy: "1941", born: "6 April 1876, Georgia", died: "29 December 1941, Atlanta, Georgia", place: "ga", brief: "Lived in East Point and Atlanta.", facts: [["1880", "At home in Douglas County, Georgia."], ["1891", "Married Charles Harbin in Douglas County on 23 August."], ["1910", "Living in East Point, and in Atlanta by 1920."], ["1941", "Died in Atlanta and was buried in East Atlanta."]], records: [["FamilySearch page and sources", FS + "4:1:GZ9W-FYQ"]], father: "henderson", mother: "riley", spouses: ["charles"]},
  henderson: { first: "Henderson", last: "Thomas", kind: "line", sex: "m", by: "1840", dy: "1932", born: "10 March 1840, Campbell County, Georgia", died: "24 July 1932, Douglasville, Georgia", place: "ga", brief: "Lived to 92 in the country west of Atlanta.", father: "jthomas", mother: "helms", spouses: ["riley"],
    facts: [
      ["1860","Married Sarah Emeline Riley in Campbell County on 15 April.","campbellga"],
      ["1861","Enlisted at Campbellton on 12 August, at 21, in Company E, 35th Georgia Infantry. His father-in-law, Andy Riley, and brother-in-law, Edward Riley, joined the same day. By October he was sick and in a Richmond hospital.","campbellton"],
      ["1862","Admitted to Chimborazo Hospital in Richmond on 30 June with a gunshot wound to the hand. After a short stay in the hospital at Danville he was furloughed to Atlanta in July. He was back with the regiment by the fall.","richmondva"],
      ["1863","Became a second lieutenant on 5 March. By 1864 he was paid $80 a month."],
      ["1864","Dismissed by court-martial on 2 July. His file gives no reason. He enlisted again as a private at Petersburg, Virginia, on 17 July, deserted on 29 July, and was brought back to the regiment on 17 October. A military court took six months of his pay.","petersburgva"],
      ["1865","Surrendered with Lee’s army at Appomattox on 9 April and was paroled.","appomattoxva"],
      ["1870","Living in Campbell County.","campbellga"],
      ["1910","Living at Chestnut Log, Douglas County.","douglasga"],
      ["1932","Died in Douglasville at 92.","douglasvillega"]
    ],
    records: [["FamilySearch page and sources", FS + "4:1:G931-JB6"], ["Army service record (National Archives)", "https://catalog.archives.gov/id/76430676"], ["Company E roster (RootsWeb)", "https://freepages.rootsweb.com/~oddballz/genealogy/civilwar/thomas/35thgeorgia/comp_e.html"]] },
  riley: {first: "Sarah Emeline", last: "Riley", kind: "line", sex: "f", by: "1845", dy: "1910", born: "20 July 1845, Franklin County, Georgia", died: "4 February 1910, Douglas County, Georgia", place: "ga", brief: "Born in northeast Georgia, settled in Douglas County.", facts: [["1850", "Living in Franklin County."], ["1860", "Married Henderson Thomas in Campbell County on 15 April."], ["1910", "Died in Douglas County. She is buried at Mount Carmel Primitive Baptist Church, Douglasville."]], records: [["FamilySearch page and sources", FS + "4:1:M358-GFV"]], father: "wriley", mother: "chandler", spouses: ["henderson"]},
  wilson: {first: "John Moses", last: "Wilson", kind: "line", sex: "m", by: "1834", dy: "", born: "1834, Georgia", died: "Not known", place: "ga", brief: "Lived in Atlanta, then Bolton.", facts: [["1856", "Married Mary Gurganus in Georgia on 10 January."], ["1860", "Living in Atlanta’s 3rd Ward."], ["1870", "Living at Bolton, Fulton County."]], records: [["FamilySearch page and sources", FS + "4:1:KHF3-FCX"]], father: "jhwilson", mother: "harrington", spouses: ["gurganus"]},
  gurganus: {first: "Mary", last: "Gurganus", kind: "line", sex: "f", by: "1837", dy: "1911", born: "January 1837, Georgia", died: "26 May 1911, Atlanta, Georgia", place: "ga", brief: "Mollie’s mother, buried at Forest Park.", facts: [["1856", "Married John Moses Wilson on 10 January."], ["1880", "Living in Clayton County, Georgia."], ["1900", "Living in Atlanta."], ["1911", "Died in Atlanta. She is buried at Old Elam Primitive Baptist Church Cemetery, Forest Park."]], records: [["FamilySearch page and sources", FS + "4:1:GNTL-S6P"]], father: "wgurganus", mother: "templeton", spouses: ["wilson"]},
  mildredm: {first: "Mildred Martha", last: "Milner", kind: "line", sex: "f", by: "1922", dy: "2014", born: "29 December 1922, Cuthbert, Georgia", died: "14 July 2014, Columbus, Georgia", place: "ga", brief: "Grew up in southwest Georgia, lived in Columbus.", facts: [["1930", "Living in Terrell County, Georgia."], ["1940", "Living in Randolph County, Georgia."], ["2014", "Died in Columbus at 91. She is buried at Parkhill Cemetery."]], records: [["FamilySearch page and sources", FS + "4:1:GC9C-P7C"]], father: "tobe", mother: "ruth", spouses: ["marion"]},
  tobe: {first: "Tobe", last: "Milner Sr.", kind: "line", sex: "m", by: "1897", dy: "1975", born: "30 September 1897, Georgia", died: "1 July 1975, Georgia", place: "ga", brief: "Lived in Calhoun, Terrell and Randolph counties.", facts: [["1900", "Living near Edison, Calhoun County."], ["1920", "Living in Terrell County."], ["1940", "Living in Randolph County."], ["1975", "Buried at Eastview Cemetery, Cuthbert."]], records: [["FamilySearch page and sources", FS + "4:1:GMZ9-GZY"]], father: "sonney", mother: "eudora", spouses: ["ruth"]},
  ruth: {first: "Ruth", last: "McGrotha", kind: "line", sex: "f", by: "1899", dy: "1974", born: "20 June 1899, Georgia", died: "14 February 1974, Georgia", place: "ga", brief: "Also called Ruthie.", facts: [["1900", "Living near Cuthbert, Randolph County."], ["1930", "Living in Terrell County."], ["1940", "Living in Randolph County."], ["1974", "Buried at Eastview Cemetery, Cuthbert."]], records: [["FamilySearch page and sources", FS + "4:1:GCJD-Z5F"]], father: "jmcg", mother: "willie", spouses: ["tobe"]},
  sonney: {first: "Sonney Elious", last: "Milner", kind: "line", sex: "m", by: "1847", dy: "1910", born: "1 January 1847, Georgia", died: "22 September 1910", place: "ga", brief: "Lived near Edison, Calhoun County.", facts: [["1900", "Living near Edison, Calhoun County."], ["1910", "Buried at Salem Cemetery, Edison."]], records: [["FamilySearch page and sources", FS + "4:1:LV91-XH3"]], father: "armstead", mother: "harrell", spouses: ["eudora"]},
  eudora: {first: "Eudora “Dora”", last: "Elliott", kind: "line", sex: "f", by: "1862", dy: "1925", born: "15 June 1862, Georgia", died: "13 October 1925, Randolph County, Georgia", place: "ga", brief: "Tobe Milner’s mother.", facts: [["1900", "Living near Edison, Calhoun County."], ["1925", "Died in Randolph County. She is buried at Salem Cemetery, Edison."]], records: [["FamilySearch page and sources", FS + "4:1:LV91-X8W"]], father: "elliott", mother: "doris", spouses: ["sonney"]},
  armstead: {first: "Armstead Brady", last: "Millinner", kind: "line", sex: "m", by: "1812", dy: "1902", born: "25 January 1812, Georgia", died: "25 May 1902, Edison, Georgia", place: "ga", brief: "Lived to 90. His grave marker spells the name Millinner.", facts: [["1835", "Married Mary Jane Harrell in Harris County, Georgia, on 9 November."], ["1860", "Living in Randolph County."], ["1880", "Living near Edison, Calhoun County."], ["1902", "Buried at Salem Cemetery, Edison."]], records: [["FamilySearch page and sources", FS + "4:1:LYKD-R1L"]], spouses: ["harrell"]},
  harrell: {first: "Mary Jane", last: "Harrell", kind: "line", sex: "f", by: "1817", dy: "1912", born: "12 August 1817, Georgia", died: "7 September 1912, Edison, Georgia", place: "ga", brief: "Lived to 95.", facts: [["1835", "Married Armstead Millinner in Harris County on 9 November."], ["1860", "Living in Randolph County."], ["1912", "Died in Edison at 95."]], records: [["FamilySearch page and sources", FS + "4:1:KL6L-MT8"]], father: "wharrell", mother: "trice", spouses: ["armstead"]},
  elliott: {first: "John", last: "Elliott", kind: "line", sex: "m", by: "", dy: "", born: "Not known", died: "Not known", place: null, brief: "Eudora’s father.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:P4GD-9FW"]], spouses: ["doris"]},
  doris: {first: "Doris", last: "Wood", kind: "line", sex: "f", by: "", dy: "", born: "Not known", died: "Not known", place: null, brief: "Eudora’s mother.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:P4G6-97M"]], spouses: ["elliott"]},
  jmcg: {first: "John", last: "McGrotha", kind: "line", sex: "m", by: "1868", dy: "", born: "1868, Georgia", died: "Not known", place: "ga", brief: "Lived in Randolph County, Georgia.", facts: [["1870", "A small child in Randolph County."], ["1885", "Married Willie Thurmond in Randolph County on 7 September."]], records: [["FamilySearch page and sources", FS + "4:1:M8BN-N5P"]], father: "jmcgsr", mother: "watson", spouses: ["willie"]},
  willie: {first: "Willie", last: "Thurmond", kind: "line", sex: "f", by: "1862", dy: "1922", born: "December 1862, Georgia", died: "25 June 1922, Randolph County, Georgia", place: "ga", brief: "Buried at Rehoboth Cemetery, Shellman.", facts: [["1870", "Living in Butts County, Georgia."], ["1885", "Married John McGrotha in Randolph County on 7 September."], ["1900", "Living near Cuthbert, Randolph County."], ["1922", "Buried at Rehoboth Cemetery, Shellman."]], records: [["FamilySearch page and sources", FS + "4:1:GZNC-ZP1"]], spouses: ["jmcg"]},
  jmcgsr: {first: "John", last: "McGrotha", kind: "line", sex: "m", by: "1833", dy: "", born: "3 May 1833, Ireland", died: "Not known", place: "ie", brief: "Born in Ireland, settled in Randolph County, Georgia.", facts: [["1870", "Living in Randolph County, Georgia."]], records: [["FamilySearch page and sources", FS + "4:1:GDX4-5DQ"]], spouses: ["watson"]},
  watson: {tree: "Nancy Adaline", first: "Nancy Adaline Eunice", last: "Watson", kind: "line", sex: "f", by: "1847", dy: "", born: "25 July 1847, Habersham County, Georgia", died: "Not known", place: "ga", brief: "Moved from the Georgia mountains to Randolph County.", facts: [["1850", "Living in Habersham County, and still there in 1860."], ["1870", "Living in Randolph County."]], records: [["FamilySearch page and sources", FS + "4:1:GDX4-51J"]], father: "ewatson", mother: "mote", spouses: ["jmcgsr"]},
  urbano: {first: "Urbano", last: "Principe", kind: "line", sex: "m", by: "1932", dy: "2024", born: "30 June 1932, Ridgway, Pennsylvania", died: "17 March 2024, St. Marys, Pennsylvania", place: "pa", brief: "Born in Ridgway, Pennsylvania, to an Italian family.", facts: [["1951", "Married Dorothy Lee Buckles in Phenix City, Alabama, on 31 March."], ["2024", "Died in St. Marys at 91."]], records: [["FamilySearch page and sources", FS + "4:1:PF5J-53R"]], father: "prencipe", mother: "marypic", spouses: ["dorothy"]},
  prencipe: {first: "John", last: "Prencipe", kind: "line", sex: "m", by: "1897", dy: "1967", born: "3 January 1897, Italy", died: "September 1967", place: "it", brief: "Came from Italy through Ellis Island in 1920.", facts: [["1920", "Arrived at Ellis Island on 11 May."], ["1924", "Married Mary Piccirillo at St. Leo’s Catholic Church, Ridgway, Pennsylvania, on 22 November."], ["1942", "Registered for the draft in Ridgway."], ["1967", "Buried in Ridgway."]], records: [["FamilySearch page and sources", FS + "4:1:P9MX-DZR"]], spouses: ["marypic"]},
  marypic: {first: "Mary", last: "Piccirillo", kind: "line", sex: "f", by: "1908", dy: "1997", born: "8 June 1908, Ridgway, Pennsylvania", died: "11 May 1997, Ridgway, Pennsylvania", place: "pa", brief: "Born in Pennsylvania to parents from Troia, Italy.", facts: [["1910", "Living in Ridgway’s 3rd Ward."], ["1920", "Living in Harmony Township, Forest County, Pennsylvania."], ["1924", "Married John Prencipe at St. Leo’s, Ridgway, on 22 November."], ["1997", "Buried at Saint Leo’s Cemetery, Ridgway."]], records: [["FamilySearch page and sources", FS + "4:1:LC6G-CMX"]], father: "urbanopic", mother: "angela", spouses: ["prencipe"]},
  urbanopic: {first: "Urbano", last: "Piccirillo", kind: "line", sex: "m", by: "1875", dy: "1950", born: "17 January 1875, Troia, Italy", died: "11 March 1950, Irvine, Pennsylvania", place: "it", brief: "Emigrated from Troia, in Apulia, in 1903.", facts: [["1900", "Married Angela Di Matteo in Troia on 12 May."], ["1903", "Emigrated to the United States."], ["1910", "Living in Ridgway, Pennsylvania."], ["1950", "Buried at Saint Leo’s Cemetery, Ridgway."]], records: [["FamilySearch page and sources", FS + "4:1:LC6G-CM4"]], father: "michel", mother: "concetta", spouses: ["angela"]},
  angela: {first: "Angela", last: "Di Matteo", kind: "line", sex: "f", by: "1876", dy: "1939", born: "6 February 1876, Troia, Italy", died: "16 June 1939, Ridgway, Pennsylvania", place: "it", brief: "Emigrated in 1904, a year after her husband.", facts: [["1900", "Married Urbano Piccirillo in Troia on 12 May."], ["1904", "Emigrated to the United States."], ["1910", "Living in Ridgway, Pennsylvania."], ["1939", "Died in Ridgway and was buried there."]], records: [["FamilySearch page and sources", FS + "4:1:LC6G-CMH"]], spouses: ["urbanopic"]},
  michel: {first: "Michelangelo", last: "Piccirillo", kind: "line", sex: "m", by: "1847", dy: "", born: "26 March 1847, Troia, Italy", died: "Not known", place: "it", brief: "Lived in Troia, in Apulia.", facts: [["1872", "Married Concetta Di Carlo in Troia on 24 November."]], records: [["FamilySearch page and sources", FS + "4:1:LC6G-HB5"]], father: "giuseppe", mother: "agnese", spouses: ["concetta"]},
  concetta: {first: "Concetta", last: "Di Carlo", kind: "line", sex: "f", by: "1847", dy: "", born: "7 April 1847, Troia, Italy", died: "Not known", place: "it", brief: "Lived in Troia, in Apulia.", facts: [["1872", "Married Michelangelo Piccirillo in Troia on 24 November."]], records: [["FamilySearch page and sources", FS + "4:1:LC6G-HBR"]], father: "ponziano", mother: "martino", spouses: ["michel"]},
  dorothy: {first: "Dorothy Lee", last: "Buckles", kind: "line", sex: "f", by: "1931", dy: "2022", born: "22 October 1931, Columbus, Georgia", died: "14 August 2022, Phenix City, Alabama", place: "ga", brief: "Lived around Columbus and Phenix City.", facts: [["1940", "Living in Muscogee County, Georgia."], ["1951", "Married Urbano Principe in Phenix City, Alabama, on 31 March."], ["2022", "Died at 90. She is buried at Parkhill Cemetery, Columbus."]], records: [["FamilySearch page and sources", FS + "4:1:GKTK-SYR"]], father: "boyd", mother: "effie", spouses: ["urbano"]},
  boyd: {tree: "Boyd “Buck”", first: "Boyd Charles “Buck”", last: "Buckles", kind: "line", sex: "m", by: "1902", dy: "1953", born: "7 July 1902, South Carolina", died: "11 March 1953, Columbus, Georgia", place: "sc", brief: "Known as Buck.", facts: [["1930", "Living in Silvertown, Upson County, Georgia."], ["1950", "Living in Columbus."], ["1953", "Buried at Riverdale Cemetery, Columbus."]], records: [["FamilySearch page and sources", FS + "4:1:GGJD-5Q9"]], father: "cheney", mother: "coker", spouses: ["effie"]},
  effie: {first: "Effie Lee", last: "Coombs", kind: "line", sex: "f", by: "1910", dy: "2003", born: "19 November 1910, Cecil, Georgia", died: "21 June 2003, Hahira, Georgia", place: "ga", brief: "Born and buried at Cecil, in south Georgia.", facts: [["1930", "Living in Silvertown, Upson County, Georgia."], ["1935", "Living in Columbus."], ["2003", "Died in Hahira at 92. She is buried at Fellowship Baptist Church, Cecil."]], records: [["FamilySearch page and sources", FS + "4:1:GQYQ-DSB"]], father: "wmcoombs", mother: "emily", spouses: ["boyd"]},
  cheney: {first: "Cheney B.", last: "Buckles", kind: "line", sex: "m", by: "", dy: "", born: "Not known", died: "Not known", place: null, brief: "Boyd’s father.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:GGJD-LB8"]], spouses: ["coker"]},
  coker: {first: "Mollie", last: "Coker", kind: "line", sex: "f", by: "", dy: "", born: "Not known", died: "Not known", place: null, brief: "Boyd’s mother.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:GGJD-52J"]], spouses: ["cheney"]},
  wmcoombs: {first: "William Robert", last: "Coombs", kind: "line", sex: "m", by: "1882", dy: "1919", born: "18 February 1882, Berrien County, Georgia", died: "19 January 1919, Berrien County, Georgia", place: "ga", brief: "Died at 36, when Effie was eight.", facts: [["1901", "Married Emily Ida Eunice in Lowndes County, Georgia, on 14 November."], ["1910", "Living at Cecil."], ["1919", "Buried at Fellowship Baptist Church, Cecil."]], records: [["FamilySearch page and sources", FS + "4:1:GM1F-Z38"]], father: "rcoombs", mother: "hogan", spouses: ["emily"]},
  emily: {first: "Emily Ida", last: "Eunice", kind: "line", sex: "f", by: "1883", dy: "1964", born: "3 April 1883, Georgia", died: "20 July 1964, Soperton, Georgia", place: "ga", brief: "Widowed at 35.", facts: [["1901", "Married William Robert Coombs in Lowndes County on 14 November."], ["1910", "Living at Cecil."], ["1950", "Living in Cook County, Georgia."], ["1964", "Buried at Fellowship Baptist Church, Cecil."]], records: [["FamilySearch page and sources", FS + "4:1:GQY7-4ZZ"]], father: "barton", mother: "mcconnell", spouses: ["wmcoombs"]},
  rcoombs: {first: "Richard Daniel", last: "Coombs", kind: "line", sex: "m", by: "1836", dy: "", born: "20 February 1836, Pulaski County, Georgia", died: "Not known", place: "ga", brief: "Buried at Fellowship Baptist Church, Cecil.", facts: [["1872", "Married Eliza Hogan in Wilcox County, Georgia, on 9 May."], ["1880", "Living in Wilcox County."], ["1910", "Living at Cecil, at 74."]], records: [["FamilySearch page and sources", FS + "4:1:LY92-6J3"]], spouses: ["hogan"]},
  hogan: {first: "Eliza Ann Willie", last: "Hogan", kind: "line", sex: "f", by: "1848", dy: "1916", born: "1 May 1848, Georgia", died: "20 April 1916, Cecil, Georgia", place: "ga", brief: "Buried at Fellowship Baptist Church, Cecil.", facts: [["1860", "Living in Wilcox County, Georgia."], ["1872", "Married Richard Coombs in Wilcox County on 9 May."], ["1910", "Living at Cecil."]], records: [["FamilySearch page and sources", FS + "4:1:G3WQ-HVT"]], father: "wmhogan", spouses: ["rcoombs"]},
  barton: {first: "Barton Francis", last: "Eunice", kind: "line", sex: "m", by: "1860", dy: "1930", born: "20 October 1860, Georgia", died: "19 July 1930, Cecil, Georgia", place: "ga", brief: "Lived around Cecil and Hahira.", facts: [["1881", "Married Nancy Ellafair McConnell in Lowndes County, Georgia, on 16 October."], ["1920", "Living in Hahira."], ["1930", "Buried at Fellowship Baptist Church, Cecil."]], records: [["FamilySearch page and sources", FS + "4:1:LRMT-8LM"]], father: "aeunice", mother: "esmith", spouses: ["mcconnell"]},
  mcconnell: {first: "Nancy Ellafair", last: "McConnell", kind: "line", sex: "f", by: "1859", dy: "", born: "1859, Georgia", died: "Not known", place: "ga", brief: "Emily’s mother.", facts: [["1860", "A baby in Wilkinson County, Georgia."], ["1870", "Living in Valdosta."], ["1881", "Married Barton Eunice in Lowndes County on 16 October."], ["1930", "Living in Cook County, Georgia."]], records: [["FamilySearch page and sources", FS + "4:1:LRMT-H4Z"]], father: "jmcconnell", mother: "nbrown", spouses: ["barton"]},
  jthomas: {first: "John", last: "Thomas", kind: "line", sex: "m", by: "1817", dy: "1909", born: "4 August 1817, Anson County, North Carolina", died: "4 February 1909, Campbell County, Georgia", place: "nc", brief: "Came from North Carolina to Campbell County, Georgia.", facts: [["1850", "Living in Campbell County, and still there in 1860."], ["1870", "Living at Campbellton."], ["1909", "Died in Campbell County at 91."]], records: [["FamilySearch page and sources", FS + "4:1:LKGB-51B"]], spouses: ["helms"]},
  helms: {first: "Susannah", last: "Helms", kind: "line", sex: "f", by: "1814", dy: "", born: "1814, North Carolina", died: "Not known", place: "nc", brief: "Henderson’s mother, born in North Carolina.", facts: [["1850", "Living in Campbell County, Georgia."], ["1870", "Living at Campbellton."]], records: [["FamilySearch page and sources", FS + "4:1:LKGB-RCZ"]], spouses: ["jthomas"]},
  wriley: { first: "William Andrew “Andy”", last: "Riley", kind: "line", sex: "m", by: "1811", dy: "1862", born: "1811, Franklin County, Georgia", died: "26 or 28 June 1862, near Richmond, Virginia", place: "ga", brief: "Died in the fighting near Richmond in the Civil War.", tree: "William Andrew", spouses: ["chandler"],
    facts: [
      ["1832","Married Lucinda Minerva Chandler in Franklin County, Georgia, on 1 March.","franklinga"],
      ["1840","Living in Franklin County.","franklinga"],
      ["1860","Living in Campbell County, Georgia.","campbellga"],
      ["1861","Enlisted at Campbellton on 12 August as a private in Company E, 35th Georgia Infantry. His age was given as 48. His son Edward and son-in-law Henderson Thomas joined the same day.","campbellton"],
      ["1862","Sick in hospital at Dumfries, Virginia, in January and February, and at Richmond in March. He was then on furlough.","dumfriesva"],
      ["1862","His company’s roll says he was killed in battle in front of Richmond on 26 June. A published roster names the battle as Mechanicsville. A hospital register records his death on 28 June at St. Charles Hospital, Richmond. Where he is buried is not known.","richmondva"]
    ],
    records: [["FamilySearch page and sources", FS + "4:1:L7NF-JZF"], ["Army service record (National Archives), filed as William S. Riley", "https://catalog.archives.gov/id/76427035"], ["Company E roster (RootsWeb)", "https://freepages.rootsweb.com/~oddballz/genealogy/civilwar/thomas/35thgeorgia/comp_e.html"], ["Riley family page (Chandler Family Association)", "https://www.chandlerfamilyassociation.org/genealogy/chapter7a/lewischandler/d1.htm"]] },
  chandler: { first: "Lucinda Minerva", last: "Chandler", kind: "line", sex: "f", by: "about 1815", dy: "1880", born: "About 1815, Franklin County, Georgia", died: "Probably August 1880, Fairburn, Georgia", place: "ga", brief: "Sarah Emeline’s mother.", spouses: ["wriley"],
    facts: [
      ["1832","Married Andy Riley in Franklin County on 1 March.","franklinga"],
      ["1850","Living in Franklin County, Georgia.","franklinga"],
      ["1860","Living in Campbell County.","campbellga"],
      ["1880","Died in August at Fairburn and was buried at Bethlehem Baptist Church, according to the Chandler Family Association.","fairburnga"]
    ],
    records: [["FamilySearch page and sources", FS + "4:1:LZ81-F3Z"], ["Riley family page (Chandler Family Association)", "https://www.chandlerfamilyassociation.org/genealogy/chapter7a/lewischandler/d1.htm"]] },
  jhwilson: {first: "James H.", last: "Wilson", kind: "line", sex: "m", by: "1795", dy: "", born: "1795, Sumter County, South Carolina", died: "Not known", place: "sc", brief: "Moved from South Carolina to Georgia.", facts: [["1850", "Living in Cherokee County, Georgia."], ["1860", "Living in Atlanta’s 3rd Ward."]], records: [["FamilySearch page and sources", FS + "4:1:G3LJ-P2H"]], spouses: ["harrington"]},
  harrington: {first: "Elizabeth F.", last: "Harrington", kind: "line", sex: "f", by: "1802", dy: "", born: "1802, South Carolina", died: "Not known", place: "sc", brief: "John Moses Wilson’s mother.", facts: [["1850", "Living in Cherokee County, Georgia."], ["1860", "Living in Atlanta’s 3rd Ward."]], records: [["FamilySearch page and sources", FS + "4:1:K8WK-D84"]], spouses: ["jhwilson"]},
  wgurganus: {first: "William J.", last: "Gurganus", kind: "line", sex: "m", by: "", dy: "", born: "Not known", died: "Not known", place: null, brief: "Mary’s father.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:LYVP-TM9"]], spouses: ["templeton"]},
  templeton: {first: "Milissa Jane", last: "Templeton", kind: "line", sex: "f", by: "1814", dy: "", born: "May 1814, North Carolina", died: "Not known", place: "nc", brief: "Born in North Carolina, lived in Clayton County, Georgia.", facts: [["1870", "Living in Clayton County."], ["1900", "Still living in Clayton County, in her mid-80s."]], records: [["FamilySearch page and sources", FS + "4:1:KCC3-13G"]], spouses: ["wgurganus"]},
  wharrell: {first: "William", last: "Harrell", kind: "line", sex: "m", by: "", dy: "1834", born: "Not known", died: "1834, Chambers County, Alabama", place: null, brief: "Settled in Chambers County, Alabama.", facts: [["1834", "Died without leaving a will. His estate papers date his death to that summer."]], records: [["FamilySearch page and sources", FS + "4:1:KL62-5LL"]], spouses: ["trice"]},
  trice: {first: "Sarah", last: "Trice", kind: "line", sex: "f", by: "", dy: "1841", born: "Not known", died: "5 July 1841, Chambers County, Alabama", place: null, brief: "Her probate records name all her children.", facts: [["1841", "Died in Chambers County. Her probate records list all her children and their spouses as heirs."]], records: [["FamilySearch page and sources", FS + "4:1:KL62-P5C"]], spouses: ["wharrell"]},
  ewatson: {first: "Elbert Jefferson", last: "Watson", kind: "line", sex: "m", by: "about 1823", dy: "", born: "About 1823, Georgia", died: "Not known", place: "ga", brief: "Lived in Habersham County, Georgia.", facts: [["1850", "Living in Habersham County."], ["1860", "Living near Clarkesville, Habersham County."]], records: [["FamilySearch page and sources", FS + "4:1:LCD4-PRC"]], spouses: ["mote"]},
  mote: {first: "Annie", last: "Mote", kind: "line", sex: "f", by: "1822", dy: "", born: "1822, Georgia", died: "Not known", place: "ga", brief: "Lived in the mountains of Habersham County.", facts: [["1850", "Living in Habersham County."], ["1870", "Living at Batesville, Habersham County, and still there in 1880."]], records: [["FamilySearch page and sources", FS + "4:1:KCZ7-6PW"]], spouses: ["ewatson"]},
  giuseppe: {first: "Giuseppe Nicola", last: "Piccirillo", kind: "line", sex: "m", by: "1798", dy: "1862", born: "1798, Molise, Italy", died: "20 November 1862, Troia, Italy", place: "it", brief: "A shepherd in Troia.", facts: [["1823", "Working as a shepherd in Troia, and still one in 1847."], ["1862", "Died in Troia on 20 November."]], records: [["FamilySearch page and sources", FS + "4:1:LRL2-PX1"]], spouses: ["agnese"]},
  agnese: {first: "Agnese", last: "Mastrolacasa", kind: "line", sex: "f", by: "1809", dy: "", born: "1809, Troia, Italy", died: "Not known", place: "it", brief: "A farm worker in Troia.", facts: [["1847", "Listed as a farm worker in Troia."]], records: [["FamilySearch page and sources", FS + "4:1:LC6G-HBY"]], spouses: ["giuseppe"]},
  ponziano: {first: "Ponziano", last: "Di Carlo", kind: "line", sex: "m", by: "1822", dy: "", born: "21 April 1822, Troia, Italy", died: "Not known", place: "it", brief: "A blacksmith in Troia.", facts: [["1847", "Working as a blacksmith in Troia."]], records: [["FamilySearch page and sources", FS + "4:1:LR19-9CK"]], spouses: ["martino"]},
  martino: {first: "Anna Maria", last: "Martino", kind: "line", sex: "f", by: "1817", dy: "", born: "4 March 1817, Troia, Italy", died: "Not known", place: "it", brief: "A farm worker in Troia.", facts: [["1847", "Listed as a farm worker in Troia."]], records: [["FamilySearch page and sources", FS + "4:1:LR19-3DP"]], spouses: ["ponziano"]},
  wmhogan: {first: "William M.", last: "Hogan", kind: "line", sex: "m", by: "1814", dy: "1904", born: "27 October 1814, Georgia", died: "3 February 1904, Abbeville, Georgia", place: "ga", brief: "Lived to 89 in Wilcox County, Georgia.", facts: [["1850", "Living in Emanuel County, Georgia."], ["1860", "Living in Wilcox County, and still there in 1900."], ["1904", "Died at Abbeville. He is buried at Rebecca, Georgia."]], records: [["FamilySearch page and sources", FS + "4:1:LHQ2-RT4"]]},
  aeunice: {first: "Alexander A.", last: "Eunice", kind: "line", sex: "m", by: "1835", dy: "1928", born: "25 April 1835, Appling County, Georgia", died: "27 February 1928, Sylvester, Georgia", place: "ga", brief: "Lived to 92 in south Georgia.", facts: [["1850", "Living in Appling County."], ["1860", "Living in Pierce County."], ["1880", "Living in Lowndes County."], ["1928", "Died at Sylvester. He is buried at Mount Pisgah Cemetery."]], records: [["FamilySearch page and sources", FS + "4:1:LDMM-6K4"]], spouses: ["esmith"]},
  esmith: {first: "Emaline Emily Ann", last: "Smith", kind: "line", sex: "f", by: "1836", dy: "", born: "1836, South Carolina", died: "Not known", place: "sc", brief: "Barton’s mother, born in South Carolina.", facts: [], records: [["FamilySearch page and sources", FS + "4:1:G816-L57"]], tree: "Emaline Emily", spouses: ["aeunice"]},
  jmcconnell: {first: "John E.", last: "McConnell Jr.", kind: "line", sex: "m", by: "1831", dy: "", born: "1831, Wilkinson County, Georgia", died: "Not known", place: "ga", brief: "Lived in Wilkinson County, Georgia.", facts: [["1850", "Living in Wilkinson County, and still there in 1860."]], records: [["FamilySearch page and sources", FS + "4:1:LTW9-S6G"]], spouses: ["nbrown"]},
  nbrown: {first: "Nancy", last: "Brown", kind: "line", sex: "f", by: "1826", dy: "", born: "1826, Wilkinson County, Georgia", died: "Not known", place: "ga", brief: "Nancy Ellafair’s mother.", facts: [["1860", "Living in Wilkinson County."], ["1870", "Living in Valdosta."], ["1880", "Living in Montgomery County, Georgia."]], records: [["FamilySearch page and sources", FS + "4:1:G777-3DJ"]], spouses: ["jmcconnell"]},
  edriley: { first: "Edward Oliver", last: "Riley", kind: "sib", sex: "m", by: "1833", dy: "", born: "1833, Georgia", died: "After 1865", place: "ga", brief: "Sarah Emeline’s brother. Served beside their father in the Civil War.", father: "wriley", mother: "chandler",
    facts: [
      ["1861","Enlisted at Campbellton on 12 August, at 28, as a private in Company E, 35th Georgia Infantry. His father, Andy Riley, and brother-in-law, Henderson Thomas, joined the same day.","campbellton"],
      ["1862","With the regiment through the summer his father died. He was in a Richmond hospital from October to December.","richmondva"],
      ["1863","Given a 30-day furlough that ended in March. In May he was treated in Richmond for a gunshot wound to the right hand, then moved to the hospital at Danville. He was back in Richmond hospitals with fever and nerve pain until November.","richmondva"],
      ["1864","Captured in Virginia in May. His company’s rolls say it was at the Wilderness on the 5th. Prison records say the 12th. He was sent to Fort Delaware, a Union prison camp.","ftdelaware"],
      ["1865","Released on 11 May after signing the oath of allegiance. The papers describe him as having a dark complexion, dark hair and blue eyes."]
    ],
    records: [["Army service record (National Archives)", "https://catalog.archives.gov/id/76426999"], ["Company E roster (RootsWeb)", "https://freepages.rootsweb.com/~oddballz/genealogy/civilwar/thomas/35thgeorgia/comp_e.html"], ["Riley family page (Chandler Family Association)", "https://www.chandlerfamilyassociation.org/genealogy/chapter7a/lewischandler/d1.htm"]] },
  barney: { first: "Barney", last: "Riley", kind: "sib", sex: "m", by: "1835", dy: "1864", born: "1835", died: "1864", place: null, brief: "Sarah Emeline’s brother.", father: "wriley", mother: "chandler", intro: "Barney’s full first name is given as Barnett or Barnard. His death year comes from Find a Grave.",
    facts: [],
    records: [["Riley family page (Chandler Family Association)", "https://www.chandlerfamilyassociation.org/genealogy/chapter7a/lewischandler/d1.htm"]] },
  martha: { first: "Martha Edna", last: "Riley Hammond", kind: "sib", sex: "f", by: "1837", dy: "1923", born: "8 August 1837", died: "30 October 1923, Campbell County, Georgia", place: null, brief: "Sarah Emeline’s sister.", father: "wriley", mother: "chandler",
    facts: [
      ["1923","Buried at Fairburn.","fairburnga"]
    ],
    records: [["Riley family page (Chandler Family Association)", "https://www.chandlerfamilyassociation.org/genealogy/chapter7a/lewischandler/d1.htm"]] },
  marysusan: { first: "Mary Susan", last: "Riley", kind: "sib", sex: "f", by: "1839", dy: "", born: "February 1839", died: "After 1908", place: null, brief: "Sarah Emeline’s sister.", father: "wriley", mother: "chandler",
    facts: [],
    records: [["Riley family page (Chandler Family Association)", "https://www.chandlerfamilyassociation.org/genealogy/chapter7a/lewischandler/d1.htm"]] },
  tip: { first: "Harrison T. “Tip”", tree: "Tip", last: "Riley", kind: "sib", sex: "m", by: "1841", dy: "1884", born: "1841", died: "30 June 1884, Bee Ridge, Florida", place: null, brief: "Sarah Emeline’s brother. Killed by vigilantes in Florida in 1884.", father: "wriley", mother: "chandler",
    facts: [
      ["1884","Killed on 30 June, on his way to the post office in what is now Sarasota, Florida. His killers belonged to a vigilante group that murdered the postmaster, Charles Abbe, that December.","beeridge"]
    ],
    records: [["Riley family page (Chandler Family Association)", "https://www.chandlerfamilyassociation.org/genealogy/chapter7a/lewischandler/d1.htm"], ["Sarasota Assassination Society (Wikipedia)", "https://en.wikipedia.org/wiki/Sarasota_Assassination_Society"], ["Find a Grave", "https://www.findagrave.com/memorial/89662378/harrison-t_-riley"]] }
};
