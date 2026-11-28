// Study hub data. To add a test: push an entry to UNITS and add CONTENT[id].
// UNITS: {id, title, emoji, subject, testDate:"YYYY-MM-DD" (optional; omit for no test date), subtitle}
// CONTENT[id] = {notice:"optional banner shown on the guide and quiz", sections:[{title, bullets:[], highlight:[]}],
//   flashcards:[{front, back}], quiz:[{sourceId, q, choices:[], answer:(index or exact text), explain}]}
// Quiz rounds draw ~15 questions, at most one version per sourceId.
window.UNITS = [
 {
  "id": "apgov-u2-congress",
  "title": "Unit 2: Congress (2.1–2.3)",
  "emoji": "🏛️",
  "subject": "AP Government",
  "testDate": "2026-10-15",
  "subtitle": "11th Grade · Quiz 10/15/2026 · Congress"
 },
 {
  "id": "precalc-trig-identities",
  "title": "Precalc: Trig Identities Quick Sheet",
  "emoji": "📐",
  "subject": "Precalculus",
  "subtitle": "11th Grade · Precalculus · Formulas to memorize · No test date set"
 },
 {
  "id": "apgov-u5-presidency",
  "title": "Unit 5: The Presidency (2.4–2.7)",
  "emoji": "🇺🇸",
  "subject": "AP Government",
  "subtitle": "11th Grade · AP Gov · Chapter 5 · Quiz 10/29/2026",
  "testDate": "2026-10-29"
 },
 {
  "id": "apgov-amsco-ch4",
  "title": "AMSCO Ch 4: Congress (2.1–2.3)",
  "emoji": "📘",
  "subject": "AP Government",
  "subtitle": "11th Grade · AP Gov · AMSCO textbook Ch 4, book pp. 98–137 · No test date"
 },
 {
  "id": "apgov-amsco-ch5",
  "title": "AMSCO Ch 5: The Presidency (2.4–2.7)",
  "emoji": "📘",
  "subject": "AP Government",
  "subtitle": "11th Grade · AP Gov · AMSCO textbook Ch 5, book pp. 138–176 · No test date"
 },
 {
  "id": "apgov-amsco-ch6",
  "title": "AMSCO Ch 6: The Judiciary (2.8–2.11)",
  "emoji": "📘",
  "subject": "AP Government",
  "subtitle": "11th Grade · AP Gov · AMSCO textbook Ch 6, book pp. 177–206 (2.11 partial) · No test date"
 }
];
window.CONTENT = {
 "apgov-u2-congress": {
  "sections": [
   {
    "title": "2.1 The House & Senate",
    "bullets": [
     "The Senate represents the states; the House represents the people as a whole.",
     "The legislative branch is defined in Article I.",
     "There are 100 senators and 435 representatives. Both chambers have 3 non-voting members, and there are about 30,000 support staff.",
     "To be in the House you must be 25+; the Senate, 30+.",
     "Citizenship: 7+ years for the House, 9+ for the Senate.",
     "1/3 of the Senate is reelected every 2 years, so it is not all changing at once.",
     "The U.S. census occurs every 10 years.",
     "The framers intentionally designed the legislative process to be slow, to avoid rash decision making.",
     "The Senate slows down the lawmaking process.",
     "The Senate is called the upper house because of its higher age and citizenship requirements.",
     "Bills can originate in either the House or the Senate, but tax/revenue bills have to originate in the House (Ways & Means Committee).",
     "Caucus examples: Doctors Caucus, House Freedom Caucus, Wine Caucus. Caucuses can elect leaders, draft bills, and appoint committee members.",
     "Caucuses share an interest/passion in something nongovernmental.",
     "The U.S. government cannot spend money without congressional approval. Budget process: 1) POTUS prepares a budget; 2) committees debate how much should be spent in various areas; 3) both chambers pass the exact same bill; 4) the president signs the bill into law."
    ],
    "highlight": [
     "17th Amendment: direct election of senators, broadening democracy (senators used to be elected by state legislatures).",
     "535 members elected in total to Congress.",
     "Reapportionment: distribution of the 435 House seats among the 50 states according to population.",
     "Congressional caucus: a group of like-minded people within Congress."
    ]
   },
   {
    "title": "2.1 ctd: Powers & War Powers",
    "bullets": [
     "Congress can raise armies and navies, mandate a military draft, and has sole authority to declare war.",
     "Congress sets the salary for all military personnel and determines the money spent on the military.",
     "The framers also wanted a strong military leader: POTUS, aka \"Commander in Chief.\"",
     "The War Powers Resolution of 1973 limited presidential war power. It was caused by how much power the Gulf of Tonkin Resolution gave the president (LBJ got almost unlimited military power).",
     "1964: Gulf of Tonkin Resolution gave LBJ almost unlimited military power.",
     "1973: Tonkin Resolution repealed; War Powers Act put in place. POTUS has 48 hours to engage in combat without informing Congress. Within 60 (or 90) days Congress must take action to approve/deny any use of military force.",
     "House: power to select POTUS if the Electoral College doesn't reach 270; power to impeach federal officials.",
     "Senate: advice & consent power; power to approve/deny treaties; power to remove federal officials and declare them guilty."
    ],
    "highlight": [
     "16th Amendment: allows Congress to create a federal income tax.",
     "Foreign and military policy are made jointly by Congress and POTUS.",
     "★ Congress does NOT have the power to deploy troops or receive ambassadors.",
     "War Powers Act (1973)."
    ]
   },
   {
    "title": "2.2 Leadership",
    "bullets": [
     "The \"real work\" of Congress is done in committees, especially in the House.",
     "The Constitution lets the House and Senate each choose their own officers. Committee members and chairs are chosen by the Speaker of the House and the President Pro Tempore.",
     "Current Speaker of the House: Mike Johnson. Recognizes members to speak, organizes members for conference committees, has great influence in most matters of lawmaking.",
     "In the Senate, leaders set the legislative agenda for which bills are seen.",
     "Whips keep the tally of votes among party members, help determine the best time to vote, strong-arm members to vote with the party, and make sure members stay in good standing (deal with members during scandals).",
     "Vice President: JD Vance. Rarely in the actual Senate chamber; usually delegates moderating debate to other members.",
     "President pro tempore doesn't actually do much.",
     "In the House, the Speaker has the most power. In the Senate, the majority leader has the most power."
    ],
    "highlight": [
     "★ Majority & minority leaders (House & Senate): lead debates among their party; first speaker recognized in a debate; party spokesperson in press conferences & interviews.",
     "★ Majority & minority whips: in charge of party discipline, aka \"the party deputies.\"",
     "★ Vice President: meant to rule on procedure and organize the Senate; acts similarly to the Speaker of the House.",
     "★ President pro tempore: \"temporary president\"; traditionally the most senior member of the majority party; presides when the VP is absent."
    ]
   },
   {
    "title": "2.2 Committees & Oversight",
    "bullets": [
     "Smaller groups can take on tough issues and draft more precise laws; lets lawmakers use their expertise; makes moving legislation more manageable.",
     "Committee leadership: chaired by a senior, experienced member of the majority party; the vice chair is from the minority party, aka the ranking member; leadership is determined by the majority party.",
     "A bill must pass a vote in a committee, then be introduced onto the floor by someone who is not part of that committee (a member can't introduce a bill from their own committee).",
     "Each full chamber votes to approve committee membership.",
     "Standing committees discuss and either polish or reject a variety of bills. Examples: Agriculture, Appropriations, Finance.",
     "Select committees: things like scandals and major events; conduct research to determine if further action is necessary.",
     "Conference committees (aka the reconciliation committee): formed temporarily to combine multiple versions of a bill into 1 bill; can be considered permanent but only meet when needed; can last from a week to about a year.",
     "5 functions of Congress: 1) oversight, 2) overseeing the bureaucracy, 3) confirmation of presidential appointments, 4) lawmaking, 5) representation."
    ],
    "highlight": [
     "Committees: the \"Fantastic 4\": standing, select, joint, and conference.",
     "Standing committee: permanent and focused on a particular subject.",
     "Joint committee: members from both the House & Senate; addresses a long-term issue or program.",
     "Select committee: temporary, formed for a limited period of time.",
     "Conference committee: combines multiple versions of a bill into 1 bill.",
     "Congressional oversight: overseeing how the executive agencies (executive branch) administer the laws Congress creates (ex: FBI, TSA).",
     "★ 5 functions of Congress (see list)."
    ]
   },
   {
    "title": "2.2 Unique House & Senate Rules",
    "bullets": [
     "Unique to the House: House Rules Committee assigns bills to standing committees, schedules bills for debate (nothing reaches the floor without its approval), defines guidelines for debate.",
     "Committee of the Whole: only for the House; 100 representatives must be present for it to be the Committee of the Whole and carry out its functions.",
     "Unique to the Senate: the presiding officer must recognize anyone who stands to speak; does not have control over who is speaking.",
     "Filibuster record = 24 h 19 min, held by Strom Thurmond (teacher's notes; this record has since been broken).",
     "Cloture is the only thing that can end a filibuster.",
     "The Senate has more power over foreign relations.",
     "Unanimous consent: it takes just 1 senator to stop it."
    ],
    "highlight": [
     "House Rules Committee.",
     "Germane: the House can only offer germane revisions (has to relate to the bill).",
     "Committee of the Whole: the whole chamber.",
     "Discharge petition: forces a bill out of a reluctant committee and onto the floor.",
     "Filibuster: senators can stall or kill a bill by speaking for an extremely long time.",
     "Cloture rule: needs 60 votes to end a filibuster.",
     "Non-germane: the Senate can offer non-germane revisions (doesn't have to relate to the bill).",
     "Unanimous consent: agreement of all senators to move a bill forward."
    ]
   },
   {
    "title": "2.2 Introducing & Amending Bills, Referral & Spending",
    "bullets": [
     "Congress sees more than 10,000 bills in committee; only 300 to 500 are passed.",
     "In the House, the House Rules Committee assigns bills to committees.",
     "Logrolling is legal.",
     "Congress can overrule a veto with a 2/3 vote in each chamber.",
     "Mandatory spending examples: Social Security, Medicare, Medicaid. About 60% of the budget; takes priority.",
     "Discretionary spending example: military spending. About 38% of the budget.",
     "The other ~2% is for miscellaneous things or shifts year to year between mandatory and discretionary.",
     "Paying off the national/federal debt is mandatory spending."
    ],
    "highlight": [
     "Rider: another word for a non-germane (not relating) amendment to a bill.",
     "Omnibus bill: a bill that grows to a mammoth size and covers several aspects of law or multiple programs, aka a Christmas tree bill.",
     "Pork-barrel spending: sending funds back to a member's district to \"bring home the bacon\" (for reelection).",
     "Multiple referral: allows multiple committees to address a bill simultaneously.",
     "Sequential referral: gives 1 committee priority to review a bill before others.",
     "Pigeonhole: when a bill is killed in a committee (doesn't pass the vote).",
     "Logrolling: trading votes to gain support for your bill.",
     "★ Mandatory spending: expenditures required by law for certain programs.",
     "★ Discretionary spending: pays the rest of the budget that isn't mandatory."
    ]
   },
   {
    "title": "2.3 Congressional Behavior",
    "bullets": [
     "Gridlock is a \"congestion\" of opposing forces; it makes it harder for members of Congress to be friends with each other.",
     "The party in power in the state legislature determines district lines; this benefits the party in power (they get more seats).",
     "Gerrymandering is illegal in a court of law if proven it was done intentionally (usually based on race or party); hard to catch.",
     "Divided government can lead to gridlock."
    ],
    "highlight": [
     "Gridlock: opposing parties that cause blockades in lawmaking.",
     "Partisan model: voting with the party group.",
     "Delegate model: voting to reflect the will of their constituency.",
     "Politico model: blending the delegate & trustee models.",
     "Trustee model: representatives believe in themselves and make decisions on a case-by-case basis.",
     "★ Redistricting: state legislatures redraw congressional districts to reflect population changes.",
     "Baker v. Carr: brought to the Supreme Court because Tennessee had not redrawn its district lines in almost 60 years; voters who weren't being represented needed to do something about it.",
     "Gerrymandering: district lines drawn to favor/hurt a specific party or group of people.",
     "Divided government: POTUS is from 1 party, but Congress is controlled by the other party."
    ]
   }
  ],
  "flashcards": [
   {
    "front": "Direct election of senators (used to be elected by state legislatures)",
    "back": "17th Amendment"
   },
   {
    "front": "Total members elected to Congress",
    "back": "535"
   },
   {
    "front": "Distribution of the 435 House seats among the 50 states by population",
    "back": "Reapportionment"
   },
   {
    "front": "A group of like-minded people within Congress",
    "back": "Congressional caucus"
   },
   {
    "front": "Allows Congress to create a federal income tax",
    "back": "16th Amendment"
   },
   {
    "front": "Foreign & military policy are made jointly by…",
    "back": "Congress and POTUS"
   },
   {
    "front": "1973 law: POTUS has 48 hours to engage in combat without informing Congress",
    "back": "War Powers Act"
   },
   {
    "front": "Lead party debates; first recognized in debate; party spokesperson",
    "back": "Majority & minority leaders"
   },
   {
    "front": "In charge of party discipline, aka \"the party deputies\"",
    "back": "Whips"
   },
   {
    "front": "Rules on procedure and organizes the Senate (JD Vance)",
    "back": "Vice President"
   },
   {
    "front": "\"Temporary president\"; most senior majority member; presides when VP is absent",
    "back": "President pro tempore"
   },
   {
    "front": "The \"Fantastic 4\" committee types",
    "back": "Standing, select, joint, conference"
   },
   {
    "front": "Permanent committee focused on a particular subject",
    "back": "Standing committee"
   },
   {
    "front": "Committee with members from both chambers on a long-term issue",
    "back": "Joint committee"
   },
   {
    "front": "Temporary committee for a limited time (scandals, major events)",
    "back": "Select committee"
   },
   {
    "front": "Combines multiple versions of a bill into 1 bill",
    "back": "Conference committee"
   },
   {
    "front": "Minority-party vice chair of a committee",
    "back": "Ranking member"
   },
   {
    "front": "Overseeing how executive agencies administer the laws Congress creates",
    "back": "Congressional oversight"
   },
   {
    "front": "The 5 functions of Congress (per notes)",
    "back": "Oversight, overseeing the bureaucracy, confirmation of presidential appointments, lawmaking, representation"
   },
   {
    "front": "House committee that assigns bills and schedules debate",
    "back": "House Rules Committee"
   },
   {
    "front": "Revisions that have to relate to the bill (House)",
    "back": "Germane"
   },
   {
    "front": "Revisions that don't have to relate to the bill (Senate)",
    "back": "Non-germane"
   },
   {
    "front": "The whole House chamber acting as a committee",
    "back": "Committee of the Whole"
   },
   {
    "front": "Forces a bill out of a reluctant committee onto the floor",
    "back": "Discharge petition"
   },
   {
    "front": "Stalling or killing a bill by speaking for an extremely long time",
    "back": "Filibuster"
   },
   {
    "front": "Needs 60 votes to end a filibuster",
    "back": "Cloture rule"
   },
   {
    "front": "Agreement of all senators to move a bill forward (1 senator can stop it)",
    "back": "Unanimous consent"
   },
   {
    "front": "A non-germane amendment to a bill",
    "back": "Rider"
   },
   {
    "front": "Mammoth bill covering multiple programs, aka Christmas tree bill",
    "back": "Omnibus bill"
   },
   {
    "front": "Sending funds back to a member's district to \"bring home the bacon\"",
    "back": "Pork-barrel spending"
   },
   {
    "front": "Multiple committees address a bill simultaneously",
    "back": "Multiple referral"
   },
   {
    "front": "1 committee gets priority to review a bill before others",
    "back": "Sequential referral"
   },
   {
    "front": "When a bill is killed in committee",
    "back": "Pigeonhole"
   },
   {
    "front": "Trading votes to gain support for your bill",
    "back": "Logrolling"
   },
   {
    "front": "Expenditures required by law (Social Security, Medicare, Medicaid)",
    "back": "Mandatory spending"
   },
   {
    "front": "Pays the rest of the budget that isn't mandatory (ex: military)",
    "back": "Discretionary spending"
   },
   {
    "front": "Opposing parties causing blockades in lawmaking",
    "back": "Gridlock"
   },
   {
    "front": "Voting with the party group",
    "back": "Partisan model"
   },
   {
    "front": "Voting to reflect the will of the constituency",
    "back": "Delegate model"
   },
   {
    "front": "Blending delegate & trustee models",
    "back": "Politico model"
   },
   {
    "front": "Representatives decide case by case on their own judgment",
    "back": "Trustee model"
   },
   {
    "front": "State legislatures redraw districts to reflect population changes",
    "back": "Redistricting"
   },
   {
    "front": "Case about Tennessee not redrawing district lines",
    "back": "Baker v. Carr"
   },
   {
    "front": "District lines drawn to favor/hurt a specific party or group",
    "back": "Gerrymandering"
   },
   {
    "front": "POTUS from 1 party, Congress controlled by the other",
    "back": "Divided government"
   }
  ],
  "quiz": [
   {
    "sourceId": "senrep",
    "q": "According to the notes, the Senate represents…",
    "choices": [
     "The states",
     "The people as a whole",
     "The political parties",
     "The executive agencies"
    ],
    "answer": 0,
    "explain": "The Senate represents states; the House represents the people as a whole."
   },
   {
    "sourceId": "senrep",
    "q": "Which chamber represents the people as a whole?",
    "choices": [
     "The House of Representatives",
     "The Senate",
     "The Supreme Court",
     "The Electoral College"
    ],
    "answer": 0,
    "explain": "The House represents the people as a whole."
   },
   {
    "sourceId": "art1",
    "q": "Which article of the Constitution defines the legislative branch?",
    "choices": [
     "Article I",
     "Article II",
     "Article III",
     "Article V"
    ],
    "answer": 0,
    "explain": "The legislative branch is defined in Article I."
   },
   {
    "sourceId": "art1",
    "q": "The legislative branch is defined in…",
    "choices": [
     "Article I of the Constitution",
     "The 17th Amendment",
     "The 16th Amendment",
     "The War Powers Act"
    ],
    "answer": 0,
    "explain": "Article I defines the legislative branch."
   },
   {
    "sourceId": "17am",
    "q": "What did the 17th Amendment do?",
    "choices": [
     "Created direct election of senators",
     "Allowed a federal income tax",
     "Gave the president war powers",
     "Set up the Electoral College"
    ],
    "answer": 0,
    "explain": "The 17th Amendment gave voters direct election of senators, broadening democracy."
   },
   {
    "sourceId": "17am",
    "q": "Before the 17th Amendment, senators were elected by…",
    "choices": [
     "State legislatures",
     "The House of Representatives",
     "The president",
     "Congressional caucuses"
    ],
    "answer": 0,
    "explain": "Senators used to be elected by state legislatures."
   },
   {
    "sourceId": "535",
    "q": "How many members are elected in total to Congress?",
    "choices": [
     "535",
     "435",
     "100",
     "538"
    ],
    "answer": 0,
    "explain": "100 senators + 435 representatives = 535."
   },
   {
    "sourceId": "535",
    "q": "How many representatives are in the House?",
    "choices": [
     "435",
     "100",
     "535",
     "270"
    ],
    "answer": 0,
    "explain": "The House has 435 representatives."
   },
   {
    "sourceId": "age",
    "q": "Minimum age to serve in the House?",
    "choices": [
     "25",
     "30",
     "35",
     "21"
    ],
    "answer": 0,
    "explain": "House members must be at least 25."
   },
   {
    "sourceId": "age",
    "q": "Minimum age to serve in the Senate?",
    "choices": [
     "30",
     "25",
     "35",
     "40"
    ],
    "answer": 0,
    "explain": "Senators must be at least 30."
   },
   {
    "sourceId": "cit",
    "q": "How long must you be a citizen to serve in the House?",
    "choices": [
     "7 years",
     "9 years",
     "5 years",
     "14 years"
    ],
    "answer": 0,
    "explain": "House: 7 years of citizenship; Senate: 9."
   },
   {
    "sourceId": "cit",
    "q": "How long must you be a citizen to serve in the Senate?",
    "choices": [
     "9 years",
     "7 years",
     "10 years",
     "14 years"
    ],
    "answer": 0,
    "explain": "Senate: 9 years of citizenship."
   },
   {
    "sourceId": "census",
    "q": "How often does the U.S. census occur?",
    "choices": [
     "Every 10 years",
     "Every 2 years",
     "Every 6 years",
     "Every 4 years"
    ],
    "answer": 0,
    "explain": "The census occurs every 10 years."
   },
   {
    "sourceId": "reapp",
    "q": "Distribution of the 435 House seats among the 50 states by population is called…",
    "choices": [
     "Reapportionment",
     "Redistricting",
     "Gerrymandering",
     "Sequential referral"
    ],
    "answer": 0,
    "explain": "That is the definition of reapportionment."
   },
   {
    "sourceId": "reapp",
    "q": "What is reapportionment?",
    "choices": [
     "Distributing the 435 House seats among the states according to population",
     "Redrawing district lines to favor a party",
     "Moving a bill to a new committee",
     "Sending funds back to a district"
    ],
    "answer": 0,
    "explain": "Reapportionment divides House seats by population."
   },
   {
    "sourceId": "slow",
    "q": "Why did the framers design the legislative process to be slow?",
    "choices": [
     "To avoid rash decision making",
     "To give the president more power",
     "To keep the census accurate",
     "To reduce support staff"
    ],
    "answer": 0,
    "explain": "Framers made it slow on purpose to avoid rash decisions."
   },
   {
    "sourceId": "slow",
    "q": "Which chamber slows down the lawmaking process?",
    "choices": [
     "The Senate",
     "The House",
     "The House Rules Committee",
     "The Committee of the Whole"
    ],
    "answer": 0,
    "explain": "The notes say the Senate slows down lawmaking."
   },
   {
    "sourceId": "upper",
    "q": "Why is the Senate called the \"upper house\"?",
    "choices": [
     "Higher age and citizenship requirements",
     "It meets on the top floor",
     "It has more members",
     "It writes tax bills"
    ],
    "answer": 0,
    "explain": "Higher age/citizenship requirements make it the upper house."
   },
   {
    "sourceId": "origin",
    "q": "Where must tax/revenue bills originate?",
    "choices": [
     "In the House (Ways & Means Committee)",
     "In the Senate",
     "In the Finance Committee of the Senate",
     "With the president"
    ],
    "answer": 0,
    "explain": "Revenue bills have to start in the House."
   },
   {
    "sourceId": "origin",
    "q": "Which statement about where bills start is correct?",
    "choices": [
     "Most bills can start in either chamber, but tax bills must start in the House",
     "All bills must start in the Senate",
     "All bills must start in the House",
     "Tax bills must start in the Senate"
    ],
    "answer": 0,
    "explain": "Bills can originate in either chamber; tax/revenue bills start in the House."
   },
   {
    "sourceId": "caucus",
    "q": "A group of like-minded people within Congress is a…",
    "choices": [
     "Congressional caucus",
     "Standing committee",
     "Joint committee",
     "Whip"
    ],
    "answer": 0,
    "explain": "That is the definition of a congressional caucus."
   },
   {
    "sourceId": "caucus",
    "q": "What is a congressional caucus?",
    "choices": [
     "A group of like-minded people within Congress",
     "A temporary committee for scandals",
     "The whole House acting as one committee",
     "A vote to end a filibuster"
    ],
    "answer": 0,
    "explain": "Caucuses group like-minded members around a shared interest."
   },
   {
    "sourceId": "budget",
    "q": "What is the FIRST step in the budget process?",
    "choices": [
     "The president prepares a budget",
     "Both chambers pass the exact same bill",
     "The president signs the bill",
     "Committees debate spending"
    ],
    "answer": 0,
    "explain": "Step 1: POTUS prepares a budget."
   },
   {
    "sourceId": "budget",
    "q": "In the budget process, what must both chambers do?",
    "choices": [
     "Pass the exact same bill",
     "Hold a filibuster",
     "Form a select committee",
     "Pass different versions"
    ],
    "answer": 0,
    "explain": "Both chambers must pass the exact same bill."
   },
   {
    "sourceId": "16am",
    "q": "What does the 16th Amendment allow?",
    "choices": [
     "Congress to create a federal income tax",
     "Direct election of senators",
     "War Powers Act",
     "Reapportionment"
    ],
    "answer": 0,
    "explain": "16th Amendment: federal income tax."
   },
   {
    "sourceId": "16am",
    "q": "Which amendment allows a federal income tax?",
    "choices": [
     "16th Amendment",
     "17th Amendment",
     "10th Amendment",
     "14th Amendment"
    ],
    "answer": 0,
    "explain": "The 16th Amendment allows the income tax."
   },
   {
    "sourceId": "warpow",
    "q": "Which power belongs to Congress per the notes?",
    "choices": [
     "Sole authority to declare war",
     "Deploying troops",
     "Receiving ambassadors",
     "Being commander in chief"
    ],
    "answer": 0,
    "explain": "Congress has sole authority to declare war."
   },
   {
    "sourceId": "warpow",
    "q": "Which is a military power of Congress?",
    "choices": [
     "Mandating a military draft",
     "Serving as commander in chief",
     "Receiving ambassadors",
     "Deploying troops"
    ],
    "answer": 0,
    "explain": "Congress can raise armies/navies and mandate a draft."
   },
   {
    "sourceId": "joint",
    "q": "Foreign and military policy are made by…",
    "choices": [
     "Congress and the president jointly",
     "Congress alone",
     "The president alone",
     "The Senate alone"
    ],
    "answer": 0,
    "explain": "Foreign and military policy are joint."
   },
   {
    "sourceId": "joint",
    "q": "The president is also known as…",
    "choices": [
     "Commander in chief",
     "President pro tempore",
     "Majority leader",
     "Whip"
    ],
    "answer": 0,
    "explain": "Framers wanted a strong military leader: POTUS as commander in chief."
   },
   {
    "sourceId": "tonkin",
    "q": "What did the 1964 Gulf of Tonkin Resolution do?",
    "choices": [
     "Gave LBJ almost unlimited military power",
     "Limited the president to 48 hours of combat",
     "Created direct election of senators",
     "Created a federal income tax"
    ],
    "answer": 0,
    "explain": "It gave LBJ almost unlimited military power."
   },
   {
    "sourceId": "tonkin",
    "q": "What happened in 1973?",
    "choices": [
     "The Tonkin Resolution was repealed and the War Powers Act was put in place",
     "The 17th Amendment was ratified",
     "The Gulf of Tonkin Resolution was passed",
     "Baker v. Carr was decided"
    ],
    "answer": 0,
    "explain": "1973: Tonkin repealed, War Powers Act in place."
   },
   {
    "sourceId": "wpa",
    "q": "Under the War Powers Act, the president may engage in combat without informing Congress for…",
    "choices": [
     "48 hours",
     "10 days",
     "60 hours",
     "2 years"
    ],
    "answer": 0,
    "explain": "POTUS has 48 hours before informing Congress."
   },
   {
    "sourceId": "wpa",
    "q": "Under the War Powers Act, Congress must act within how many days?",
    "choices": [
     "60 (or 90) days",
     "48 days",
     "10 days",
     "2 years"
    ],
    "answer": 0,
    "explain": "Congress must act within 60 (or 90) days to approve/deny force."
   },
   {
    "sourceId": "hpow",
    "q": "Which power belongs to the House?",
    "choices": [
     "Power to impeach federal officials",
     "Advice and consent",
     "Approving treaties",
     "Declaring impeached officials guilty"
    ],
    "answer": 0,
    "explain": "The House impeaches; the Senate removes."
   },
   {
    "sourceId": "hpow",
    "q": "If the Electoral College does not reach 270, who selects the president?",
    "choices": [
     "The House",
     "The Senate",
     "The Supreme Court",
     "The vice president"
    ],
    "answer": 0,
    "explain": "The House selects POTUS if no one reaches 270."
   },
   {
    "sourceId": "spow",
    "q": "Which power belongs to the Senate?",
    "choices": [
     "Power to approve or deny treaties",
     "Power to impeach",
     "Selecting the president without 270 votes",
     "Originating tax bills"
    ],
    "answer": 0,
    "explain": "Senate: advice & consent, treaties, removal."
   },
   {
    "sourceId": "spow",
    "q": "Which chamber removes federal officials and declares them guilty?",
    "choices": [
     "Senate",
     "House",
     "Supreme Court",
     "House Rules Committee"
    ],
    "answer": 0,
    "explain": "The Senate removes officials and declares them guilty."
   },
   {
    "sourceId": "cmtwork",
    "q": "Where is the \"real work\" of Congress done?",
    "choices": [
     "In committees",
     "On the floor",
     "In caucuses",
     "In the White House"
    ],
    "answer": 0,
    "explain": "The real work is done in committees, especially in the House."
   },
   {
    "sourceId": "speaker",
    "q": "Who is the current Speaker of the House?",
    "choices": [
     "Mike Johnson",
     "JD Vance",
     "Strom Thurmond",
     "LBJ"
    ],
    "answer": 0,
    "explain": "The notes list Mike Johnson."
   },
   {
    "sourceId": "speaker",
    "q": "Who has the most power in the House?",
    "choices": [
     "Speaker of the House",
     "Majority whip",
     "President pro tempore",
     "Vice president"
    ],
    "answer": 0,
    "explain": "In the House, the Speaker has the most power."
   },
   {
    "sourceId": "lead",
    "q": "Who is the first speaker recognized in a debate?",
    "choices": [
     "The majority/minority leader",
     "The whip",
     "The president pro tempore",
     "A committee ranking member"
    ],
    "answer": 0,
    "explain": "Leaders lead debates and are recognized first."
   },
   {
    "sourceId": "lead",
    "q": "Who has the most power in the Senate?",
    "choices": [
     "The majority leader",
     "The vice president",
     "The president pro tempore",
     "The Speaker"
    ],
    "answer": 0,
    "explain": "In the Senate, the majority leader has the most power."
   },
   {
    "sourceId": "whip",
    "q": "Party leaders \"in charge of party discipline,\" aka \"the party deputies,\" are…",
    "choices": [
     "Whips",
     "Majority leaders",
     "Ranking members",
     "Presidents pro tempore"
    ],
    "answer": 0,
    "explain": "Whips handle party discipline."
   },
   {
    "sourceId": "whip",
    "q": "Which is a job of a whip?",
    "choices": [
     "Keeping a tally of votes among party members",
     "Presiding when the VP is absent",
     "Selecting the president",
     "Assigning bills to committees"
    ],
    "answer": 0,
    "explain": "Whips tally votes and strong-arm members to vote with the party."
   },
   {
    "sourceId": "vp",
    "q": "Who is the vice president according to the notes?",
    "choices": [
     "JD Vance",
     "Mike Johnson",
     "LBJ",
     "Strom Thurmond"
    ],
    "answer": 0,
    "explain": "The notes list JD Vance."
   },
   {
    "sourceId": "vp",
    "q": "What is the vice president's role in the Senate?",
    "choices": [
     "Rule on procedure and organize the Senate",
     "Lead the House",
     "Tally party votes",
     "Chair standing committees"
    ],
    "answer": 0,
    "explain": "The VP rules on procedure, but is rarely in the chamber."
   },
   {
    "sourceId": "ppt",
    "q": "\"Temporary president\" of the Senate who presides when the VP is absent is the…",
    "choices": [
     "President pro tempore",
     "Majority whip",
     "Speaker of the House",
     "Ranking member"
    ],
    "answer": 0,
    "explain": "That is the president pro tempore."
   },
   {
    "sourceId": "ppt",
    "q": "The president pro tempore is traditionally…",
    "choices": [
     "The most senior member of the majority party",
     "The youngest senator",
     "A member of the minority party",
     "The vice president"
    ],
    "answer": 0,
    "explain": "Traditionally the most senior majority member."
   },
   {
    "sourceId": "cmtwhy",
    "q": "Why use committees?",
    "choices": [
     "Smaller groups can take on tough issues and draft more precise laws",
     "To end filibusters",
     "To redraw districts",
     "To elect senators"
    ],
    "answer": 0,
    "explain": "Committees let lawmakers use expertise and draft precise laws."
   },
   {
    "sourceId": "fant4",
    "q": "Which are the \"Fantastic 4\" committee types?",
    "choices": [
     "Standing, select, joint, and conference",
     "Standing, rules, whole, and caucus",
     "Select, joint, ways & means, and finance",
     "Joint, caucus, conference, and rules"
    ],
    "answer": 0,
    "explain": "The four: standing, select, joint, conference."
   },
   {
    "sourceId": "rank",
    "q": "The vice chair of a committee from the minority party is called the…",
    "choices": [
     "Ranking member",
     "Whip",
     "President pro tempore",
     "Majority leader"
    ],
    "answer": 0,
    "explain": "aka the ranking member."
   },
   {
    "sourceId": "rank",
    "q": "Committee chairs are usually…",
    "choices": [
     "Senior, experienced members of the majority party",
     "Members of the minority party",
     "The vice president",
     "Newly elected members"
    ],
    "answer": 0,
    "explain": "Chairs are senior majority members; leadership is set by the majority."
   },
   {
    "sourceId": "stand",
    "q": "A permanent committee focused on a particular subject is a…",
    "choices": [
     "Standing committee",
     "Select committee",
     "Conference committee",
     "Joint committee"
    ],
    "answer": 0,
    "explain": "Standing committees are permanent and subject-focused."
   },
   {
    "sourceId": "stand",
    "q": "Which is an example of a standing committee?",
    "choices": [
     "Appropriations Committee",
     "Committee of the Whole",
     "Doctors Caucus",
     "House Freedom Caucus"
    ],
    "answer": 0,
    "explain": "Examples: Agriculture, Appropriations, Finance."
   },
   {
    "sourceId": "jointc",
    "q": "A committee with members from both the House and Senate addressing a long-term issue is a…",
    "choices": [
     "Joint committee",
     "Standing committee",
     "Select committee",
     "House Rules Committee"
    ],
    "answer": 0,
    "explain": "Joint committees include both chambers."
   },
   {
    "sourceId": "jointc",
    "q": "What is a joint committee?",
    "choices": [
     "Members from both chambers addressing a long-term issue or program",
     "A temporary committee for scandals",
     "The whole House acting as a committee",
     "A group of like-minded members"
    ],
    "answer": 0,
    "explain": "Joint = both chambers, long-term issue."
   },
   {
    "sourceId": "select",
    "q": "A temporary committee formed for scandals or major events is a…",
    "choices": [
     "Select committee",
     "Standing committee",
     "Joint committee",
     "Appropriations committee"
    ],
    "answer": 0,
    "explain": "Select committees are temporary and do research."
   },
   {
    "sourceId": "select",
    "q": "What do select committees do?",
    "choices": [
     "Conduct research to determine if further action is necessary",
     "Combine two versions of a bill",
     "Assign bills to committees",
     "End filibusters"
    ],
    "answer": 0,
    "explain": "Select committees research whether more action is needed."
   },
   {
    "sourceId": "conf",
    "q": "Which committee combines multiple versions of a bill into one bill?",
    "choices": [
     "Conference committee",
     "Select committee",
     "Standing committee",
     "House Rules Committee"
    ],
    "answer": 0,
    "explain": "Conference committees merge versions of a bill."
   },
   {
    "sourceId": "conf",
    "q": "What does a conference committee do?",
    "choices": [
     "Takes multiple versions of a bill and combines them into one",
     "Investigates scandals",
     "Assigns bills to committees",
     "Forces a bill out of committee"
    ],
    "answer": 0,
    "explain": "It combines versions into one bill."
   },
   {
    "sourceId": "oversight",
    "q": "Overseeing how executive agencies administer the laws Congress creates is…",
    "choices": [
     "Congressional oversight",
     "Logrolling",
     "Reapportionment",
     "Gridlock"
    ],
    "answer": 0,
    "explain": "That is congressional oversight."
   },
   {
    "sourceId": "oversight",
    "q": "What is congressional oversight?",
    "choices": [
     "Overseeing how executive agencies administer the laws Congress creates",
     "Trading votes for support",
     "Redrawing district lines",
     "Combining versions of a bill"
    ],
    "answer": 0,
    "explain": "Oversight watches executive agencies like the FBI and TSA."
   },
   {
    "sourceId": "rules",
    "q": "Which committee assigns bills to standing committees and schedules debate in the House?",
    "choices": [
     "House Rules Committee",
     "Appropriations Committee",
     "Committee of the Whole",
     "Conference committee"
    ],
    "answer": 0,
    "explain": "Nothing reaches the floor without Rules Committee approval."
   },
   {
    "sourceId": "rules",
    "q": "Which statement about the House Rules Committee is correct?",
    "choices": [
     "Nothing reaches the House floor without its approval",
     "It is unique to the Senate",
     "It ends filibusters",
     "It combines bills from both chambers"
    ],
    "answer": 0,
    "explain": "The Rules Committee controls what reaches the floor."
   },
   {
    "sourceId": "germane",
    "q": "Revisions that must relate to the bill are called…",
    "choices": [
     "Germane revisions",
     "Non-germane revisions",
     "Riders",
     "Cloture"
    ],
    "answer": 0,
    "explain": "Germane = has to relate to the bill."
   },
   {
    "sourceId": "germane",
    "q": "The House can only offer which kind of revisions?",
    "choices": [
     "Germane (must relate to the bill)",
     "Non-germane",
     "Unanimous",
     "Omnibus"
    ],
    "answer": 0,
    "explain": "The House allows only germane revisions."
   },
   {
    "sourceId": "cotw",
    "q": "When the whole House chamber acts as a committee, it is called the…",
    "choices": [
     "Committee of the Whole",
     "Joint committee",
     "Conference committee",
     "House Rules Committee"
    ],
    "answer": 0,
    "explain": "Committee of the Whole is only for the House."
   },
   {
    "sourceId": "discharge",
    "q": "What forces a bill out of a reluctant committee and onto the floor?",
    "choices": [
     "Discharge petition",
     "Cloture",
     "Filibuster",
     "Pigeonhole"
    ],
    "answer": 0,
    "explain": "A discharge petition pulls a bill out of committee."
   },
   {
    "sourceId": "discharge",
    "q": "What is a discharge petition?",
    "choices": [
     "A way to force a bill out of a reluctant committee onto the floor",
     "A vote to end a filibuster",
     "Killing a bill in committee",
     "Trading votes"
    ],
    "answer": 0,
    "explain": "It forces a stuck bill to the floor."
   },
   {
    "sourceId": "recog",
    "q": "In the Senate, the presiding officer must…",
    "choices": [
     "Recognize anyone who stands to speak",
     "Control who is speaking",
     "Assign bills to committees",
     "Approve every revision"
    ],
    "answer": 0,
    "explain": "The Senate presiding officer has no control over who speaks."
   },
   {
    "sourceId": "filib",
    "q": "Senators stalling or killing a bill by speaking for an extremely long time is a…",
    "choices": [
     "Filibuster",
     "Cloture",
     "Discharge petition",
     "Logroll"
    ],
    "answer": 0,
    "explain": "That is a filibuster."
   },
   {
    "sourceId": "filib",
    "q": "What is a filibuster?",
    "choices": [
     "Stalling or killing a bill by speaking for an extremely long time",
     "Ending debate with 60 votes",
     "Killing a bill in committee",
     "Trading votes for support"
    ],
    "answer": 0,
    "explain": "Filibuster = long speech to stall a bill."
   },
   {
    "sourceId": "cloture",
    "q": "The rule needing 60 votes to end a filibuster is…",
    "choices": [
     "Cloture rule",
     "Discharge petition",
     "Unanimous consent",
     "Sequential referral"
    ],
    "answer": 0,
    "explain": "Cloture is the only thing that can end a filibuster."
   },
   {
    "sourceId": "cloture",
    "q": "How many votes does cloture need?",
    "choices": [
     "60",
     "51",
     "67",
     "100"
    ],
    "answer": 0,
    "explain": "Cloture needs 60 votes."
   },
   {
    "sourceId": "foreign",
    "q": "Which chamber has more power over foreign relations?",
    "choices": [
     "Senate",
     "House",
     "Committee of the Whole",
     "House Rules Committee"
    ],
    "answer": 0,
    "explain": "The Senate has more foreign relations power."
   },
   {
    "sourceId": "rider",
    "q": "Another word for a non-germane amendment to a bill is a…",
    "choices": [
     "Rider",
     "Omnibus bill",
     "Cloture",
     "Pigeonhole"
    ],
    "answer": 0,
    "explain": "A rider is a non-germane amendment."
   },
   {
    "sourceId": "rider",
    "q": "What is a rider?",
    "choices": [
     "A non-germane amendment to a bill",
     "A bill that addresses multiple programs",
     "A vote to end debate",
     "A committee vice chair"
    ],
    "answer": 0,
    "explain": "Rider = non-germane amendment."
   },
   {
    "sourceId": "omni",
    "q": "A bill that grows to a mammoth size and covers multiple programs is a(n)…",
    "choices": [
     "Omnibus bill",
     "Rider",
     "Discharge petition",
     "Pork-barrel bill"
    ],
    "answer": 0,
    "explain": "aka a Christmas tree bill."
   },
   {
    "sourceId": "omni",
    "q": "An omnibus bill is also known as a…",
    "choices": [
     "Christmas tree bill",
     "Pork-barrel bill",
     "Rider",
     "Conference bill"
    ],
    "answer": 0,
    "explain": "Omnibus bill aka Christmas tree bill."
   },
   {
    "sourceId": "pork",
    "q": "Sending funds back to a member's district to \"bring home the bacon\" is…",
    "choices": [
     "Pork-barrel spending",
     "Discretionary spending",
     "Logrolling",
     "Mandatory spending"
    ],
    "answer": 0,
    "explain": "Pork-barrel spending helps with reelection."
   },
   {
    "sourceId": "pork",
    "q": "What is pork-barrel spending?",
    "choices": [
     "Sending funds back to a member's district",
     "Spending required by law",
     "Trading votes",
     "Military spending"
    ],
    "answer": 0,
    "explain": "Pork-barrel = funds for the home district."
   },
   {
    "sourceId": "multi",
    "q": "Allowing multiple committees to address a bill at the same time is…",
    "choices": [
     "Multiple referral",
     "Sequential referral",
     "Logrolling",
     "Pigeonhole"
    ],
    "answer": 0,
    "explain": "Multiple referral = simultaneous committees."
   },
   {
    "sourceId": "seq",
    "q": "Giving one committee priority to review a bill before others is…",
    "choices": [
     "Sequential referral",
     "Multiple referral",
     "Discharge petition",
     "Cloture"
    ],
    "answer": 0,
    "explain": "Sequential referral gives one committee priority."
   },
   {
    "sourceId": "seq",
    "q": "What is sequential referral?",
    "choices": [
     "Giving one committee priority to review a bill before others",
     "Many committees reviewing at once",
     "Killing a bill in committee",
     "Ending a filibuster"
    ],
    "answer": 0,
    "explain": "One committee first, then others."
   },
   {
    "sourceId": "pigeon",
    "q": "When a bill is killed in a committee, it is…",
    "choices": [
     "Pigeonholed",
     "Logrolled",
     "Discharged",
     "Vetoed"
    ],
    "answer": 0,
    "explain": "Pigeonhole = bill dies in committee."
   },
   {
    "sourceId": "pigeon",
    "q": "What does \"pigeonhole\" mean?",
    "choices": [
     "A bill is killed in a committee",
     "A bill is forced to the floor",
     "Votes are traded",
     "A veto is overruled"
    ],
    "answer": 0,
    "explain": "A pigeonholed bill does not pass its committee vote."
   },
   {
    "sourceId": "logroll",
    "q": "Trading votes to gain support for your bill is…",
    "choices": [
     "Logrolling",
     "Pork-barrel spending",
     "Gerrymandering",
     "Cloture"
    ],
    "answer": 0,
    "explain": "Logrolling is trading votes; it is legal."
   },
   {
    "sourceId": "logroll",
    "q": "What is logrolling?",
    "choices": [
     "Trading votes to gain support for your bill",
     "Sending funds to a district",
     "Killing a bill in committee",
     "Redrawing district lines"
    ],
    "answer": 0,
    "explain": "Logrolling = vote trading."
   },
   {
    "sourceId": "veto",
    "q": "How can Congress overrule a veto?",
    "choices": [
     "2/3 vote in each chamber",
     "Simple majority in the House",
     "60 votes in the Senate only",
     "Unanimous consent"
    ],
    "answer": 0,
    "explain": "A 2/3 vote in each chamber overrides a veto."
   },
   {
    "sourceId": "mand",
    "q": "Expenditures required by law for certain programs are…",
    "choices": [
     "Mandatory spending",
     "Discretionary spending",
     "Pork-barrel spending",
     "Logrolling"
    ],
    "answer": 0,
    "explain": "e.g., Social Security, Medicare, Medicaid."
   },
   {
    "sourceId": "mand",
    "q": "Which is an example of mandatory spending?",
    "choices": [
     "Social Security",
     "Military spending",
     "Pork-barrel projects",
     "Riders"
    ],
    "answer": 0,
    "explain": "Social Security, Medicare, Medicaid are mandatory."
   },
   {
    "sourceId": "disc",
    "q": "Spending that pays for the rest of the budget that isn't mandatory is…",
    "choices": [
     "Discretionary spending",
     "Mandatory spending",
     "Pork-barrel spending",
     "Omnibus spending"
    ],
    "answer": 0,
    "explain": "Discretionary covers the non-mandatory budget."
   },
   {
    "sourceId": "disc",
    "q": "Which is an example of discretionary spending?",
    "choices": [
     "Military spending",
     "Medicare",
     "Medicaid",
     "Social Security"
    ],
    "answer": 0,
    "explain": "Military spending is discretionary."
   },
   {
    "sourceId": "grid",
    "q": "Opposing parties causing blockades in lawmaking is…",
    "choices": [
     "Gridlock",
     "Divided government",
     "Logrolling",
     "Cloture"
    ],
    "answer": 0,
    "explain": "Gridlock = congestion of opposing forces."
   },
   {
    "sourceId": "grid",
    "q": "What is gridlock?",
    "choices": [
     "Opposing parties causing blockades in lawmaking",
     "Redrawing district lines",
     "Trading votes",
     "Ending a filibuster"
    ],
    "answer": 0,
    "explain": "Gridlock blocks lawmaking."
   },
   {
    "sourceId": "partisan",
    "q": "Voting with the party group is the…",
    "choices": [
     "Partisan model",
     "Delegate model",
     "Trustee model",
     "Politico model"
    ],
    "answer": 0,
    "explain": "Partisan = vote with the party."
   },
   {
    "sourceId": "deleg",
    "q": "Voting to reflect the will of their constituency is the…",
    "choices": [
     "Delegate model",
     "Trustee model",
     "Partisan model",
     "Politico model"
    ],
    "answer": 0,
    "explain": "Delegate = constituents' will."
   },
   {
    "sourceId": "deleg",
    "q": "What is the delegate model?",
    "choices": [
     "Voting to reflect the will of the constituency",
     "Voting with the party",
     "Blending trustee and delegate",
     "Deciding case by case on own judgment"
    ],
    "answer": 0,
    "explain": "Delegates follow constituents."
   },
   {
    "sourceId": "politico",
    "q": "Blending the delegate and trustee models is the…",
    "choices": [
     "Politico model",
     "Partisan model",
     "Delegate model",
     "Trustee model"
    ],
    "answer": 0,
    "explain": "Politico = blend."
   },
   {
    "sourceId": "trustee",
    "q": "Representatives who trust their own judgment and decide case by case follow the…",
    "choices": [
     "Trustee model",
     "Delegate model",
     "Partisan model",
     "Politico model"
    ],
    "answer": 0,
    "explain": "Trustee = own judgment, case by case."
   },
   {
    "sourceId": "trustee",
    "q": "What is the trustee model?",
    "choices": [
     "Representatives believe in themselves and decide case by case",
     "Voting with the party",
     "Voting the will of constituents",
     "Trading votes"
    ],
    "answer": 0,
    "explain": "Trustees make decisions case by case."
   },
   {
    "sourceId": "redist",
    "q": "State legislatures redrawing congressional districts to reflect population changes is…",
    "choices": [
     "Redistricting",
     "Reapportionment",
     "Gerrymandering",
     "Logrolling"
    ],
    "answer": 0,
    "explain": "That is redistricting."
   },
   {
    "sourceId": "redist",
    "q": "Who determines district lines?",
    "choices": [
     "The party in power in the state legislature",
     "The Speaker of the House",
     "The Supreme Court",
     "The census bureau"
    ],
    "answer": 0,
    "explain": "The party in power draws lines, benefiting itself."
   },
   {
    "sourceId": "baker",
    "q": "Which case involved Tennessee not redrawing its district lines?",
    "choices": [
     "Baker v. Carr",
     "Gulf of Tonkin",
     "Committee of the Whole",
     "War Powers Act"
    ],
    "answer": 0,
    "explain": "Baker v. Carr went to the Supreme Court over Tennessee's lines."
   },
   {
    "sourceId": "baker",
    "q": "Baker v. Carr was about…",
    "choices": [
     "Tennessee not redrawing its district lines",
     "The president's war powers",
     "Direct election of senators",
     "The federal income tax"
    ],
    "answer": 0,
    "explain": "Unrepresented voters challenged old district lines."
   },
   {
    "sourceId": "gerry",
    "q": "Drawing district lines to favor or hurt a specific party or group is…",
    "choices": [
     "Gerrymandering",
     "Redistricting",
     "Reapportionment",
     "Pork-barrel spending"
    ],
    "answer": 0,
    "explain": "That is gerrymandering."
   },
   {
    "sourceId": "gerry",
    "q": "What is gerrymandering?",
    "choices": [
     "Drawing district lines to favor or hurt a party/group",
     "Redistributing House seats by population",
     "Trading votes",
     "Killing a bill in committee"
    ],
    "answer": 0,
    "explain": "Gerrymandering is drawing lines for advantage."
   },
   {
    "sourceId": "divided",
    "q": "When the president is from one party but Congress is controlled by the other, it is…",
    "choices": [
     "Divided government",
     "Gridlock",
     "Partisan model",
     "Logrolling"
    ],
    "answer": 0,
    "explain": "Divided government can lead to gridlock."
   },
   {
    "sourceId": "divided",
    "q": "Divided government can lead to…",
    "choices": [
     "Gridlock",
     "Cloture",
     "Reapportionment",
     "Redistricting"
    ],
    "answer": 0,
    "explain": "Opposing control can cause gridlock."
   },
   {
    "sourceId": "senterm",
    "q": "According to the notes, how much of the Senate is reelected every 2 years?",
    "choices": [
     "1/3",
     "All of it",
     "1/2",
     "2/3"
    ],
    "answer": 0,
    "explain": "1/3 of the Senate is reelected every 2 years, so it never all changes at once."
   },
   {
    "sourceId": "senterm",
    "q": "Why doesn't the whole Senate change at once?",
    "choices": [
     "Only 1/3 of the Senate is reelected every 2 years",
     "Senators serve for life",
     "The House chooses senators",
     "Elections happen every 10 years"
    ],
    "answer": 0,
    "explain": "Staggered terms: 1/3 every 2 years."
   },
   {
    "sourceId": "nonvote",
    "q": "How many non-voting members does each chamber have, per the notes?",
    "choices": [
     "3",
     "0",
     "100",
     "435"
    ],
    "answer": 0,
    "explain": "Both chambers have 3 non-voting members."
   },
   {
    "sourceId": "nonvote",
    "q": "Which chambers have 3 non-voting members?",
    "choices": [
     "Both the House and the Senate",
     "Only the House",
     "Only the Senate",
     "Neither chamber"
    ],
    "answer": 0,
    "explain": "Both chambers have 3 non-voting members."
   },
   {
    "sourceId": "intro",
    "q": "After a bill passes a committee vote, who introduces it onto the floor?",
    "choices": [
     "Someone who is not part of that committee",
     "The committee chair",
     "The vice president",
     "The House Rules Committee chair only"
    ],
    "answer": 0,
    "explain": "A member can't introduce a bill from their own committee."
   },
   {
    "sourceId": "intro",
    "q": "What must happen before a bill goes to the floor?",
    "choices": [
     "It must pass a vote in a committee",
     "It must be signed by the president",
     "It must survive a filibuster",
     "It must be approved by a caucus"
    ],
    "answer": 0,
    "explain": "A bill must pass a committee vote first."
   },
   {
    "sourceId": "chairs",
    "q": "Who chooses committee members and chairs?",
    "choices": [
     "The Speaker of the House and the President Pro Tempore",
     "The vice president and the whips",
     "The president",
     "The minority leaders"
    ],
    "answer": 0,
    "explain": "The Speaker and the President Pro Tempore choose them."
   },
   {
    "sourceId": "chairs",
    "q": "The Constitution lets each chamber…",
    "choices": [
     "Choose its own officers",
     "Choose the president",
     "Pick Supreme Court justices",
     "Redraw district lines"
    ],
    "answer": 0,
    "explain": "Each chamber chooses its own officers."
   },
   {
    "sourceId": "wpcause",
    "q": "What caused the War Powers Resolution of 1973?",
    "choices": [
     "How much power the Gulf of Tonkin Resolution gave the president",
     "The 17th Amendment",
     "Baker v. Carr",
     "A filibuster by Strom Thurmond"
    ],
    "answer": 0,
    "explain": "Tonkin gave LBJ almost unlimited power, so the War Powers Act limited it."
   },
   {
    "sourceId": "wpcause",
    "q": "What did the War Powers Resolution of 1973 do to presidential war power?",
    "choices": [
     "Limited it",
     "Made it unlimited",
     "Gave it to the Senate alone",
     "Removed the commander in chief title"
    ],
    "answer": 0,
    "explain": "It limited presidential war power after Tonkin."
   },
   {
    "sourceId": "conflen",
    "q": "How long can a conference committee last, per the notes?",
    "choices": [
     "From a week to about a year",
     "Exactly 48 hours",
     "Exactly 2 years",
     "Only one day"
    ],
    "answer": 0,
    "explain": "Conference committees can last a week or about a year."
   },
   {
    "sourceId": "conflen",
    "q": "A conference committee is also known as the…",
    "choices": [
     "Reconciliation committee",
     "Ranking committee",
     "Rules committee",
     "Committee of the Whole"
    ],
    "answer": 0,
    "explain": "Conference committee aka reconciliation committee."
   },
   {
    "sourceId": "conflen",
    "q": "When does a conference committee meet?",
    "choices": [
     "Only when needed",
     "Every day of the session",
     "Only during filibusters",
     "Only during the census"
    ],
    "answer": 0,
    "explain": "It can be considered permanent but only meets when needed."
   },
   {
    "sourceId": "func",
    "q": "Which is one of the 5 functions of Congress in the notes?",
    "choices": [
     "Confirmation of presidential appointments",
     "Deploying troops",
     "Receiving ambassadors",
     "Redrawing districts"
    ],
    "answer": 0,
    "explain": "The 5: oversight, overseeing the bureaucracy, confirming appointments, lawmaking, representation."
   },
   {
    "sourceId": "func",
    "q": "Which is NOT one of the 5 functions of Congress in the notes?",
    "choices": [
     "Receiving ambassadors",
     "Lawmaking",
     "Representation",
     "Overseeing the bureaucracy"
    ],
    "answer": 0,
    "explain": "Congress does not receive ambassadors."
   },
   {
    "sourceId": "cotw100",
    "q": "How many representatives must be present for the Committee of the Whole?",
    "choices": [
     "100",
     "60",
     "435",
     "218"
    ],
    "answer": 0,
    "explain": "100 representatives must be present."
   },
   {
    "sourceId": "cotw100",
    "q": "The Committee of the Whole is used by…",
    "choices": [
     "Only the House",
     "Only the Senate",
     "Both chambers jointly",
     "Only conference committees"
    ],
    "answer": 0,
    "explain": "It is only for the House."
   },
   {
    "sourceId": "filrec",
    "q": "According to class notes, who held the filibuster record of 24 h 19 min?",
    "choices": [
     "Strom Thurmond",
     "Mike Johnson",
     "JD Vance",
     "LBJ"
    ],
    "answer": 0,
    "explain": "Class notes: Strom Thurmond, 24 h 19 min (since broken)."
   },
   {
    "sourceId": "uc",
    "q": "What is unanimous consent?",
    "choices": [
     "Agreement of all senators to move a bill forward",
     "60 votes to end a filibuster",
     "A 2/3 vote to override a veto",
     "Trading votes for support"
    ],
    "answer": 0,
    "explain": "Unanimous consent = all senators agree to move forward."
   },
   {
    "sourceId": "uc",
    "q": "How many senators does it take to stop unanimous consent?",
    "choices": [
     "1",
     "60",
     "51",
     "67"
    ],
    "answer": 0,
    "explain": "Just 1 senator can stop it."
   },
   {
    "sourceId": "uc",
    "q": "All senators agreeing to move a bill forward is called…",
    "choices": [
     "Unanimous consent",
     "Cloture",
     "Logrolling",
     "Sequential referral"
    ],
    "answer": 0,
    "explain": "That is unanimous consent."
   },
   {
    "sourceId": "pct",
    "q": "About what share of the budget is mandatory spending?",
    "choices": [
     "About 60%",
     "About 38%",
     "About 2%",
     "About 90%"
    ],
    "answer": 0,
    "explain": "Mandatory ~60%, discretionary ~38%."
   },
   {
    "sourceId": "pct",
    "q": "About what share of the budget is discretionary spending?",
    "choices": [
     "About 38%",
     "About 60%",
     "About 2%",
     "About 10%"
    ],
    "answer": 0,
    "explain": "Discretionary is ~38%."
   },
   {
    "sourceId": "pct",
    "q": "What is the leftover ~2% of the budget, per the notes?",
    "choices": [
     "Miscellaneous or shifts year to year between mandatory and discretionary",
     "Military spending only",
     "Pork-barrel spending",
     "Paying senators"
    ],
    "answer": 0,
    "explain": "The ~2% is miscellaneous or shifts yearly."
   },
   {
    "sourceId": "debt",
    "q": "Paying off the national debt is what kind of spending?",
    "choices": [
     "Mandatory spending",
     "Discretionary spending",
     "Pork-barrel spending",
     "Omnibus spending"
    ],
    "answer": 0,
    "explain": "Debt payment is mandatory."
   },
   {
    "sourceId": "debt",
    "q": "Which is considered mandatory spending?",
    "choices": [
     "Paying off the federal debt",
     "Military spending",
     "Pork-barrel projects",
     "Riders"
    ],
    "answer": 0,
    "explain": "Federal debt payment is mandatory."
   },
   {
    "sourceId": "gerryill",
    "q": "When is gerrymandering illegal in a court of law?",
    "choices": [
     "When it is proven it was done intentionally",
     "Always, no matter what",
     "Never",
     "Only in the Senate"
    ],
    "answer": 0,
    "explain": "It is illegal if proven intentional (usually race or party)."
   },
   {
    "sourceId": "gerryill",
    "q": "Illegal gerrymandering is usually based on…",
    "choices": [
     "Race or party",
     "Age or citizenship",
     "Census errors",
     "Committee membership"
    ],
    "answer": 0,
    "explain": "Usually based on race or party."
   },
   {
    "sourceId": "bakeryrs",
    "q": "In Baker v. Carr, how long had Tennessee gone without redrawing its lines?",
    "choices": [
     "Almost 60 years",
     "Almost 100 years",
     "10 years",
     "2 years"
    ],
    "answer": 0,
    "explain": "Tennessee hadn't redrawn lines in almost 60 years."
   },
   {
    "sourceId": "bakeryrs",
    "q": "Who brought the Baker v. Carr issue forward?",
    "choices": [
     "Voters who weren't being represented",
     "The Speaker of the House",
     "The president",
     "The Senate majority leader"
    ],
    "answer": 0,
    "explain": "Unrepresented voters needed to do something about it."
   }
  ]
 },
 "precalc-trig-identities": {
  "notice": "⚠️ Heads up: this sheet uses the standard textbook formulas, NOT your class notes or your teacher's sheet. Check it against your teacher's version, since notation or form can differ.",
  "sections": [
   {
    "title": "Sum & Difference",
    "bullets": [
     "sin(α + β) = sin α cos β + cos α sin β",
     "sin(α − β) = sin α cos β − cos α sin β",
     "cos(α + β) = cos α cos β − sin α sin β",
     "cos(α − β) = cos α cos β + sin α sin β",
     "tan(α + β) = (tan α + tan β) / (1 − tan α tan β)",
     "tan(α − β) = (tan α − tan β) / (1 + tan α tan β)",
     "Tip: sine keeps the sign; cosine flips it; tangent has the sign on top and the opposite sign on the bottom."
    ],
    "highlight": []
   },
   {
    "title": "Double-Angle",
    "bullets": [
     "sin 2x = 2 sin x cos x",
     "cos 2x = cos²x − sin²x",
     "cos 2x = 2cos²x − 1",
     "cos 2x = 1 − 2sin²x",
     "tan 2x = 2 tan x / (1 − tan²x)",
     "Tip: cos 2x has three forms: both functions, cosine only, sine only."
    ],
    "highlight": []
   },
   {
    "title": "Half-Angle",
    "bullets": [
     "sin(x/2) = ±√((1 − cos x) / 2)",
     "cos(x/2) = ±√((1 + cos x) / 2)",
     "The ± sign depends on the quadrant of x/2.",
     "Tip: sine gets 1 − cos x, cosine gets 1 + cos x."
    ],
    "highlight": []
   }
  ],
  "flashcards": [
   {
    "front": "Sine sum formula: sin(α + β) = ?",
    "back": "sin(α + β) = sin α cos β + cos α sin β"
   },
   {
    "front": "Sine difference formula: sin(α − β) = ?",
    "back": "sin(α − β) = sin α cos β − cos α sin β"
   },
   {
    "front": "Cosine sum formula: cos(α + β) = ?",
    "back": "cos(α + β) = cos α cos β − sin α sin β"
   },
   {
    "front": "Cosine difference formula: cos(α − β) = ?",
    "back": "cos(α − β) = cos α cos β + sin α sin β"
   },
   {
    "front": "Tangent sum formula: tan(α + β) = ?",
    "back": "tan(α + β) = (tan α + tan β) / (1 − tan α tan β)"
   },
   {
    "front": "Tangent difference formula: tan(α − β) = ?",
    "back": "tan(α − β) = (tan α − tan β) / (1 + tan α tan β)"
   },
   {
    "front": "Sine double-angle: sin 2x = ?",
    "back": "sin 2x = 2 sin x cos x"
   },
   {
    "front": "Cosine double-angle (sine & cosine form): cos 2x = ?",
    "back": "cos 2x = cos²x − sin²x"
   },
   {
    "front": "Cosine double-angle (cosine-only form): cos 2x = ?",
    "back": "cos 2x = 2cos²x − 1"
   },
   {
    "front": "Cosine double-angle (sine-only form): cos 2x = ?",
    "back": "cos 2x = 1 − 2sin²x"
   },
   {
    "front": "Tangent double-angle: tan 2x = ?",
    "back": "tan 2x = 2 tan x / (1 − tan²x)"
   },
   {
    "front": "Sine half-angle: sin(x/2) = ?",
    "back": "sin(x/2) = ±√((1 − cos x) / 2)  (sign depends on the quadrant of x/2)"
   },
   {
    "front": "Cosine half-angle: cos(x/2) = ?",
    "back": "cos(x/2) = ±√((1 + cos x) / 2)  (sign depends on the quadrant of x/2)"
   }
  ],
  "quiz": [
   {
    "sourceId": "sinS-nf",
    "q": "sin(α + β) = ?",
    "choices": [
     "sin α cos β + cos α sin β",
     "sin α cos β − cos α sin β",
     "cos α cos β − sin α sin β",
     "cos α cos β + sin α sin β"
    ],
    "answer": 0,
    "explain": "Sine sum: sin α cos β + cos α sin β (sine keeps the sign)."
   },
   {
    "sourceId": "sinS-nf",
    "q": "Sum formula for sine:",
    "choices": [
     "sin(α + β) = sin α cos β + cos α sin β",
     "sin(α + β) = sin α + sin β",
     "sin(α + β) = cos α cos β + sin α sin β",
     "sin(α + β) = cos α cos β − sin α sin β"
    ],
    "answer": 0,
    "explain": "sin(α + β) = sin α cos β + cos α sin β."
   },
   {
    "sourceId": "sinS-fn",
    "q": "sin α cos β + cos α sin β = ?",
    "choices": [
     "sin(α + β)",
     "sin(α − β)",
     "cos(α + β)",
     "cos(α − β)"
    ],
    "answer": 0,
    "explain": "Mixed sin·cos terms joined by + is sin(α + β)."
   },
   {
    "sourceId": "sinS-fn",
    "q": "Which formula is this?  sin(α + β) = sin α cos β + cos α sin β",
    "choices": [
     "Sum formula for sine",
     "Difference formula for sine",
     "Sum formula for cosine",
     "Double-angle formula for sine"
    ],
    "answer": 0,
    "explain": "It expands sin(α + β), so it is the sine sum formula."
   },
   {
    "sourceId": "sinS-fill",
    "q": "sin(α + β) = sin α cos β ___",
    "choices": [
     "+ cos α sin β",
     "− cos α sin β",
     "+ sin α sin β",
     "− cos α cos β"
    ],
    "answer": 0,
    "explain": "Sine sum: sin α cos β + cos α sin β."
   },
   {
    "sourceId": "sinS-fill",
    "q": "sin(α + β) = ___ + cos α sin β",
    "choices": [
     "sin α cos β",
     "cos α cos β",
     "sin α sin β",
     "cos α sin β"
    ],
    "answer": 0,
    "explain": "Sine sum starts with sin α cos β."
   },
   {
    "sourceId": "sinD-nf",
    "q": "sin(α − β) = ?",
    "choices": [
     "sin α cos β − cos α sin β",
     "sin α cos β + cos α sin β",
     "cos α cos β + sin α sin β",
     "cos α cos β − sin α sin β"
    ],
    "answer": 0,
    "explain": "Sine difference: sin α cos β − cos α sin β (sine keeps the sign)."
   },
   {
    "sourceId": "sinD-nf",
    "q": "Difference formula for sine:",
    "choices": [
     "sin(α − β) = sin α cos β − cos α sin β",
     "sin(α − β) = sin α − sin β",
     "sin(α − β) = cos α cos β − sin α sin β",
     "sin(α − β) = sin α cos β + cos α sin β"
    ],
    "answer": 0,
    "explain": "sin(α − β) = sin α cos β − cos α sin β."
   },
   {
    "sourceId": "sinD-fn",
    "q": "sin α cos β − cos α sin β = ?",
    "choices": [
     "sin(α − β)",
     "sin(α + β)",
     "cos(α − β)",
     "cos(α + β)"
    ],
    "answer": 0,
    "explain": "Mixed sin·cos terms joined by − is sin(α − β)."
   },
   {
    "sourceId": "sinD-fn",
    "q": "Which formula is this?  sin(α − β) = sin α cos β − cos α sin β",
    "choices": [
     "Difference formula for sine",
     "Sum formula for sine",
     "Difference formula for cosine",
     "Half-angle formula for sine"
    ],
    "answer": 0,
    "explain": "It expands sin(α − β), so it is the sine difference formula."
   },
   {
    "sourceId": "sinD-fill",
    "q": "sin(α − β) = sin α cos β ___",
    "choices": [
     "− cos α sin β",
     "+ cos α sin β",
     "− sin α sin β",
     "+ sin α sin β"
    ],
    "answer": 0,
    "explain": "Sine difference: sin α cos β − cos α sin β."
   },
   {
    "sourceId": "sinD-fill",
    "q": "sin(α − β) = ___ − cos α sin β",
    "choices": [
     "sin α cos β",
     "cos α cos β",
     "sin α sin β",
     "cos α sin β"
    ],
    "answer": 0,
    "explain": "Sine difference starts with sin α cos β."
   },
   {
    "sourceId": "cosS-nf",
    "q": "cos(α + β) = ?",
    "choices": [
     "cos α cos β − sin α sin β",
     "cos α cos β + sin α sin β",
     "sin α cos β + cos α sin β",
     "sin α cos β − cos α sin β"
    ],
    "answer": 0,
    "explain": "Cosine sum: cos α cos β − sin α sin β (cosine flips the sign)."
   },
   {
    "sourceId": "cosS-nf",
    "q": "Sum formula for cosine:",
    "choices": [
     "cos(α + β) = cos α cos β − sin α sin β",
     "cos(α + β) = cos α + cos β",
     "cos(α + β) = cos α cos β + sin α sin β",
     "cos(α + β) = sin α cos β + cos α sin β"
    ],
    "answer": 0,
    "explain": "cos(α + β) = cos α cos β − sin α sin β."
   },
   {
    "sourceId": "cosS-fn",
    "q": "cos α cos β − sin α sin β = ?",
    "choices": [
     "cos(α + β)",
     "cos(α − β)",
     "sin(α + β)",
     "sin(α − β)"
    ],
    "answer": 0,
    "explain": "cos·cos − sin·sin is cos(α + β): the minus sign means a sum."
   },
   {
    "sourceId": "cosS-fn",
    "q": "Which formula is this?  cos(α + β) = cos α cos β − sin α sin β",
    "choices": [
     "Sum formula for cosine",
     "Difference formula for cosine",
     "Sum formula for sine",
     "Double-angle formula for cosine"
    ],
    "answer": 0,
    "explain": "It expands cos(α + β), so it is the cosine sum formula."
   },
   {
    "sourceId": "cosS-fill",
    "q": "cos(α + β) = cos α cos β ___",
    "choices": [
     "− sin α sin β",
     "+ sin α sin β",
     "− cos α sin β",
     "+ sin α cos β"
    ],
    "answer": 0,
    "explain": "Cosine sum: cos α cos β − sin α sin β (sign flips)."
   },
   {
    "sourceId": "cosS-fill",
    "q": "cos(α + β) = ___ − sin α sin β",
    "choices": [
     "cos α cos β",
     "sin α cos β",
     "cos α sin β",
     "sin α sin β"
    ],
    "answer": 0,
    "explain": "Cosine sum starts with cos α cos β."
   },
   {
    "sourceId": "cosD-nf",
    "q": "cos(α − β) = ?",
    "choices": [
     "cos α cos β + sin α sin β",
     "cos α cos β − sin α sin β",
     "sin α cos β − cos α sin β",
     "sin α cos β + cos α sin β"
    ],
    "answer": 0,
    "explain": "Cosine difference: cos α cos β + sin α sin β (cosine flips the sign)."
   },
   {
    "sourceId": "cosD-nf",
    "q": "Difference formula for cosine:",
    "choices": [
     "cos(α − β) = cos α cos β + sin α sin β",
     "cos(α − β) = cos α − cos β",
     "cos(α − β) = cos α cos β − sin α sin β",
     "cos(α − β) = sin α cos β − cos α sin β"
    ],
    "answer": 0,
    "explain": "cos(α − β) = cos α cos β + sin α sin β."
   },
   {
    "sourceId": "cosD-fn",
    "q": "cos α cos β + sin α sin β = ?",
    "choices": [
     "cos(α − β)",
     "cos(α + β)",
     "sin(α − β)",
     "sin(α + β)"
    ],
    "answer": 0,
    "explain": "cos·cos + sin·sin is cos(α − β): the plus sign means a difference."
   },
   {
    "sourceId": "cosD-fn",
    "q": "Which formula is this?  cos(α − β) = cos α cos β + sin α sin β",
    "choices": [
     "Difference formula for cosine",
     "Sum formula for cosine",
     "Difference formula for sine",
     "Half-angle formula for cosine"
    ],
    "answer": 0,
    "explain": "It expands cos(α − β), so it is the cosine difference formula."
   },
   {
    "sourceId": "cosD-fill",
    "q": "cos(α − β) = cos α cos β ___",
    "choices": [
     "+ sin α sin β",
     "− sin α sin β",
     "+ cos α sin β",
     "− sin α cos β"
    ],
    "answer": 0,
    "explain": "Cosine difference: cos α cos β + sin α sin β (sign flips)."
   },
   {
    "sourceId": "cosD-fill",
    "q": "cos(α − β) = ___ + sin α sin β",
    "choices": [
     "cos α cos β",
     "sin α cos β",
     "cos α sin β",
     "sin α sin β"
    ],
    "answer": 0,
    "explain": "Cosine difference starts with cos α cos β."
   },
   {
    "sourceId": "tanS-nf",
    "q": "tan(α + β) = ?",
    "choices": [
     "(tan α + tan β) / (1 − tan α tan β)",
     "(tan α − tan β) / (1 + tan α tan β)",
     "(tan α + tan β) / (1 + tan α tan β)",
     "(tan α − tan β) / (1 − tan α tan β)"
    ],
    "answer": 0,
    "explain": "Tangent sum: top keeps +, bottom is 1 − tan α tan β."
   },
   {
    "sourceId": "tanS-nf",
    "q": "Sum formula for tangent:",
    "choices": [
     "tan(α + β) = (tan α + tan β) / (1 − tan α tan β)",
     "tan(α + β) = tan α + tan β",
     "tan(α + β) = (tan α − tan β) / (1 + tan α tan β)",
     "tan(α + β) = (1 − tan α tan β) / (tan α + tan β)"
    ],
    "answer": 0,
    "explain": "tan(α + β) = (tan α + tan β) / (1 − tan α tan β)."
   },
   {
    "sourceId": "tanS-fn",
    "q": "(tan α + tan β) / (1 − tan α tan β) = ?",
    "choices": [
     "tan(α + β)",
     "tan(α − β)",
     "tan 2α",
     "cot(α + β)"
    ],
    "answer": 0,
    "explain": "+ on top, − on the bottom is tan(α + β)."
   },
   {
    "sourceId": "tanS-fn",
    "q": "Which formula is this?  tan(α + β) = (tan α + tan β) / (1 − tan α tan β)",
    "choices": [
     "Sum formula for tangent",
     "Difference formula for tangent",
     "Double-angle formula for tangent",
     "Sum formula for sine"
    ],
    "answer": 0,
    "explain": "It expands tan(α + β), so it is the tangent sum formula."
   },
   {
    "sourceId": "tanS-fill",
    "q": "tan(α + β) = (tan α + tan β) / ( ___ )",
    "choices": [
     "1 − tan α tan β",
     "1 + tan α tan β",
     "tan α tan β − 1",
     "1 − tan α − tan β"
    ],
    "answer": 0,
    "explain": "Tangent sum denominator: 1 − tan α tan β."
   },
   {
    "sourceId": "tanS-fill",
    "q": "tan(α + β) = (tan α ☐ tan β) / (1 ☐ tan α tan β). Which signs go in the boxes, in order?",
    "choices": [
     "+, −",
     "+, +",
     "−, +",
     "−, −"
    ],
    "answer": 0,
    "explain": "Sum: + on top, − on the bottom."
   },
   {
    "sourceId": "tanD-nf",
    "q": "tan(α − β) = ?",
    "choices": [
     "(tan α − tan β) / (1 + tan α tan β)",
     "(tan α + tan β) / (1 − tan α tan β)",
     "(tan α − tan β) / (1 − tan α tan β)",
     "(tan α + tan β) / (1 + tan α tan β)"
    ],
    "answer": 0,
    "explain": "Tangent difference: top has −, bottom is 1 + tan α tan β."
   },
   {
    "sourceId": "tanD-nf",
    "q": "Difference formula for tangent:",
    "choices": [
     "tan(α − β) = (tan α − tan β) / (1 + tan α tan β)",
     "tan(α − β) = tan α − tan β",
     "tan(α − β) = (tan α + tan β) / (1 − tan α tan β)",
     "tan(α − β) = (1 + tan α tan β) / (tan α − tan β)"
    ],
    "answer": 0,
    "explain": "tan(α − β) = (tan α − tan β) / (1 + tan α tan β)."
   },
   {
    "sourceId": "tanD-fn",
    "q": "(tan α − tan β) / (1 + tan α tan β) = ?",
    "choices": [
     "tan(α − β)",
     "tan(α + β)",
     "tan 2α",
     "cot(α − β)"
    ],
    "answer": 0,
    "explain": "− on top, + on the bottom is tan(α − β)."
   },
   {
    "sourceId": "tanD-fn",
    "q": "Which formula is this?  tan(α − β) = (tan α − tan β) / (1 + tan α tan β)",
    "choices": [
     "Difference formula for tangent",
     "Sum formula for tangent",
     "Double-angle formula for tangent",
     "Difference formula for sine"
    ],
    "answer": 0,
    "explain": "It expands tan(α − β), so it is the tangent difference formula."
   },
   {
    "sourceId": "tanD-fill",
    "q": "tan(α − β) = (tan α − tan β) / ( ___ )",
    "choices": [
     "1 + tan α tan β",
     "1 − tan α tan β",
     "tan α tan β − 1",
     "1 + tan α − tan β"
    ],
    "answer": 0,
    "explain": "Tangent difference denominator: 1 + tan α tan β."
   },
   {
    "sourceId": "tanD-fill",
    "q": "tan(α − β) = (tan α ☐ tan β) / (1 ☐ tan α tan β). Which signs go in the boxes, in order?",
    "choices": [
     "−, +",
     "+, −",
     "−, −",
     "+, +"
    ],
    "answer": 0,
    "explain": "Difference: − on top, + on the bottom."
   },
   {
    "sourceId": "sin2-nf",
    "q": "sin 2x = ?",
    "choices": [
     "2 sin x cos x",
     "2 sin x",
     "sin x cos x",
     "cos²x − sin²x"
    ],
    "answer": 0,
    "explain": "sin 2x = 2 sin x cos x."
   },
   {
    "sourceId": "sin2-nf",
    "q": "Double-angle formula for sine:",
    "choices": [
     "sin 2x = 2 sin x cos x",
     "sin 2x = 2 sin x",
     "sin 2x = sin²x − cos²x",
     "sin 2x = 2 tan x / (1 − tan²x)"
    ],
    "answer": 0,
    "explain": "sin 2x = 2 sin x cos x."
   },
   {
    "sourceId": "sin2-fn",
    "q": "2 sin x cos x = ?",
    "choices": [
     "sin 2x",
     "cos 2x",
     "sin²x",
     "tan 2x"
    ],
    "answer": 0,
    "explain": "2 sin x cos x is sin 2x."
   },
   {
    "sourceId": "sin2-fn",
    "q": "Which formula is this?  sin 2x = 2 sin x cos x",
    "choices": [
     "Double-angle formula for sine",
     "Double-angle formula for cosine",
     "Half-angle formula for sine",
     "Sum formula for cosine"
    ],
    "answer": 0,
    "explain": "sin 2x = 2 sin x cos x is the sine double-angle formula."
   },
   {
    "sourceId": "sin2-fill",
    "q": "sin 2x = 2 sin x ___",
    "choices": [
     "cos x",
     "sin x",
     "tan x",
     "cos 2x"
    ],
    "answer": 0,
    "explain": "sin 2x = 2 sin x cos x."
   },
   {
    "sourceId": "sin2-fill",
    "q": "sin 2x = ___ sin x cos x",
    "choices": [
     "2",
     "½",
     "4",
     "−2"
    ],
    "answer": 0,
    "explain": "The coefficient is 2: sin 2x = 2 sin x cos x."
   },
   {
    "sourceId": "cos2a-nf",
    "q": "cos 2x = ? (the form with both sine and cosine)",
    "choices": [
     "cos²x − sin²x",
     "sin²x − cos²x",
     "cos²x + sin²x",
     "2 sin x cos x"
    ],
    "answer": 0,
    "explain": "cos 2x = cos²x − sin²x (cosine squared first)."
   },
   {
    "sourceId": "cos2a-nf",
    "q": "Double-angle formula for cosine, sine-and-cosine form:",
    "choices": [
     "cos 2x = cos²x − sin²x",
     "cos 2x = sin²x − cos²x",
     "cos 2x = cos²x + sin²x",
     "cos 2x = 2 cos x sin x"
    ],
    "answer": 0,
    "explain": "cos 2x = cos²x − sin²x."
   },
   {
    "sourceId": "cos2a-fn",
    "q": "cos²x − sin²x = ?",
    "choices": [
     "cos 2x",
     "sin 2x",
     "1",
     "cos(x/2)"
    ],
    "answer": 0,
    "explain": "cos²x − sin²x is cos 2x (cos²x + sin²x would be 1)."
   },
   {
    "sourceId": "cos2a-fn",
    "q": "Which formula is this?  cos 2x = cos²x − sin²x",
    "choices": [
     "Double-angle formula for cosine",
     "Double-angle formula for sine",
     "Half-angle formula for sine",
     "Difference formula for cosine"
    ],
    "answer": 0,
    "explain": "It rewrites cos 2x, so it is a cosine double-angle form."
   },
   {
    "sourceId": "cos2a-fill",
    "q": "cos 2x = cos²x ___",
    "choices": [
     "− sin²x",
     "+ sin²x",
     "− 2sin²x",
     "− sin x"
    ],
    "answer": 0,
    "explain": "cos 2x = cos²x − sin²x."
   },
   {
    "sourceId": "cos2a-fill",
    "q": "cos 2x = ___ − sin²x",
    "choices": [
     "cos²x",
     "2cos²x",
     "1",
     "cos x"
    ],
    "answer": 0,
    "explain": "cos 2x = cos²x − sin²x."
   },
   {
    "sourceId": "cos2b-nf",
    "q": "cos 2x = ? (the cosine-only form)",
    "choices": [
     "2cos²x − 1",
     "1 − 2cos²x",
     "2cos²x + 1",
     "cos²x − 1"
    ],
    "answer": 0,
    "explain": "Cosine-only form: cos 2x = 2cos²x − 1."
   },
   {
    "sourceId": "cos2b-nf",
    "q": "Double-angle formula for cosine, written with cosine only:",
    "choices": [
     "cos 2x = 2cos²x − 1",
     "cos 2x = 1 − 2cos²x",
     "cos 2x = 2cos x − 1",
     "cos 2x = 2cos²x + 1"
    ],
    "answer": 0,
    "explain": "cos 2x = 2cos²x − 1."
   },
   {
    "sourceId": "cos2b-fn",
    "q": "2cos²x − 1 = ?",
    "choices": [
     "cos 2x",
     "sin 2x",
     "cos(x/2)",
     "tan 2x"
    ],
    "answer": 0,
    "explain": "2cos²x − 1 is cos 2x."
   },
   {
    "sourceId": "cos2b-fn",
    "q": "Which formula is this?  cos 2x = 2cos²x − 1",
    "choices": [
     "Double-angle formula for cosine",
     "Double-angle formula for sine",
     "Half-angle formula for sine",
     "Sum formula for tangent"
    ],
    "answer": 0,
    "explain": "It rewrites cos 2x, so it is a cosine double-angle form."
   },
   {
    "sourceId": "cos2b-fill",
    "q": "cos 2x = 2cos²x ___",
    "choices": [
     "− 1",
     "+ 1",
     "− 2",
     "− sin²x"
    ],
    "answer": 0,
    "explain": "cos 2x = 2cos²x − 1."
   },
   {
    "sourceId": "cos2b-fill",
    "q": "cos 2x = ___ − 1",
    "choices": [
     "2cos²x",
     "2sin²x",
     "cos²x",
     "2cos x"
    ],
    "answer": 0,
    "explain": "cos 2x = 2cos²x − 1."
   },
   {
    "sourceId": "cos2c-nf",
    "q": "cos 2x = ? (the sine-only form)",
    "choices": [
     "1 − 2sin²x",
     "2sin²x − 1",
     "1 + 2sin²x",
     "1 − sin²x"
    ],
    "answer": 0,
    "explain": "Sine-only form: cos 2x = 1 − 2sin²x."
   },
   {
    "sourceId": "cos2c-nf",
    "q": "Double-angle formula for cosine, written with sine only:",
    "choices": [
     "cos 2x = 1 − 2sin²x",
     "cos 2x = 2sin²x − 1",
     "cos 2x = 1 − 2sin x",
     "cos 2x = 1 + 2sin²x"
    ],
    "answer": 0,
    "explain": "cos 2x = 1 − 2sin²x."
   },
   {
    "sourceId": "cos2c-fn",
    "q": "1 − 2sin²x = ?",
    "choices": [
     "cos 2x",
     "sin 2x",
     "cos²x",
     "tan 2x"
    ],
    "answer": 0,
    "explain": "1 − 2sin²x is cos 2x (1 − sin²x would be cos²x)."
   },
   {
    "sourceId": "cos2c-fn",
    "q": "Which formula is this?  cos 2x = 1 − 2sin²x",
    "choices": [
     "Double-angle formula for cosine",
     "Double-angle formula for sine",
     "Half-angle formula for sine",
     "Difference formula for sine"
    ],
    "answer": 0,
    "explain": "It rewrites cos 2x, so it is a cosine double-angle form."
   },
   {
    "sourceId": "cos2c-fill",
    "q": "cos 2x = 1 − ___",
    "choices": [
     "2sin²x",
     "2cos²x",
     "sin²x",
     "2sin x"
    ],
    "answer": 0,
    "explain": "cos 2x = 1 − 2sin²x."
   },
   {
    "sourceId": "cos2c-fill",
    "q": "cos 2x = ___ − 2sin²x",
    "choices": [
     "1",
     "2",
     "cos²x",
     "−1"
    ],
    "answer": 0,
    "explain": "cos 2x = 1 − 2sin²x."
   },
   {
    "sourceId": "cos2not",
    "q": "Which is NOT a form of cos 2x?",
    "choices": [
     "2 sin x cos x",
     "cos²x − sin²x",
     "2cos²x − 1",
     "1 − 2sin²x"
    ],
    "answer": 0,
    "explain": "2 sin x cos x is sin 2x; the other three are the cos 2x forms."
   },
   {
    "sourceId": "cos2not",
    "q": "Which is NOT a form of cos 2x?",
    "choices": [
     "1 − 2cos²x",
     "cos²x − sin²x",
     "2cos²x − 1",
     "1 − 2sin²x"
    ],
    "answer": 0,
    "explain": "1 − 2cos²x has the signs backwards; the cos-only form is 2cos²x − 1."
   },
   {
    "sourceId": "cos2not",
    "q": "Which is NOT a form of cos 2x?",
    "choices": [
     "sin²x − cos²x",
     "cos²x − sin²x",
     "2cos²x − 1",
     "1 − 2sin²x"
    ],
    "answer": 0,
    "explain": "sin²x − cos²x is backwards; the right form is cos²x − sin²x."
   },
   {
    "sourceId": "tan2-nf",
    "q": "tan 2x = ?",
    "choices": [
     "2 tan x / (1 − tan²x)",
     "2 tan x / (1 + tan²x)",
     "2 tan x",
     "(1 − tan²x) / (2 tan x)"
    ],
    "answer": 0,
    "explain": "tan 2x = 2 tan x / (1 − tan²x)."
   },
   {
    "sourceId": "tan2-nf",
    "q": "Double-angle formula for tangent:",
    "choices": [
     "tan 2x = 2 tan x / (1 − tan²x)",
     "tan 2x = 2 tan x",
     "tan 2x = 2 tan x / (1 + tan²x)",
     "tan 2x = tan²x / (1 − 2 tan x)"
    ],
    "answer": 0,
    "explain": "tan 2x = 2 tan x / (1 − tan²x)."
   },
   {
    "sourceId": "tan2-fn",
    "q": "2 tan x / (1 − tan²x) = ?",
    "choices": [
     "tan 2x",
     "sin 2x",
     "tan²x",
     "cot 2x"
    ],
    "answer": 0,
    "explain": "2 tan x over 1 − tan²x is tan 2x."
   },
   {
    "sourceId": "tan2-fn",
    "q": "Which formula is this?  tan 2x = 2 tan x / (1 − tan²x)",
    "choices": [
     "Double-angle formula for tangent",
     "Sum formula for tangent",
     "Double-angle formula for sine",
     "Half-angle formula for cosine"
    ],
    "answer": 0,
    "explain": "It rewrites tan 2x, so it is the tangent double-angle formula."
   },
   {
    "sourceId": "tan2-fill",
    "q": "tan 2x = 2 tan x / ( ___ )",
    "choices": [
     "1 − tan²x",
     "1 + tan²x",
     "tan²x − 1",
     "1 − 2 tan x"
    ],
    "answer": 0,
    "explain": "tan 2x = 2 tan x / (1 − tan²x)."
   },
   {
    "sourceId": "tan2-fill",
    "q": "tan 2x = ___ / (1 − tan²x)",
    "choices": [
     "2 tan x",
     "tan x",
     "2 tan²x",
     "tan 2x"
    ],
    "answer": 0,
    "explain": "tan 2x = 2 tan x / (1 − tan²x)."
   },
   {
    "sourceId": "sinH-nf",
    "q": "sin(x/2) = ?",
    "choices": [
     "±√((1 − cos x) / 2)",
     "±√((1 + cos x) / 2)",
     "±√((1 − sin x) / 2)",
     "±(1 − cos x) / 2"
    ],
    "answer": 0,
    "explain": "sin(x/2) = ±√((1 − cos x) / 2): sine gets the minus."
   },
   {
    "sourceId": "sinH-nf",
    "q": "Half-angle formula for sine:",
    "choices": [
     "sin(x/2) = ±√((1 − cos x) / 2)",
     "sin(x/2) = ±√((1 + cos x) / 2)",
     "sin(x/2) = ½ sin x",
     "sin(x/2) = ±√(1 − cos x)"
    ],
    "answer": 0,
    "explain": "sin(x/2) = ±√((1 − cos x) / 2)."
   },
   {
    "sourceId": "sinH-fn",
    "q": "±√((1 − cos x) / 2) = ?",
    "choices": [
     "sin(x/2)",
     "cos(x/2)",
     "sin 2x",
     "cos 2x"
    ],
    "answer": 0,
    "explain": "1 − cos x under the root is sin(x/2)."
   },
   {
    "sourceId": "sinH-fn",
    "q": "Which formula is this?  sin(x/2) = ±√((1 − cos x) / 2)",
    "choices": [
     "Half-angle formula for sine",
     "Half-angle formula for cosine",
     "Double-angle formula for sine",
     "Difference formula for sine"
    ],
    "answer": 0,
    "explain": "It gives sin(x/2), so it is the sine half-angle formula."
   },
   {
    "sourceId": "sinH-fill",
    "q": "sin(x/2) = ±√(( ___ ) / 2)",
    "choices": [
     "1 − cos x",
     "1 + cos x",
     "1 − sin x",
     "cos x − 1"
    ],
    "answer": 0,
    "explain": "sin(x/2) = ±√((1 − cos x) / 2)."
   },
   {
    "sourceId": "sinH-fill",
    "q": "sin(x/2) = ___ √((1 − cos x) / 2)",
    "choices": [
     "±",
     "+ only",
     "− only",
     "½"
    ],
    "answer": 0,
    "explain": "Half-angle formulas have ±; pick the sign from the quadrant of x/2."
   },
   {
    "sourceId": "cosH-nf",
    "q": "cos(x/2) = ?",
    "choices": [
     "±√((1 + cos x) / 2)",
     "±√((1 − cos x) / 2)",
     "±√((1 + sin x) / 2)",
     "±(1 + cos x) / 2"
    ],
    "answer": 0,
    "explain": "cos(x/2) = ±√((1 + cos x) / 2): cosine gets the plus."
   },
   {
    "sourceId": "cosH-nf",
    "q": "Half-angle formula for cosine:",
    "choices": [
     "cos(x/2) = ±√((1 + cos x) / 2)",
     "cos(x/2) = ±√((1 − cos x) / 2)",
     "cos(x/2) = ½ cos x",
     "cos(x/2) = ±√(1 + cos x)"
    ],
    "answer": 0,
    "explain": "cos(x/2) = ±√((1 + cos x) / 2)."
   },
   {
    "sourceId": "cosH-fn",
    "q": "±√((1 + cos x) / 2) = ?",
    "choices": [
     "cos(x/2)",
     "sin(x/2)",
     "cos 2x",
     "sin 2x"
    ],
    "answer": 0,
    "explain": "1 + cos x under the root is cos(x/2)."
   },
   {
    "sourceId": "cosH-fn",
    "q": "Which formula is this?  cos(x/2) = ±√((1 + cos x) / 2)",
    "choices": [
     "Half-angle formula for cosine",
     "Half-angle formula for sine",
     "Double-angle formula for sine",
     "Sum formula for cosine"
    ],
    "answer": 0,
    "explain": "It gives cos(x/2), so it is the cosine half-angle formula."
   },
   {
    "sourceId": "cosH-fill",
    "q": "cos(x/2) = ±√(( ___ ) / 2)",
    "choices": [
     "1 + cos x",
     "1 − cos x",
     "1 + sin x",
     "cos x − 1"
    ],
    "answer": 0,
    "explain": "cos(x/2) = ±√((1 + cos x) / 2)."
   },
   {
    "sourceId": "cosH-fill",
    "q": "cos(x/2) = ±√((1 + cos x) / ___ )",
    "choices": [
     "2",
     "4",
     "x",
     "cos x"
    ],
    "answer": 0,
    "explain": "cos(x/2) = ±√((1 + cos x) / 2)."
   },
   {
    "sourceId": "halfsign",
    "q": "In the half-angle formulas, how do you choose + or − ?",
    "choices": [
     "By the quadrant of x/2",
     "By the quadrant of x",
     "By whether x is positive or negative",
     "You always keep both answers"
    ],
    "answer": 0,
    "explain": "The sign depends on the quadrant where x/2 lands."
   },
   {
    "sourceId": "halfsign",
    "q": "If x/2 is in Quadrant II, sin(x/2) is…",
    "choices": [
     "Positive (+)",
     "Negative (−)",
     "Either sign",
     "Undefined"
    ],
    "answer": 0,
    "explain": "Sine is positive in Quadrant II, so use +."
   },
   {
    "sourceId": "halfsign",
    "q": "If x/2 is in Quadrant III, cos(x/2) is…",
    "choices": [
     "Negative (−)",
     "Positive (+)",
     "Either sign",
     "Undefined"
    ],
    "answer": 0,
    "explain": "Cosine is negative in Quadrant III, so use −."
   }
  ]
 },
 "apgov-u5-presidency": {
  "notice": "⚠️ Chapter 5 notes: built from your AMSCO worksheet and your two notebook pages. Terms you highlighted in your notebook show as \"★ Likely on test\". A few worksheet answers are still unreadable (see \"Still not included\" at the end of the guide). Federalist No. 70 is the one exception: it is added from the essay's own text (not your notes), and those four guide sections are marked with an orange banner. Its quiz explanations start with \"Fed 70:\". Everything else comes only from your notes. Check it against your own sheets.",
  "sections": [
   {
    "title": "Essential Questions & Checkpoint Tip",
    "bullets": [
     "1. How can a president implement a policy agenda?",
     "2. How could the president's agenda contribute to confrontations with Congress?",
     "3. How have presidents interpreted and explained their use of formal and informal powers?",
     "4. How has communication technology changed the president's relationship with the American people and other branches?",
     "Chapter 5 Checkpoint tip: use process of elimination with an internal monologue, and make sure you can verbally justify why the correct answer is correct and the incorrect options are incorrect."
    ],
    "highlight": []
   },
   {
    "title": "2.4 Roles & Powers: Policy Agenda, Framers, Article II",
    "bullets": [
     "A. Framers' Vision: the framers wanted a single executive for clear leadership and accountability.",
     "B. Article II: the president must be a natural-born citizen and a U.S. resident for 14 years. (The age requirement and the list of powers are not readable; check your sheet.)",
     "C. Formal powers are written in the Constitution. Examples from her notes: power to appoint judges, issue pardons, veto or approve bills."
    ],
    "highlight": [
     "Policy agenda: a set of issues significant to people involved in policymaking with the president.",
     "Formal powers: powers stated in the Constitution (appoint judges, issue pardons, veto/approve bills).",
     "Power of the sword: the president has the \"power of the sword\" (highlighted, no explanation in her notes)."
    ]
   },
   {
    "title": "2.4 Chief Legislator & the Veto",
    "bullets": [
     "D. Chief Legislator: the president can't introduce bills directly but can recommend laws and pressure Congress.",
     "Examples: State of the Union, bargaining and persuasion, threatening a veto.",
     "Congressional override: if 2/3 of Congress votes to override the president's veto, the law is put in place.",
     "Line-item veto: the president could veto or remove a certain line of a bill. It is not allowed anymore (but presidents want it back); the Supreme Court struck down the 1996 law that granted it."
    ],
    "highlight": [
     "Chief legislator: the president may recommend to Congress if necessary.",
     "Veto: the final stamp of approval or rejection.",
     "Pocket veto: Congress is not in session and gets no response from the president, so the bill just dies. It is a formal power."
    ]
   },
   {
    "title": "2.4 Commander in Chief & Chief Diplomat",
    "bullets": [
     "G. Commander in Chief: the president commands the military, but must have congressional approval to wage war (Congress declares war).",
     "Presidents claim \"in self-defense\" lets them use force to respond to immediate threats.",
     "By the Constitution, the Senate deals with treaties only (the House is not involved). The House has basically no power in foreign policy except voting on war.",
     "Executive agreements: a \"contract\" between 2 heads of state; they ensure security, speed things up, and avoid clashes with senators.",
     "Executive agreements cannot violate prior treaties or Congressional Acts, are only binding while the current president is in office, and can cause conflicts because members of Congress may not agree.",
     "Kennedy used an executive agreement to help end the Cuban Missile Crisis."
    ],
    "highlight": [
     "Commander in chief: commands the military, but needs congressional approval to wage war.",
     "Chief diplomat: handles foreign affairs.",
     "Executive agreement: doesn't require Senate approval, so it is easier to obtain.",
     "Treaty: requires a 2/3 vote by the Senate, so it is harder to obtain.",
     "Executive agreements: a \"contract\" between 2 heads of state (highlighted again in her notes)."
    ]
   },
   {
    "title": "2.4 Panama Canal, Chief Executive & Executive Orders",
    "bullets": [
     "I. Panama Canal: Theodore Roosevelt used \"gunboat diplomacy\" to gain control of the Canal Zone.",
     "Jimmy Carter supported returning the canal to Panama because he believed it was fair and improved relations.",
     "As chief executive, the president oversees all federal agencies, appoints directors, creates policies, and appoints federal and Supreme Court judges. He acts like a CEO of a corporation.",
     "J. Executive orders direct the executive branch but cannot violate laws or the Constitution."
    ],
    "highlight": [
     "Executive order: a presidential directive that has the force of a law. It is temporary (only during his or her time in office). Example: EO 9066 (Japanese internment camps).",
     "Executive orders can't alter the tax code, redesign currency, or make new interstate commerce laws, and can't overstep into Congress' territory (informal power)."
    ]
   },
   {
    "title": "2.4 cont'd Informal Powers of the President",
    "bullets": [
     "Signing statement: HATED by Congress, seen as stepping into \"their territory.\" It is sometimes seen as violating the separation of powers (this is why critics say it violates the lawmaking design).",
     "Signing statements are sometimes used to express discontent with a bill instead of vetoing it, so that Congress can't override the veto.",
     "Executive privilege: claimed as necessary by past presidents because they do not need to make public what they have talked about with their advisors.",
     "On the worksheet: executive privilege protects some presidential information but is not absolute (U.S. v. Nixon)."
    ],
    "highlight": [
     "Informal powers of the president (her notes bracket signing statement and executive privilege together).",
     "Signing statement: the president's commentary when signing a bill into law; he puts in writing his interpretation of the bill and how he plans to enforce it.",
     "Executive privilege: the right to withhold information or decision-making from another branch, especially Congress."
    ]
   },
   {
    "title": "2.5 Checks on the Presidency: Team, VP, Cabinet (pp. 200–209)",
    "bullets": [
     "Congress checks the president by overriding vetoes, controlling spending, confirming appointments, and impeachment.",
     "A. The President's Team: the president appoints officials, while the Senate confirms many of them.",
     "Cabinet heads, ambassadors, and federal and Supreme Court judges must be approved by the Senate. Judges are heavily contested because they are lifetime appointments.",
     "B. The Vice President: presides over the Senate and replaces the president if necessary.",
     "The VP can have a lot of power or very little, and the job title is not super concrete.",
     "C. Cabinet & Bureaucracy: Cabinet secretaries lead departments and help carry out presidential policies.",
     "The Secretary of Defense serves the president, not the military, and must be confirmed by the Senate.",
     "The State Department handles foreign affairs, while the Defense Department handles the military.",
     "Federal agencies carry out laws and government programs."
    ],
    "highlight": [
     "Advice and consent: the Senate's confirmation or rejection of appointments.",
     "Vice president: president of the Senate, second in line to the president."
    ]
   },
   {
    "title": "2.5 Immediate Staff, Other Branches, Checks",
    "bullets": [
     "D. Immediate Staff: the Executive Office of the President (EOP, aka the West Wing) provides advice and support to the president.",
     "No one on the White House staff has to be confirmed by the Senate, and they don't even have to have experience.",
     "White House staff usually have a closer relationship with the president than Cabinet secretaries.",
     "The president seeks the chief of staff's opinions on many issues.",
     "E. Interactions with Other Branches: conflict can occur because the president needs Congress to provide funding. The president should have a good relationship with Congress so his bills can pass and he can avoid gridlock.",
     "F. Checks on Presidential Powers: Congress and the courts check the president, while inherent powers are powers claimed as necessary."
    ],
    "highlight": [
     "Chief of staff: makes sure the White House staff runs smoothly (also manages the White House and controls access to the president)."
    ]
   },
   {
    "title": "2.5 Senate & Appointees, Removal, Courts",
    "bullets": [
     "G. The Senate confirms many presidential appointees.",
     "A recess appointee serves as a replacement until the Senate reconvenes and votes on a new official.",
     "John Tower faced concerns about his conduct, while Betsy DeVos faced opposition over her education views and qualifications.",
     "H. Removal: presidents generally have the power to remove executive officials; the Supreme Court says some limits exist.",
     "I. Judicial Interactions: courts can review presidential actions for legality and constitutionality.",
     "Judicial appointments matter because judges have life terms."
    ],
    "highlight": [
     "Recess appointment: appointing someone while Congress isn't in session."
    ]
   },
   {
    "title": "2.6 Expansion of Presidential Power (pp. 210–217)",
    "bullets": [
     "The presidency grew stronger because of wars, crises, technology, and government growth.",
     "A. An Enhanced Presidency: wars, crises, and technology have increased presidential power.",
     "B. Interpretation of Power: Washington established precedents like creating a cabinet.",
     "The \"imperial presidency\" (characterized by historian Arthur Schlesinger Jr.) is a very powerful presidency.",
     "C. Personality & Popularity: Andrew Jackson used his popularity and veto power to expand presidential influence.",
     "D. National Crisis: Lincoln suspended habeas corpus and took emergency actions during the Civil War.",
     "E. On the World Stage: Theodore Roosevelt and Woodrow Wilson expanded presidential involvement in foreign affairs.",
     "F. The Turning Point: FDR expanded government through the New Deal and WWII leadership.",
     "FDR's court-packing plan would have added Supreme Court justices.",
     "The 22nd Amendment limits presidents to 2 elected terms.",
     "G. Contemporary Expansion: the Gulf of Tonkin Resolution gave LBJ broad authority in Vietnam.",
     "The War Powers Act limits presidential military action and requires congressional notification.",
     "Trump declared a border emergency and redirected funds toward a border wall."
    ],
    "highlight": []
   },
   {
    "title": "2.7 Presidential Communication (pp. 218–223)",
    "bullets": [
     "Technology allows presidents to communicate directly and quickly with Americans.",
     "A. Communicator in Chief: communication helps presidents gain public support for their policies.",
     "B. Relationship with the Press: the bully pulpit is the president's ability to influence public opinion (Theodore Roosevelt on the worksheet).",
     "FDR used fireside chats to explain his policies.",
     "C. State of the Union: informs Congress about the country's condition and priorities.",
     "Woodrow Wilson delivered it in person, making it a stronger political tool.",
     "D. Communications Staff: the press secretary communicates the administration's views to the media.",
     "George W. Bush's administration used controlled media access to influence coverage.",
     "E. Modern Technology & a Social Media President: Obama used social media and digital platforms to reach Americans.",
     "Obama's team used photos and digital content to shape his public image.",
     "Trump used Twitter to communicate directly and immediately with the public."
    ],
    "highlight": []
   },
   {
    "title": "Federalist No. 70 (1/4): Energy in the Executive",
    "bullets": [
     "Title: “The Executive Department Further Considered.” Written by Hamilton (signed Publius), March 18, 1788, “To the People of the State of New York.”",
     "Hamilton starts by rejecting the idea that a vigorous Executive is inconsistent with republican government. He hopes that idea is “destitute of foundation.”",
     "Energy in the Executive is essential to: protecting the community against foreign attacks; the steady administration of the laws; protecting property against high-handed combinations that interrupt justice; and securing liberty against ambition, faction, and anarchy.",
     "Rome example: Rome often had to take refuge in the absolute power of a single man, the Dictator, against ambitious individuals, seditions, and foreign enemies.",
     "A feeble Executive means a feeble execution of the government. A feeble execution is a bad execution, and a government ill executed is, in practice, a bad government.",
     "Hamilton's three questions: (1) What ingredients make up energy? (2) How far can they combine with the ingredients of safety? (3) How far does that combination describe the plan reported by the convention?",
     "In this essay Hamilton only lists duration, adequate provision for support, competent powers, and dependence on the people. The essay itself spends its time on unity and on responsibility."
    ],
    "highlight": [
     "Energy in the Executive is “a leading character in the definition of good government.”",
     "The four ingredients of energy: unity, duration, an adequate provision for its support, and competent powers.",
     "The two ingredients of safety in the republican sense: a due dependence on the people and a due responsibility."
    ],
    "banner": "📜 This section comes from the text of Federalist No. 70, not from Reese's notes."
   },
   {
    "title": "Federalist No. 70 (2/4): Unity vs. Plurality",
    "bullets": [
     "Celebrated statesmen favored a single Executive and a numerous legislature. They saw energy as most applicable to power in a single hand, and the legislature as best for deliberation and wisdom.",
     "Decision, activity, secrecy, and despatch (speed) mark one man's proceedings more than any greater number's. As the number grows, these qualities shrink.",
     "Example of two equal magistrates: the two Consuls of Rome. Example of one man controlled by counsellors: the constitutions of several States.",
     "Hamilton says (“if I recollect right”) that New York and New Jersey are the only States that gave executive authority wholly to single men.",
     "The votaries of an executive council are the most numerous. The objections to both plural methods are similar, so he examines them together.",
     "Experience of other nations: it teaches us not to be enamoured of plurality. The Achaeans tried two Praetors and abolished one. Rome had many mischiefs from dissensions between the Consuls and between the military Tribunes.",
     "Why Rome's dissensions weren't worse: the Consuls were usually patricians, united by defending their order's privileges, and they divided the administration by lot (one at Rome, one in the distant provinces).",
     "Using reason and good sense, Hamilton finds much greater cause to reject plurality than to approve it."
    ],
    "highlight": [
     "Unity is conducive to energy: decision, activity, secrecy, and despatch.",
     "Unity can be destroyed two ways: (1) two or more magistrates of equal dignity and authority, or (2) one man controlled by counsellors.",
     "Hamilton rejects plurality in the Executive “under any modification whatever.”"
    ],
    "banner": "📜 This section comes from the text of Federalist No. 70, not from Reese's notes."
   },
   {
    "title": "Federalist No. 70 (3/4): Dissension and Councils",
    "bullets": [
     "Where two or more people share an enterprise, there is danger of differing opinions. With equal dignity and authority, there is danger of personal emulation and animosity, and bitter dissensions.",
     "Dissensions lessen respectability, weaken authority, and distract plans. In an emergency they could block important measures and split the community into violent, irreconcilable factions.",
     "Men often oppose a thing because they had no part in planning it or dislike its planners. If consulted and they disapprove, opposition becomes “an indispensable duty of self-love.” Society's interests get sacrificed to “vanity,” “conceit,” and “obstinacy.”",
     "In the legislature, differences promote deliberation and circumspection and check the majority's excesses. There, promptitude of decision is oftener an evil than a benefit. So dissensions must be accepted there.",
     "In the Executive, dissension is “pure and unmixed.” It weakens vigor and expedition from the first step to the last, with no counterbalancing good.",
     "A council whose agreement is required: Hamilton says his objections apply with considerable weight (principal weight applies to equal magistrates). An artful cabal could distract and enervate (weaken) the administration. Even without one, a diversity of views gives “habitual feebleness and dilatoriness” (a habit of delay)."
    ],
    "highlight": [
     "Dissensions are tolerable in the legislature but unnecessary and unwise in the Executive: they weaken vigor and expedition with no balancing good.",
     "In war, the energy of the Executive is “the bulwark of the national security.”"
    ],
    "banner": "📜 This section comes from the text of Federalist No. 70, not from Reese's notes."
   },
   {
    "title": "Federalist No. 70 (4/4): Responsibility and the Case Against a Council",
    "bullets": [
     "Plurality tends to conceal faults and destroy responsibility. Responsibility is of two kinds: censure (public blame) and punishment. Censure is more important, especially in an elective office.",
     "In a plural executive it is often impossible to tell who deserves the blame. It gets shifted around, with excuses like “I was overruled by my council.” Few will take the trouble to look closely, and collusion makes things ambiguous.",
     "New York's governor has a council only for appointing to offices. Scandalous appointments were made; the governor blamed the council and the council blamed his nomination. Hamilton gives no names “in tenderness to individuals.”",
     "Plurality deprives the people of two greatest securities: (1) the restraints of public opinion, and (2) the chance to discover misconduct so a person can be removed or punished.",
     "England: the king is a perpetual magistrate, unaccountable, and his person is sacred. So a council responsible for its advice makes sense there, though he can disregard it. In a republic every magistrate should be personally responsible, and a council would destroy or greatly diminish the Chief Magistrate's responsibility.",
     "The council idea comes from “republican jealousy,” the maxim that power is safer in a number of men than one. Hamilton disagrees and agrees with the writer (Junius called him “deep, solid, and ingenious”) that the executive power is more easily confined when it is ONE. The people then have a single object for their jealousy and watchfulness.",
     "Security from numbers is unattainable: numbers must be great enough to make combination hard, or they are a danger. A small group easily combined by an artful leader is more liable to abuse, and more dangerous when abused, than one man, who is more narrowly watched and more readily suspected. The Decemvirs of Rome (the name denotes their number) were more to be dreaded than any one of them. A council of six to a dozen is still easy to combine.",
     "Expense: the salaries of council members, drawn from their homes to the seat of government, would be too serious a cost for an object of “equivocal utility.”",
     "Closing: before the Constitution, Hamilton rarely met an intelligent man from any State who didn't admit that the UNITY of New York's executive was one of the best features of its constitution."
    ],
    "highlight": [
     "Plurality tends to conceal faults and destroy responsibility. Responsibility is of two kinds: censure and punishment (censure is more important).",
     "“The executive power is more easily confined when it is ONE.”",
     "A council to a responsible magistrate is “a clog upon his good intentions,” often the “instruments and accomplices of his bad,” and “almost always a cloak to his faults.”",
     "In a republic every magistrate ought to be personally responsible; a council would destroy or greatly diminish the Chief Magistrate's responsibility."
    ],
    "banner": "📜 This section comes from the text of Federalist No. 70, not from Reese's notes."
   },
   {
    "title": "Still not included (couldn't read or not in the photos)",
    "bullets": [
     "2.4 E. Veto worksheet answers (presidential veto, veto override, pocket veto): your notebook covers these ideas, but the worksheet answers themselves were not readable.",
     "2.4 A. Framers: the end of the second sentence. 2.4 B. Article II: the age requirement and the list of powers.",
     "2.4 F. Line-Item Veto: the exact reason the Court struck it down is not in your notes.",
     "2.4 C: what informal powers come from (your notebook only lists signing statement and executive privilege).",
     "Chapter 5 Checkpoint answer table (1–3).",
     "One photo (image3) did not come through in the email."
    ],
    "highlight": []
   }
  ],
  "flashcards": [
   {
    "front": "A set of issues significant to people involved in policymaking with the president",
    "back": "Policy agenda"
   },
   {
    "front": "Powers stated in the Constitution (appoint judges, issue pardons, veto/approve bills)",
    "back": "Formal powers"
   },
   {
    "front": "Powers claimed as necessary",
    "back": "Inherent powers"
   },
   {
    "front": "The president has the \"power of the ___\" (highlighted in her notes)",
    "back": "Sword"
   },
   {
    "front": "Why the framers created a single executive: clear leadership and ___",
    "back": "Accountability"
   },
   {
    "front": "The role in which the president recommends laws and pressures Congress (State of the Union, bargaining, veto threats)",
    "back": "Chief legislator"
   },
   {
    "front": "The final stamp of approval or rejection of a bill",
    "back": "Veto"
   },
   {
    "front": "If 2/3 of Congress votes this, the law is put in place despite the veto",
    "back": "Congressional override"
   },
   {
    "front": "Congress is not in session, gets no response from the president, and the bill just dies",
    "back": "Pocket veto"
   },
   {
    "front": "The president could veto or remove a certain line of a bill (not allowed anymore)",
    "back": "Line-item veto"
   },
   {
    "front": "The role in which the president commands the military (needs congressional approval to wage war)",
    "back": "Commander in chief"
   },
   {
    "front": "The role in which the president handles foreign affairs",
    "back": "Chief diplomat"
   },
   {
    "front": "Needs a 2/3 Senate vote; harder to obtain",
    "back": "Treaty"
   },
   {
    "front": "Doesn't need Senate approval; easier to obtain; Kennedy used one in the Cuban Missile Crisis",
    "back": "Executive agreement"
   },
   {
    "front": "A \"contract\" between 2 heads of state that is only binding while the current president is in office",
    "back": "Executive agreement"
   },
   {
    "front": "Theodore Roosevelt's approach to gain control of the Canal Zone",
    "back": "Gunboat diplomacy"
   },
   {
    "front": "The president oversees all federal agencies and acts like a CEO of a corporation",
    "back": "Chief executive"
   },
   {
    "front": "A presidential directive that has the force of a law (temporary; EO 9066 is an example)",
    "back": "Executive order"
   },
   {
    "front": "The executive order about Japanese internment camps",
    "back": "EO 9066"
   },
   {
    "front": "Her notes bracket signing statement and executive privilege under these powers",
    "back": "Informal powers of the president"
   },
   {
    "front": "The president's commentary when signing a bill, with his interpretation of it (HATED by Congress)",
    "back": "Signing statement"
   },
   {
    "front": "The right to withhold information or decision-making from another branch, especially Congress",
    "back": "Executive privilege"
   },
   {
    "front": "The Senate's confirmation or rejection of appointments",
    "back": "Advice and consent"
   },
   {
    "front": "The president appoints officials; this body confirms many of them",
    "back": "The Senate"
   },
   {
    "front": "President of the Senate and second in line to the president",
    "back": "Vice president"
   },
   {
    "front": "Serves the president, not the military; must be confirmed by the Senate",
    "back": "Secretary of Defense"
   },
   {
    "front": "Lead departments and help carry out presidential policies",
    "back": "Cabinet secretaries"
   },
   {
    "front": "Handles foreign affairs",
    "back": "State Department"
   },
   {
    "front": "Handles the military",
    "back": "Defense Department"
   },
   {
    "front": "Carry out laws and government programs",
    "back": "Federal agencies"
   },
   {
    "front": "Provides advice and support to the president (aka the West Wing)",
    "back": "Executive Office of the President (EOP)"
   },
   {
    "front": "Makes sure the White House staff runs smoothly and controls access to the president",
    "back": "Chief of staff"
   },
   {
    "front": "Appointing someone while Congress isn't in session; serves until the Senate reconvenes and votes",
    "back": "Recess appointment"
   },
   {
    "front": "The president's power to remove executive officials (some limits exist)",
    "back": "Removal power"
   },
   {
    "front": "Judges have these, which is why judicial appointments matter",
    "back": "Life terms"
   },
   {
    "front": "A very powerful presidency (term used by Arthur Schlesinger Jr.)",
    "back": "Imperial presidency"
   },
   {
    "front": "Lincoln suspended this during the Civil War",
    "back": "Habeas corpus"
   },
   {
    "front": "FDR's plan that would have added Supreme Court justices",
    "back": "Court-packing plan"
   },
   {
    "front": "Limits presidents to 2 elected terms",
    "back": "22nd Amendment"
   },
   {
    "front": "Gave LBJ broad authority in Vietnam",
    "back": "Gulf of Tonkin Resolution"
   },
   {
    "front": "Limits presidential military action and requires congressional notification",
    "back": "War Powers Act"
   },
   {
    "front": "Trump declared this and redirected funds toward a border wall",
    "back": "Border emergency"
   },
   {
    "front": "The president's ability to influence public opinion",
    "back": "Bully pulpit"
   },
   {
    "front": "FDR's radio talks to explain his policies",
    "back": "Fireside chats"
   },
   {
    "front": "Informs Congress about the country's condition and priorities",
    "back": "State of the Union address"
   },
   {
    "front": "Delivered the State of the Union in person, making it a stronger political tool",
    "back": "Woodrow Wilson"
   },
   {
    "front": "Communicates the administration's views to the media",
    "back": "Press secretary"
   },
   {
    "front": "Used controlled media access to influence coverage",
    "back": "George W. Bush's administration"
   },
   {
    "front": "Used social media and digital platforms to reach Americans; his team used photos and digital content to shape his image",
    "back": "Obama"
   },
   {
    "front": "Used Twitter to communicate directly and immediately with the public",
    "back": "Trump"
   },
   {
    "front": "Hamilton says this “is a leading character in the definition of good government” (Federalist 70)",
    "back": "Energy in the Executive"
   },
   {
    "front": "Four ingredients of energy: unity, duration, adequate provision for its support, and ___ (Federalist 70)",
    "back": "Competent powers"
   },
   {
    "front": "The two ingredients of safety in the republican sense (Federalist 70)",
    "back": "Due dependence on the people and due responsibility"
   },
   {
    "front": "Executive power held by one person; Hamilton says it is conducive to energy (Federalist 70)",
    "back": "Unity"
   },
   {
    "front": "More than one person sharing executive power (Federalist 70)",
    "back": "Plurality"
   },
   {
    "front": "Decision, activity, secrecy, and ___: qualities of one man's proceedings (Federalist 70)",
    "back": "Despatch"
   },
   {
    "front": "The two kinds of responsibility (Federalist 70)",
    "back": "Censure and punishment"
   },
   {
    "front": "Public blame or disapproval; Hamilton says it is the more important kind of responsibility",
    "back": "Censure"
   },
   {
    "front": "A scheming group acting together in secret, such as in a council",
    "back": "Cabal"
   },
   {
    "front": "To weaken (\"distract and ___\" the administration)",
    "back": "Enervate"
   },
   {
    "front": "A tendency to delay; a council's diversity of views leads to feebleness and this",
    "back": "Dilatoriness"
   },
   {
    "front": "The Roman title for the absolute power of a single man (Federalist 70)",
    "back": "Dictator"
   },
   {
    "front": "Roman magistrates of equal authority, Hamilton's example of plurality",
    "back": "Consuls"
   },
   {
    "front": "Roman group more to be dreaded in usurpation than any one of them (their name denotes their number)",
    "back": "Decemvirs"
   },
   {
    "front": "“The executive power is more easily confined when it is ___.”",
    "back": "ONE"
   }
  ],
  "quiz": [
   {
    "sourceId": "agenda",
    "q": "What is a policy agenda?",
    "choices": [
     "A set of issues significant to people involved in policymaking with the president",
     "A list of Senate-confirmed appointees",
     "A schedule of the president's foreign trips",
     "A set of Supreme Court rulings"
    ],
    "answer": 0,
    "explain": "Her notes: a set of issues significant to people involved in policymaking with the president."
   },
   {
    "sourceId": "agenda",
    "q": "A set of issues significant to people involved in policymaking with the president is the…",
    "choices": [
     "Policy agenda",
     "Executive order",
     "Signing statement",
     "Advice and consent"
    ],
    "answer": 0,
    "explain": "That is the definition of a policy agenda in her notes."
   },
   {
    "sourceId": "formal",
    "q": "Which is an example of a formal power?",
    "choices": [
     "Issuing pardons",
     "Issuing signing statements",
     "Claiming executive privilege",
     "Giving fireside chats"
    ],
    "answer": 0,
    "explain": "Her notes list appointing judges, issuing pardons, and vetoing or approving bills as formal powers."
   },
   {
    "sourceId": "chiefleg",
    "q": "Which is an example of the president acting as chief legislator?",
    "choices": [
     "Threatening a veto",
     "Confirming a treaty",
     "Declaring war",
     "Overriding a veto"
    ],
    "answer": 0,
    "explain": "Her notes list the State of the Union, bargaining and persuasion, and threatening a veto."
   },
   {
    "sourceId": "veto",
    "q": "What is a veto?",
    "choices": [
     "The president's final stamp of approval or rejection of a bill",
     "A Senate vote to confirm an appointment",
     "A written comment made when signing a bill",
     "A directive that has the force of a law"
    ],
    "answer": 0,
    "explain": "Her notes: a veto is the final stamp of approval or rejection."
   },
   {
    "sourceId": "veto",
    "q": "The president's final stamp of approval or rejection of a bill is a…",
    "choices": [
     "Veto",
     "Signing statement",
     "Executive order",
     "Treaty"
    ],
    "answer": 0,
    "explain": "Her notes define a veto as the final stamp of approval or rejection."
   },
   {
    "sourceId": "override",
    "q": "What does it take for Congress to override a veto?",
    "choices": [
     "A 2/3 vote of Congress",
     "A signature from the president",
     "A ruling by the Supreme Court",
     "A simple majority in the House only"
    ],
    "answer": 0,
    "explain": "If 2/3 of Congress votes to override the veto, the law is put in place."
   },
   {
    "sourceId": "override",
    "q": "If 2/3 of Congress votes to override the president's veto, the law…",
    "choices": [
     "Is put in place",
     "Goes to the Supreme Court",
     "Dies",
     "Goes back to the president for a final decision"
    ],
    "answer": 0,
    "explain": "Her notes: with a 2/3 override vote, the law is put in place."
   },
   {
    "sourceId": "pocket",
    "q": "What is a pocket veto?",
    "choices": [
     "When Congress is not in session and gets no response from the president, the bill just dies",
     "A veto of one line of a bill",
     "A veto that Congress overrides with a 2/3 vote",
     "A veto that can only be used during war"
    ],
    "answer": 0,
    "explain": "Her notes: Congress is not in session, gets no response from the president, and the bill just dies."
   },
   {
    "sourceId": "pocket",
    "q": "When Congress is not in session and gets no response from the president, the bill just dies. This is a…",
    "choices": [
     "Pocket veto",
     "Line-item veto",
     "Congressional override",
     "Signing statement"
    ],
    "answer": 0,
    "explain": "That is a pocket veto."
   },
   {
    "sourceId": "pocket",
    "q": "A pocket veto is a ___ power of the president.",
    "choices": [
     "Formal",
     "Informal",
     "Recess",
     "Judicial"
    ],
    "answer": 0,
    "explain": "Her notes label the pocket veto a formal power."
   },
   {
    "sourceId": "lineitem",
    "q": "What did a line-item veto let the president do?",
    "choices": [
     "Veto or remove a certain line of a bill",
     "Veto a bill before Congress passed it",
     "Override Congress's veto",
     "Wait until Congress is back in session to sign a bill"
    ],
    "answer": 0,
    "explain": "Her notes: the president can veto or remove a certain line of a bill (not allowed anymore, but presidents want it back)."
   },
   {
    "sourceId": "sword",
    "q": "Her notes say the president has the \"power of the ___\".",
    "choices": [
     "Sword",
     "Pen",
     "Purse",
     "Gavel"
    ],
    "answer": 0,
    "explain": "Her notes highlight that the president has the \"power of the sword\"."
   },
   {
    "sourceId": "cic",
    "q": "As commander in chief, the president must have ___ to wage war.",
    "choices": [
     "Congressional approval",
     "Supreme Court approval",
     "An executive order",
     "A signing statement"
    ],
    "answer": 0,
    "explain": "Her notes: the president must have congressional approval to wage war."
   },
   {
    "sourceId": "treaty23",
    "q": "Which is harder to obtain because it requires a 2/3 vote by the Senate?",
    "choices": [
     "Treaty",
     "Executive agreement",
     "Executive order",
     "Signing statement"
    ],
    "answer": 0,
    "explain": "A treaty needs a 2/3 Senate vote, so it is harder to obtain; an executive agreement is easier."
   },
   {
    "sourceId": "treaty23",
    "q": "How many votes in the Senate does a treaty require?",
    "choices": [
     "A 2/3 vote",
     "A simple majority",
     "A 3/4 vote",
     "Unanimous consent"
    ],
    "answer": 0,
    "explain": "Her notes: a treaty requires a 2/3 vote by the Senate."
   },
   {
    "sourceId": "treatyhouse",
    "q": "By the Constitution, which chamber deals with treaties?",
    "choices": [
     "Only the Senate",
     "Only the House",
     "Both chambers equally",
     "The Supreme Court"
    ],
    "answer": 0,
    "explain": "Her notes: the Senate deals with treaties only; the House is not involved."
   },
   {
    "sourceId": "treatyhouse",
    "q": "In foreign policy, the House basically has no power except…",
    "choices": [
     "Voting on war",
     "Confirming treaties",
     "Appointing ambassadors",
     "Negotiating executive agreements"
    ],
    "answer": 0,
    "explain": "Her notes: the House has basically no power in foreign policy except voting on war."
   },
   {
    "sourceId": "ea",
    "q": "An executive agreement is like a \"contract\" between…",
    "choices": [
     "Two heads of state",
     "Two Senate committees",
     "The president and the Supreme Court",
     "Two political parties"
    ],
    "answer": 0,
    "explain": "Her notes call an executive agreement a \"contract\" between 2 heads of state."
   },
   {
    "sourceId": "ea",
    "q": "An executive agreement is only binding…",
    "choices": [
     "While the current president is in office",
     "For 50 years",
     "Until the next Senate election",
     "Until Congress adjourns"
    ],
    "answer": 0,
    "explain": "Her notes: executive agreements are only binding while the current president is in office."
   },
   {
    "sourceId": "ea",
    "q": "An executive agreement cannot…",
    "choices": [
     "Violate prior treaties or Congressional Acts",
     "Be made by the president",
     "Speed things up",
     "Avoid clashes with senators"
    ],
    "answer": 0,
    "explain": "Her notes: executive agreements cannot violate prior treaties or Congressional Acts."
   },
   {
    "sourceId": "eo",
    "q": "What is an executive order?",
    "choices": [
     "A presidential directive that has the force of a law",
     "A bill passed by both chambers",
     "A Senate confirmation vote",
     "A Supreme Court ruling"
    ],
    "answer": 0,
    "explain": "Her notes: an executive order is a presidential directive with the force of a law."
   },
   {
    "sourceId": "eo",
    "q": "Executive Order 9066 is an example that dealt with…",
    "choices": [
     "Japanese internment camps",
     "The Panama Canal",
     "The line-item veto",
     "The Cuban Missile Crisis"
    ],
    "answer": 0,
    "explain": "Her notes list EO 9066 (Japanese internment camps) as an example."
   },
   {
    "sourceId": "eolimits",
    "q": "Which can a president NOT do with an executive order?",
    "choices": [
     "Alter the tax code",
     "Direct the executive branch",
     "Issue a directive with the force of a law",
     "Act during his or her time in office"
    ],
    "answer": 0,
    "explain": "Her notes: executive orders can't alter the tax code, redesign currency, or make new interstate commerce laws."
   },
   {
    "sourceId": "eolimits",
    "q": "Executive orders are temporary: they last only…",
    "choices": [
     "During the president's time in office",
     "Until the next election",
     "One year",
     "Until Congress adjourns"
    ],
    "answer": 0,
    "explain": "Her notes: executive orders are temporary, only during the president's time in office."
   },
   {
    "sourceId": "sign",
    "q": "A president may use a signing statement instead of a ___, so Congress can't override it.",
    "choices": [
     "Veto",
     "Treaty",
     "Recess appointment",
     "Executive agreement"
    ],
    "answer": 0,
    "explain": "Her notes: signing statements are sometimes used to express discontent instead of vetoing, so Congress can't override."
   },
   {
    "sourceId": "priv",
    "q": "What is executive privilege?",
    "choices": [
     "The right to withhold information or decision-making from another branch, especially Congress",
     "The right to appoint judges without Senate approval",
     "The right to veto any bill",
     "The right to declare war"
    ],
    "answer": 0,
    "explain": "Her notes: the right to withhold information or decision-making from another branch, especially Congress."
   },
   {
    "sourceId": "priv",
    "q": "Past presidents claimed executive privilege because they do not need to make public…",
    "choices": [
     "What they have talked about with their advisors",
     "How they voted in the Senate",
     "Rulings of the Supreme Court",
     "Treaties they have signed"
    ],
    "answer": 0,
    "explain": "Her notes: they do not need to make public what they have talked about with their advisors."
   },
   {
    "sourceId": "informal",
    "q": "Which is an informal power of the president?",
    "choices": [
     "Signing statement",
     "Appointing judges",
     "Issuing pardons",
     "Approving bills"
    ],
    "answer": 0,
    "explain": "Her notes group signing statements and executive privilege under informal powers; the others are formal."
   },
   {
    "sourceId": "ac",
    "q": "What is advice and consent?",
    "choices": [
     "The Senate's confirmation or rejection of appointments",
     "The president's veto of a bill",
     "Congress's power to declare war",
     "The president's power to issue pardons"
    ],
    "answer": 0,
    "explain": "Her notes: advice and consent is the Senate's confirmation or rejection of appointments."
   },
   {
    "sourceId": "ac",
    "q": "The Senate's confirmation or rejection of appointments is called…",
    "choices": [
     "Advice and consent",
     "Recess appointment",
     "Executive privilege",
     "Congressional override"
    ],
    "answer": 0,
    "explain": "That is advice and consent."
   },
   {
    "sourceId": "ac",
    "q": "Which must be approved by the Senate?",
    "choices": [
     "Ambassadors",
     "White House staff members",
     "The chief of staff",
     "The press secretary"
    ],
    "answer": 0,
    "explain": "Cabinet heads, ambassadors, and federal and Supreme Court judges need Senate approval; White House staff do not."
   },
   {
    "sourceId": "vp",
    "q": "Who is second in line to the president?",
    "choices": [
     "The vice president",
     "The chief of staff",
     "The press secretary",
     "A Supreme Court justice"
    ],
    "answer": 0,
    "explain": "Her notes: the vice president is second in line to the president."
   },
   {
    "sourceId": "vp",
    "q": "How much power does the vice president have?",
    "choices": [
     "It varies: either a lot or very little",
     "Always a great deal",
     "Always none",
     "Exactly the same under every president"
    ],
    "answer": 0,
    "explain": "Her notes: the VP can have a lot of power or very little; the job title is not super concrete."
   },
   {
    "sourceId": "secdef",
    "q": "The Secretary of Defense serves…",
    "choices": [
     "The president, not the military",
     "The military, not the president",
     "Congress",
     "The Supreme Court"
    ],
    "answer": 0,
    "explain": "Her notes: the Secretary of Defense serves the president, not the military."
   },
   {
    "sourceId": "secdef",
    "q": "Who must confirm the Secretary of Defense?",
    "choices": [
     "The Senate",
     "The House",
     "The Supreme Court",
     "The vice president alone"
    ],
    "answer": 0,
    "explain": "Her notes: the Secretary of Defense must be confirmed by the Senate."
   },
   {
    "sourceId": "recess",
    "q": "A recess appointee serves as a replacement until…",
    "choices": [
     "The Senate reconvenes and votes on a new official",
     "The next presidential election",
     "The Supreme Court approves",
     "Congress declares war"
    ],
    "answer": 0,
    "explain": "Her notes: a recess appointee serves until the Senate reconvenes and votes on a new official."
   },
   {
    "sourceId": "ceo",
    "q": "Since the president is chief executive, he acts like…",
    "choices": [
     "A CEO of a corporation",
     "A judge on the Supreme Court",
     "A member of the Senate",
     "A press secretary"
    ],
    "answer": 0,
    "explain": "Her notes compare the chief executive to a CEO of a corporation."
   },
   {
    "sourceId": "carter",
    "q": "Carter supported returning the canal because he believed it was fair and…",
    "choices": [
     "Improved relations",
     "Would expand the Canal Zone",
     "Would end the Civil War",
     "Would limit presidents to two terms"
    ],
    "answer": 0,
    "explain": "Her answer: he believed it was fair and improved relations."
   },
   {
    "sourceId": "single",
    "q": "Why did the framers create a single executive?",
    "choices": [
     "For clear leadership and accountability",
     "So the Senate could run the executive branch",
     "So the president could declare war",
     "So the Supreme Court could lead the government"
    ],
    "answer": 0,
    "explain": "The framers wanted one executive for clear leadership and accountability."
   },
   {
    "sourceId": "article2",
    "q": "How many years must a president have been a U.S. resident?",
    "choices": [
     "14 years",
     "7 years",
     "9 years",
     "2 years"
    ],
    "answer": 0,
    "explain": "Her notes: a U.S. resident for 14 years."
   },
   {
    "sourceId": "article2",
    "q": "The president must be a ___ citizen.",
    "choices": [
     "Natural-born",
     "Naturalized",
     "Dual",
     "State-appointed"
    ],
    "answer": 0,
    "explain": "Her notes list natural-born citizen as a requirement."
   },
   {
    "sourceId": "formal",
    "q": "What are formal powers?",
    "choices": [
     "Powers written in the Constitution",
     "Powers claimed as necessary by the president",
     "Powers that only Congress can use",
     "Powers the Senate votes to give each president"
    ],
    "answer": 0,
    "explain": "Formal powers are written in the Constitution."
   },
   {
    "sourceId": "formal",
    "q": "Powers written in the Constitution are called…",
    "choices": [
     "Formal powers",
     "Inherent powers",
     "Recess powers",
     "Signing powers"
    ],
    "answer": 0,
    "explain": "Formal powers are the ones written in the Constitution."
   },
   {
    "sourceId": "chiefleg",
    "q": "How can the president act as chief legislator without introducing bills directly?",
    "choices": [
     "By recommending laws and pressuring Congress",
     "By writing and voting on bills in the Senate",
     "By appointing members of Congress",
     "By signing bills before Congress votes on them"
    ],
    "answer": 0,
    "explain": "The president can't introduce bills directly but can recommend laws and pressure Congress."
   },
   {
    "sourceId": "chiefleg",
    "q": "Which role has the president recommending laws and pressuring Congress?",
    "choices": [
     "Chief legislator",
     "Commander in chief",
     "Chief diplomat",
     "Communicator in chief"
    ],
    "answer": 0,
    "explain": "As chief legislator, the president recommends laws and pressures Congress."
   },
   {
    "sourceId": "persuade",
    "q": "Which is NOT a method presidents use to persuade Congress?",
    "choices": [
     "Holding a filibuster",
     "Persuasion",
     "Bargaining",
     "Giving speeches"
    ],
    "answer": 0,
    "explain": "Presidents use persuasion, bargaining, and speeches; a filibuster isn't one of them."
   },
   {
    "sourceId": "trpanama",
    "q": "Which president used \"gunboat diplomacy\" to gain control of the Canal Zone?",
    "choices": [
     "Theodore Roosevelt",
     "Jimmy Carter",
     "John F. Kennedy",
     "Abraham Lincoln"
    ],
    "answer": 0,
    "explain": "Theodore Roosevelt used gunboat diplomacy to gain control of the Canal Zone."
   },
   {
    "sourceId": "carter",
    "q": "Which president supported returning the Panama Canal to Panama?",
    "choices": [
     "Jimmy Carter",
     "Theodore Roosevelt",
     "John F. Kennedy",
     "Abraham Lincoln"
    ],
    "answer": 0,
    "explain": "Carter supported returning the canal to Panama."
   },
   {
    "sourceId": "eo",
    "q": "Which tool directs the executive branch?",
    "choices": [
     "Executive order",
     "Fireside chat",
     "Gunboat diplomacy",
     "Line-item veto"
    ],
    "answer": 0,
    "explain": "An executive order directs the executive branch."
   },
   {
    "sourceId": "sign",
    "q": "What is a signing statement?",
    "choices": [
     "An explanation of how the president interprets a new law",
     "A veto message returned to Congress",
     "A speech to Congress about the country's condition",
     "A court's explanation of its ruling"
    ],
    "answer": 0,
    "explain": "A signing statement explains how the president interprets a new law."
   },
   {
    "sourceId": "sign",
    "q": "Which is an explanation of how the president interprets a new law?",
    "choices": [
     "Signing statement",
     "Executive order",
     "Executive agreement",
     "Fireside chat"
    ],
    "answer": 0,
    "explain": "A signing statement explains how the president interprets a new law."
   },
   {
    "sourceId": "priv",
    "q": "Which protects some presidential information but is not absolute?",
    "choices": [
     "Executive privilege",
     "Executive agreement",
     "Signing statement",
     "Bully pulpit"
    ],
    "answer": 0,
    "explain": "That describes executive privilege."
   },
   {
    "sourceId": "lineitem",
    "q": "Which body struck down the 1996 law granting the president a line-item veto?",
    "choices": [
     "The Supreme Court",
     "Congress",
     "The Senate",
     "The president"
    ],
    "answer": 0,
    "explain": "The worksheet asks why the Supreme Court struck down the 1996 line-item veto law."
   },
   {
    "sourceId": "lineitem",
    "q": "The 1996 law that the Supreme Court struck down granted the president a…",
    "choices": [
     "Line-item veto",
     "Signing statement",
     "Executive agreement",
     "Recess appointment"
    ],
    "answer": 0,
    "explain": "The Supreme Court struck down the 1996 line-item veto law."
   },
   {
    "sourceId": "cic",
    "q": "Who declares war?",
    "choices": [
     "Congress",
     "The president",
     "The Supreme Court",
     "The Secretary of Defense"
    ],
    "answer": 0,
    "explain": "The president commands the military, while Congress declares war."
   },
   {
    "sourceId": "cic",
    "q": "In which role does the president command the military?",
    "choices": [
     "Commander in chief",
     "Chief diplomat",
     "Chief legislator",
     "Communicator in chief"
    ],
    "answer": 0,
    "explain": "As commander in chief, the president commands the military."
   },
   {
    "sourceId": "selfdef",
    "q": "Presidents claim \"in self-defense\" lets them…",
    "choices": [
     "Use force to respond to immediate threats",
     "Override a veto",
     "Confirm Cabinet appointees",
     "Remove Supreme Court justices"
    ],
    "answer": 0,
    "explain": "Presidents claim they can use force to respond to immediate threats."
   },
   {
    "sourceId": "treaty",
    "q": "Which needs Senate approval?",
    "choices": [
     "Treaties",
     "Executive agreements",
     "Fireside chats",
     "State of the Union addresses"
    ],
    "answer": 0,
    "explain": "Treaties need Senate approval, while executive agreements do not."
   },
   {
    "sourceId": "treaty",
    "q": "Which requires NO Senate approval?",
    "choices": [
     "Executive agreement",
     "Treaty",
     "Cabinet secretary appointment",
     "Federal judge appointment"
    ],
    "answer": 0,
    "explain": "Executive agreements do not need Senate approval."
   },
   {
    "sourceId": "kennedy",
    "q": "Which president used an executive agreement to help end the Cuban Missile Crisis?",
    "choices": [
     "John F. Kennedy",
     "Theodore Roosevelt",
     "Franklin D. Roosevelt",
     "Jimmy Carter"
    ],
    "answer": 0,
    "explain": "Kennedy used an executive agreement to help end the Cuban Missile Crisis."
   },
   {
    "sourceId": "congresschecks",
    "q": "Which is a check Congress has on the president?",
    "choices": [
     "Impeachment",
     "Issuing executive orders",
     "Delivering fireside chats",
     "Writing signing statements"
    ],
    "answer": 0,
    "explain": "Congress can override vetoes, control spending, confirm appointments, and impeach."
   },
   {
    "sourceId": "appoint",
    "q": "Who confirms many presidential appointees?",
    "choices": [
     "The Senate",
     "The House",
     "The Supreme Court",
     "The vice president"
    ],
    "answer": 0,
    "explain": "The president appoints officials, while the Senate confirms many of them."
   },
   {
    "sourceId": "vp",
    "q": "Who presides over the Senate?",
    "choices": [
     "The vice president",
     "The chief of staff",
     "The Secretary of State",
     "The press secretary"
    ],
    "answer": 0,
    "explain": "The vice president presides over the Senate."
   },
   {
    "sourceId": "cabinet",
    "q": "What do Cabinet secretaries do?",
    "choices": [
     "Lead departments and help carry out presidential policies",
     "Write laws for Congress",
     "Review whether laws are constitutional",
     "Confirm presidential appointees"
    ],
    "answer": 0,
    "explain": "Cabinet secretaries lead departments and help carry out presidential policies."
   },
   {
    "sourceId": "statedefense",
    "q": "Which department handles foreign affairs?",
    "choices": [
     "The State Department",
     "The Defense Department",
     "The Executive Office of the President",
     "The White House Office"
    ],
    "answer": 0,
    "explain": "State handles foreign affairs, while Defense handles the military."
   },
   {
    "sourceId": "agencies",
    "q": "What do federal agencies do?",
    "choices": [
     "Carry out laws and government programs",
     "Write laws for Congress",
     "Confirm presidential appointees",
     "Declare war"
    ],
    "answer": 0,
    "explain": "Federal agencies carry out laws and government programs."
   },
   {
    "sourceId": "eop",
    "q": "Which provides advice and support to the president?",
    "choices": [
     "The Executive Office of the President (EOP)",
     "The Senate",
     "The Supreme Court",
     "Federal agencies"
    ],
    "answer": 0,
    "explain": "The EOP provides advice and support to the president."
   },
   {
    "sourceId": "staff",
    "q": "Who usually has a closer relationship with the president?",
    "choices": [
     "White House staff",
     "Cabinet secretaries",
     "Federal agencies",
     "Senators"
    ],
    "answer": 0,
    "explain": "White House staff usually have a closer relationship with the president than Cabinet secretaries."
   },
   {
    "sourceId": "staff",
    "q": "What does the chief of staff do?",
    "choices": [
     "Manages the White House and controls access to the president",
     "Presides over the Senate",
     "Communicates the administration's views to the media",
     "Leads the Defense Department"
    ],
    "answer": 0,
    "explain": "The chief of staff manages the White House and controls access to the president."
   },
   {
    "sourceId": "staff",
    "q": "Who manages the White House and controls access to the president?",
    "choices": [
     "The chief of staff",
     "The press secretary",
     "The vice president",
     "The Secretary of State"
    ],
    "answer": 0,
    "explain": "That is the chief of staff."
   },
   {
    "sourceId": "conflict",
    "q": "Why can conflict occur between the president and Congress?",
    "choices": [
     "The president needs Congress to provide funding",
     "The president can appoint members of Congress",
     "Congress cannot pass any laws",
     "Cabinet secretaries lead Congress"
    ],
    "answer": 0,
    "explain": "Conflict can occur because the president needs Congress to provide funding."
   },
   {
    "sourceId": "inherent",
    "q": "What are inherent powers?",
    "choices": [
     "Powers claimed as necessary",
     "Powers written in the Constitution",
     "Powers granted by the 22nd Amendment",
     "Powers the Senate votes to give"
    ],
    "answer": 0,
    "explain": "Inherent powers are powers claimed as necessary."
   },
   {
    "sourceId": "inherent",
    "q": "Powers claimed as necessary are called…",
    "choices": [
     "Inherent powers",
     "Formal powers",
     "Impeachment powers",
     "Appointment powers"
    ],
    "answer": 0,
    "explain": "Inherent powers are powers claimed as necessary."
   },
   {
    "sourceId": "congresschecks",
    "q": "Which two institutions check the president?",
    "choices": [
     "Congress and the courts",
     "The Cabinet and the EOP",
     "The press secretary and chief of staff",
     "White House staff and federal agencies"
    ],
    "answer": 0,
    "explain": "Congress and the courts check the president."
   },
   {
    "sourceId": "recess",
    "q": "What do recess appointments do?",
    "choices": [
     "Temporarily fill positions while the Senate is away",
     "Permanently confirm judges for life",
     "Declare war while Congress is away",
     "Remove Cabinet secretaries"
    ],
    "answer": 0,
    "explain": "Recess appointments temporarily fill positions while the Senate is away."
   },
   {
    "sourceId": "recess",
    "q": "What is it called when a president temporarily fills positions while the Senate is away?",
    "choices": [
     "Recess appointment",
     "Signing statement",
     "Executive agreement",
     "Line-item veto"
    ],
    "answer": 0,
    "explain": "That is a recess appointment."
   },
   {
    "sourceId": "nominees",
    "q": "John Tower's nomination as secretary of defense faced concerns about his…",
    "choices": [
     "Conduct",
     "Education views",
     "Use of executive privilege",
     "Support for the line-item veto"
    ],
    "answer": 0,
    "explain": "Tower faced conduct concerns."
   },
   {
    "sourceId": "nominees",
    "q": "Betsy DeVos, nominated as education secretary, faced opposition over her…",
    "choices": [
     "Education views and qualifications",
     "Conduct",
     "Use of executive orders",
     "Use of executive privilege"
    ],
    "answer": 0,
    "explain": "DeVos faced opposition over her education views and qualifications."
   },
   {
    "sourceId": "remove",
    "q": "Which statement about the president's removal power is correct?",
    "choices": [
     "Presidents generally can remove executive officials, with some limits",
     "Presidents can never remove executive officials",
     "Presidents can remove anyone with no limits at all",
     "Only the Senate can remove executive officials"
    ],
    "answer": 0,
    "explain": "Presidents generally have the power to remove executive officials, and some limits exist."
   },
   {
    "sourceId": "review",
    "q": "What can courts review presidential actions for?",
    "choices": [
     "Legality and constitutionality",
     "Popularity",
     "Speed",
     "Party loyalty"
    ],
    "answer": 0,
    "explain": "Courts can review presidential actions for legality and constitutionality."
   },
   {
    "sourceId": "judges",
    "q": "Why do judicial appointments matter so much?",
    "choices": [
     "Judges have life terms",
     "Judges serve 2-year terms",
     "Judges are elected by voters",
     "Judges can be removed by the president at will"
    ],
    "answer": 0,
    "explain": "Judicial appointments matter because judges have life terms."
   },
   {
    "sourceId": "grew",
    "q": "Which factor helped make the presidency more powerful?",
    "choices": [
     "Wars and crises",
     "Fewer government programs",
     "Less use of technology",
     "Shorter Senate terms"
    ],
    "answer": 0,
    "explain": "The presidency grew stronger because of wars, crises, technology, and government growth."
   },
   {
    "sourceId": "grew",
    "q": "Which is NOT a reason the presidency grew stronger?",
    "choices": [
     "A decline in the size of government",
     "Wars",
     "Crises",
     "Technology"
    ],
    "answer": 0,
    "explain": "Wars, crises, technology, and government growth made the presidency stronger."
   },
   {
    "sourceId": "wash",
    "q": "Which president established precedents like creating a cabinet?",
    "choices": [
     "George Washington",
     "Andrew Jackson",
     "Abraham Lincoln",
     "Franklin D. Roosevelt"
    ],
    "answer": 0,
    "explain": "Washington established precedents like creating a cabinet."
   },
   {
    "sourceId": "imperial",
    "q": "What is the \"imperial presidency\"?",
    "choices": [
     "A very powerful presidency",
     "A presidency limited to one term",
     "A presidency controlled by Congress",
     "A presidency with no cabinet"
    ],
    "answer": 0,
    "explain": "The imperial presidency is a very powerful presidency."
   },
   {
    "sourceId": "imperial",
    "q": "A very powerful presidency is called the…",
    "choices": [
     "Imperial presidency",
     "Bully pulpit",
     "Court-packing plan",
     "Gunboat diplomacy"
    ],
    "answer": 0,
    "explain": "The imperial presidency is a very powerful presidency."
   },
   {
    "sourceId": "jackson",
    "q": "Which president used his popularity and veto power to expand presidential influence?",
    "choices": [
     "Andrew Jackson",
     "Abraham Lincoln",
     "Jimmy Carter",
     "John F. Kennedy"
    ],
    "answer": 0,
    "explain": "Jackson used his popularity and veto power to expand presidential influence."
   },
   {
    "sourceId": "lincoln",
    "q": "Which president suspended habeas corpus during the Civil War?",
    "choices": [
     "Abraham Lincoln",
     "George Washington",
     "Andrew Jackson",
     "Franklin D. Roosevelt"
    ],
    "answer": 0,
    "explain": "Lincoln suspended habeas corpus and took emergency actions during the Civil War."
   },
   {
    "sourceId": "trwilson",
    "q": "Which two presidents expanded presidential involvement in foreign affairs?",
    "choices": [
     "Theodore Roosevelt and Woodrow Wilson",
     "George Washington and Andrew Jackson",
     "Andrew Jackson and Abraham Lincoln",
     "Abraham Lincoln and George Washington"
    ],
    "answer": 0,
    "explain": "Roosevelt and Wilson expanded presidential involvement in foreign affairs."
   },
   {
    "sourceId": "fdr",
    "q": "Which president expanded government through the New Deal and WWII leadership?",
    "choices": [
     "Franklin D. Roosevelt",
     "Woodrow Wilson",
     "Abraham Lincoln",
     "Andrew Jackson"
    ],
    "answer": 0,
    "explain": "FDR expanded government through the New Deal and WWII leadership."
   },
   {
    "sourceId": "court",
    "q": "FDR's court-packing plan would have…",
    "choices": [
     "Added Supreme Court justices",
     "Removed all Supreme Court justices",
     "Limited presidents to 2 terms",
     "Let Congress declare war"
    ],
    "answer": 0,
    "explain": "FDR's court-packing plan would have added Supreme Court justices."
   },
   {
    "sourceId": "court",
    "q": "Which FDR plan would have added Supreme Court justices?",
    "choices": [
     "Court-packing plan",
     "New Deal",
     "Fireside chats",
     "Gunboat diplomacy"
    ],
    "answer": 0,
    "explain": "The court-packing plan would have added Supreme Court justices."
   },
   {
    "sourceId": "amend22",
    "q": "Which amendment limits presidents to 2 elected terms?",
    "choices": [
     "The 22nd Amendment",
     "The 17th Amendment",
     "The 16th Amendment",
     "The 19th Amendment"
    ],
    "answer": 0,
    "explain": "The 22nd Amendment limits presidents to 2 elected terms."
   },
   {
    "sourceId": "tonkin",
    "q": "Which resolution gave LBJ broad authority in Vietnam?",
    "choices": [
     "The Gulf of Tonkin Resolution",
     "The War Powers Act",
     "The 22nd Amendment",
     "An executive agreement"
    ],
    "answer": 0,
    "explain": "The Gulf of Tonkin Resolution gave LBJ broad authority in Vietnam."
   },
   {
    "sourceId": "wpa",
    "q": "Which law limits presidential military action and requires congressional notification?",
    "choices": [
     "The War Powers Act",
     "The Gulf of Tonkin Resolution",
     "The 22nd Amendment",
     "The line-item veto law"
    ],
    "answer": 0,
    "explain": "The War Powers Act limits presidential military action and requires congressional notification."
   },
   {
    "sourceId": "trumpborder",
    "q": "Which president declared a border emergency and redirected funds toward a border wall?",
    "choices": [
     "Donald Trump",
     "Barack Obama",
     "George W. Bush",
     "Jimmy Carter"
    ],
    "answer": 0,
    "explain": "Trump declared a border emergency and redirected funds toward a border wall."
   },
   {
    "sourceId": "tech",
    "q": "How has communication technology changed the presidency?",
    "choices": [
     "Presidents can communicate directly and quickly with Americans",
     "Presidents must go through Congress to speak to the public",
     "Presidents can no longer reach Americans directly",
     "The Senate now gives the president's speeches"
    ],
    "answer": 0,
    "explain": "Technology allows presidents to communicate directly and quickly with Americans."
   },
   {
    "sourceId": "bully",
    "q": "What is the \"bully pulpit\"?",
    "choices": [
     "The president's ability to influence public opinion",
     "The president's power to veto a bill",
     "The president's power to appoint judges",
     "The president's authority over the military"
    ],
    "answer": 0,
    "explain": "The bully pulpit is the president's ability to influence public opinion."
   },
   {
    "sourceId": "bully",
    "q": "The president's ability to influence public opinion is called the…",
    "choices": [
     "Bully pulpit",
     "Signing statement",
     "Fireside chat",
     "Imperial presidency"
    ],
    "answer": 0,
    "explain": "The bully pulpit is the president's ability to influence public opinion."
   },
   {
    "sourceId": "fire",
    "q": "Which president used fireside chats to explain his policies?",
    "choices": [
     "Franklin D. Roosevelt",
     "Abraham Lincoln",
     "Andrew Jackson",
     "Woodrow Wilson"
    ],
    "answer": 0,
    "explain": "FDR used fireside chats to explain his policies."
   },
   {
    "sourceId": "fire",
    "q": "FDR's radio talks to explain his policies were called…",
    "choices": [
     "Fireside chats",
     "Signing statements",
     "The bully pulpit",
     "Executive agreements"
    ],
    "answer": 0,
    "explain": "FDR used fireside chats to explain his policies."
   },
   {
    "sourceId": "sotu",
    "q": "What is the State of the Union address for?",
    "choices": [
     "To inform Congress about the country's condition and priorities",
     "To declare war",
     "To confirm presidential appointees",
     "To override a veto"
    ],
    "answer": 0,
    "explain": "The State of the Union informs Congress about the country's condition and priorities."
   },
   {
    "sourceId": "wilson",
    "q": "Which president's decision to deliver the State of the Union in person made it a stronger political tool?",
    "choices": [
     "Woodrow Wilson",
     "Abraham Lincoln",
     "Andrew Jackson",
     "Thomas Jefferson"
    ],
    "answer": 0,
    "explain": "Wilson delivered it in person, making it a stronger political tool."
   },
   {
    "sourceId": "presssec",
    "q": "What does the White House press secretary do?",
    "choices": [
     "Communicates the administration's views to the media",
     "Manages the White House and controls access to the president",
     "Presides over the Senate",
     "Leads the Defense Department"
    ],
    "answer": 0,
    "explain": "The press secretary communicates the administration's views to the media."
   },
   {
    "sourceId": "bush",
    "q": "Which administration used controlled media access to influence coverage?",
    "choices": [
     "George W. Bush's",
     "Woodrow Wilson's",
     "Andrew Jackson's",
     "Abraham Lincoln's"
    ],
    "answer": 0,
    "explain": "Bush's administration used controlled media access to influence coverage."
   },
   {
    "sourceId": "obamasocial",
    "q": "Obama used social media and digital platforms to…",
    "choices": [
     "Reach Americans",
     "Declare war",
     "Confirm appointees",
     "Override vetoes"
    ],
    "answer": 0,
    "explain": "Obama used social media and digital platforms to reach Americans."
   },
   {
    "sourceId": "obamaimage",
    "q": "Obama's team used photos and digital content to…",
    "choices": [
     "Shape his public image",
     "Declare a national emergency",
     "Return the Panama Canal",
     "Expand the Court"
    ],
    "answer": 0,
    "explain": "Obama's team used photos and digital content to shape his public image."
   },
   {
    "sourceId": "trumptw",
    "q": "Which president used Twitter to communicate directly and immediately with the public?",
    "choices": [
     "Donald Trump",
     "Woodrow Wilson",
     "Abraham Lincoln",
     "Andrew Jackson"
    ],
    "answer": 0,
    "explain": "Trump used Twitter to communicate directly and immediately with the public."
   },
   {
    "sourceId": "tip",
    "q": "What test-taking strategy does the Chapter 5 Checkpoint remind you to use?",
    "choices": [
     "Process of elimination with an internal monologue",
     "Always choose the longest answer",
     "Skip every question you are unsure about",
     "Pick the first answer choice"
    ],
    "answer": 0,
    "explain": "The checkpoint says to use process of elimination with an internal monologue."
   },
   {
    "sourceId": "f70energy",
    "q": "According to Hamilton, which is “a leading character in the definition of good government”?",
    "choices": [
     "Energy in the Executive",
     "A numerous legislature",
     "An executive council",
     "The absolute power of a single man"
    ],
    "answer": 0,
    "explain": "Fed 70: Hamilton: “Energy in the Executive is a leading character in the definition of good government.”"
   },
   {
    "sourceId": "f70energy",
    "q": "Energy in the Executive is a leading character in the definition of…",
    "choices": [
     "Good government",
     "A monarchy",
     "A dictatorship",
     "A feeble legislature"
    ],
    "answer": 0,
    "explain": "Fed 70: That is the famous line in the opening paragraph."
   },
   {
    "sourceId": "f70uses",
    "q": "Which is something energy in the Executive is essential to?",
    "choices": [
     "Steady administration of the laws",
     "Making the legislature smaller",
     "Giving the Executive a council",
     "Keeping the Executive weak so it can be watched"
    ],
    "answer": 0,
    "explain": "Fed 70: He says energy is essential to the steady administration of the laws."
   },
   {
    "sourceId": "f70feeble",
    "q": "A feeble Executive implies…",
    "choices": [
     "A feeble execution of the government",
     "A safer government",
     "A more responsible government",
     "A larger legislature"
    ],
    "answer": 0,
    "explain": "Fed 70: Hamilton: a feeble Executive implies a feeble execution of the government."
   },
   {
    "sourceId": "f70feeble",
    "q": "Hamilton says a feeble execution is another phrase for a…",
    "choices": [
     "Bad execution",
     "Safe execution",
     "Responsible execution",
     "United execution"
    ],
    "answer": 0,
    "explain": "Fed 70: A feeble execution is “but another phrase for a bad execution.”"
   },
   {
    "sourceId": "f70feeble",
    "q": "Hamilton says a government ill executed must be, in practice, a…",
    "choices": [
     "Bad government",
     "Dictatorship",
     "United government",
     "Responsible government"
    ],
    "answer": 0,
    "explain": "Fed 70: A government ill executed, whatever it is in theory, must be a bad government in practice."
   },
   {
    "sourceId": "f70ingred",
    "q": "Which is an ingredient of energy in the Executive?",
    "choices": [
     "Unity",
     "Due responsibility",
     "Due dependence on the people",
     "A council"
    ],
    "answer": 0,
    "explain": "Fed 70: The four ingredients of energy are unity, duration, adequate provision for support, and competent powers."
   },
   {
    "sourceId": "f70ingred",
    "q": "Which is NOT an ingredient of energy in the Executive?",
    "choices": [
     "Due dependence on the people",
     "Duration",
     "Competent powers",
     "An adequate provision for its support"
    ],
    "answer": 0,
    "explain": "Fed 70: Due dependence on the people is an ingredient of safety, not energy."
   },
   {
    "sourceId": "f70safe",
    "q": "Which is an ingredient of safety in the republican sense?",
    "choices": [
     "Due responsibility",
     "Unity",
     "Duration",
     "Competent powers"
    ],
    "answer": 0,
    "explain": "Fed 70: Safety needs a due dependence on the people and a due responsibility."
   },
   {
    "sourceId": "f70safe",
    "q": "Safety in the republican sense requires a due dependence on the people and a due…",
    "choices": [
     "Responsibility",
     "Unity",
     "Duration",
     "Provision"
    ],
    "answer": 0,
    "explain": "Fed 70: Those are the two ingredients of safety."
   },
   {
    "sourceId": "f70unity",
    "q": "Which qualities does Hamilton say mark one man's proceedings more than any greater number's?",
    "choices": [
     "Decision, activity, secrecy, and despatch",
     "Deliberation, wisdom, caution, and delay",
     "Dissension, rivalry, jealousy, and delay",
     "Censure, punishment, expense, and doubt"
    ],
    "answer": 0,
    "explain": "Fed 70: He says one man has these qualities in a more eminent degree."
   },
   {
    "sourceId": "f70unity",
    "q": "As the number in the executive increases, decision, activity, secrecy, and despatch…",
    "choices": [
     "Are diminished",
     "Are increased",
     "Stay exactly the same",
     "Are strengthened"
    ],
    "answer": 0,
    "explain": "Fed 70: “In proportion as the number is increased, these qualities will be diminished.”"
   },
   {
    "sourceId": "f70unity",
    "q": "Hamilton says it “will not be disputed” that ___ is conducive to energy.",
    "choices": [
     "Unity",
     "Plurality",
     "A council",
     "Division of power"
    ],
    "answer": 0,
    "explain": "Fed 70: Unity is conducive to energy."
   },
   {
    "sourceId": "f70dissent",
    "q": "When people of equal dignity and authority share an office, there is peculiar danger of…",
    "choices": [
     "Personal emulation and even animosity",
     "Too much agreement among them",
     "Too little expense for the public",
     "Rapid and decisive action"
    ],
    "answer": 0,
    "explain": "Fed 70: Hamilton warns of personal emulation and even animosity."
   },
   {
    "sourceId": "f70dissent",
    "q": "Dissensions lessen respectability, weaken authority, and…",
    "choices": [
     "Distract the plans and operation of those they divide",
     "Speed up the plans of those whom they divide",
     "Strengthen the people's trust in the officials",
     "Unite the whole community behind one plan"
    ],
    "answer": 0,
    "explain": "Fed 70: They distract the plans and operation of those whom they divide."
   },
   {
    "sourceId": "f70legis",
    "q": "Dissensions must be accepted in the legislature but are unnecessary and unwise in the…",
    "choices": [
     "Executive",
     "Roman Senate",
     "Press",
     "Voters"
    ],
    "answer": 0,
    "explain": "Fed 70: It is unnecessary, and therefore unwise, to introduce them into the Executive."
   },
   {
    "sourceId": "f70resp",
    "q": "Which does Hamilton call one of the weightiest objections to plurality in the Executive?",
    "choices": [
     "It tends to conceal faults and destroy responsibility",
     "It costs the public far too little",
     "It makes the Executive act too quickly",
     "It gives the people too much say in government"
    ],
    "answer": 0,
    "explain": "Fed 70: It tends to conceal faults and destroy responsibility."
   },
   {
    "sourceId": "f70resp",
    "q": "Hamilton says responsibility is of two kinds…",
    "choices": [
     "Censure and punishment",
     "Unity and duration",
     "Dependence and safety",
     "Energy and expense"
    ],
    "answer": 0,
    "explain": "Fed 70: “Responsibility is of two kinds, to censure and to punishment.”"
   },
   {
    "sourceId": "f70resp",
    "q": "Which kind of responsibility is more important, especially in an elective office?",
    "choices": [
     "Censure",
     "Punishment",
     "Expense",
     "Duration"
    ],
    "answer": 0,
    "explain": "Fed 70: He says censure is the more important of the two."
   },
   {
    "sourceId": "f70blame",
    "q": "In a plural executive, the blame for a bad measure…",
    "choices": [
     "Can be shifted around so the public can't tell who is at fault",
     "Always falls on the oldest member of the group",
     "Falls equally on every member of the group",
     "Is easy for the public to assign correctly"
    ],
    "answer": 0,
    "explain": "Fed 70: Blame is shifted from one to another so the public is left in suspense about the real author."
   },
   {
    "sourceId": "f70blame",
    "q": "Which excuse does Hamilton say is constantly at hand in a plural executive?",
    "choices": [
     "“I was overruled by my council.”",
     "“I acted alone.”",
     "“I was following the people's orders.”",
     "“I obeyed the Dictator.”"
    ],
    "answer": 0,
    "explain": "Fed 70: He quotes: “I was overruled by my council.”"
   },
   {
    "sourceId": "f70jealousy",
    "q": "Why does Hamilton say it is safer to have a single executive?",
    "choices": [
     "The people then have a single object for their jealousy and watchfulness",
     "One man needs no council to guide him",
     "A single man can never be removed from office",
     "The people trust him without needing to watch him"
    ],
    "answer": 0,
    "explain": "Fed 70: A single object for the jealousy and watchfulness of the people is safer."
   },
   {
    "sourceId": "f70vplural",
    "q": "In Federalist 70, “plurality in the Executive” means…",
    "choices": [
     "More than one person sharing executive power",
     "One person holding all executive power",
     "The people choosing the Executive",
     "A long term in office"
    ],
    "answer": 0,
    "explain": "Fed 70: Plurality is the opposite of unity: two or more persons share executive power."
   },
   {
    "sourceId": "f70vplural",
    "q": "More than one person sharing executive power is called…",
    "choices": [
     "Plurality",
     "Unity",
     "Duration",
     "Responsibility"
    ],
    "answer": 0,
    "explain": "Fed 70: Hamilton argues against plurality in the Executive."
   },
   {
    "sourceId": "f70vunity",
    "q": "In Federalist 70, “unity” in the Executive means…",
    "choices": [
     "Executive power held by one person",
     "Agreement between two Consuls",
     "A council of equals",
     "A permanent office"
    ],
    "answer": 0,
    "explain": "Fed 70: Unity means the power is in one person, not shared."
   },
   {
    "sourceId": "f70vunity",
    "q": "Executive power held by one person is called…",
    "choices": [
     "Unity",
     "Plurality",
     "Censure",
     "A cabal"
    ],
    "answer": 0,
    "explain": "Fed 70: Unity is the first ingredient of energy."
   }
  ]
 },
 "apgov-amsco-ch4": {
  "sections": [
   {
    "title": "Unit 2 Introduction (p. 98)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Four institutions carry out the three branches’ work: Congress (Article I), the president and the executive branch’s large bureaucracy (Article II), and the courts (more vaguely described in Article III).",
     "Each branch has its own customs and rules and its own ways of interacting with the other branches.",
     "Congress is the most representative branch: 535 members plus delegates, committees, and staffers set policy on defense, the economy, health care, trade, criminal law, and government services.",
     "The presidency has gained influence over time; presidents run a large bureaucracy, meet world leaders, design the budget, and campaign for their party.",
     "The judiciary settles federal criminal and civil disputes and interprets the law; it grew from a loosely defined branch into a three-level court system topped by a nine-member Supreme Court.",
     "Enduring understandings: CON-3 (the republican ideal shows in the legislative branch), CON-4 (the presidency has grown beyond its expressed powers), CON-5 (the judiciary’s design protects its independence; judicial review remains powerful), PMI-2 (the bureaucracy implements federal policy, sometimes with questionable accountability)."
    ],
    "highlight": []
   },
   {
    "title": "Chapter 4 at a glance (p. 99)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Topic 2.1 Congress: The Senate and the House of Representatives (CON-3.A). Required foundational document: the Constitution.",
     "Topic 2.2 Structures, Powers, and Functions of Congress (CON-3.B).",
     "Topic 2.3 Congressional Behavior (CON-3.C). Required Supreme Court cases: Baker v. Carr (1962) and Shaw v. Reno (1993).",
     "Note: the chapter opener page prints the first case as “Baker v. Shaw (1962),” but the topic text and chapter review both call it Baker v. Carr (1962)."
    ],
    "highlight": []
   },
   {
    "title": "2.1 Structure of Congress (pp. 100–103)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Congress (Article I) has the Senate and the House of Representatives; it writes statutes that become part of the United States Code. It has 535 members and about 30,000 staff.",
     "The framers made Congress the most democratic, chief policymaking branch. The First Congress met in 1789 in New York City.",
     "The Great Compromise produced a bicameral legislature: House seats are based on state population (counted by a census every ten years), and every state gets two senators.",
     "So the House represents the public as a whole, while the Senate gives states equal representation.",
     "Senators have longer terms (6 years vs. 2), more constitutional duties, and more diverse statewide constituencies. Seven small states have one at-large House member.",
     "Senators were first chosen by state legislatures (a form of elite democracy) until the Seventeenth Amendment (1913) let the people elect them.",
     "Requiring both chambers to approve laws helps prevent rash laws. Madison called a second house a beneficial check that doubles the people’s security.",
     "The House has had 435 members since 1913; each district has 700,000+ people. The Reapportionment Act of 1929 redistributes seats after each census, and every state gets at least one.",
     "Washington compared the Senate to a saucer that cools hot coffee: a cautious hurdle for legislation. Only one-third of senators face reelection every two years, so it is a continuous body (John Jay, Federalist No. 64). The senators’ reelection rate is nearly 90 percent.",
     "Bills can start in either chamber except revenue (tax) bills, which must start in the House. Identical bills must pass both houses by simple majority and be signed by the president.",
     "Caucuses: each party has one in each house (the Democratic Caucus and the Republican Party Conference) to elect leaders, set agendas, and name committee members. Smaller caucuses form around interests such as agriculture or women’s issues.",
     "Senators’ longer terms let them build longer-lasting coalitions; House coalitions change more often."
    ],
    "highlight": [
     "Bicameral — two-house legislature from the Great Compromise",
     "Seventeenth Amendment (1913) — people directly elect senators",
     "Caucuses — like-minded groups, not officially part of lawmaking",
     "Coalitions — senators’ longer terms mean longer-lasting alliances"
    ]
   },
   {
    "title": "2.1 House vs. Senate chart (p. 102)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "House: at least 25 years old, a citizen for 7 years, a resident of the state; 435 members; 2-year terms; unlimited terms.",
     "Senate: at least 30 years old, a citizen for 9 years, a resident of the state; 100 members; 6-year terms; unlimited terms.",
     "House unique powers: originates revenue bills, initiates impeachment, breaks a tie for president in the Electoral College.",
     "Senate unique powers: “advice and consent” on treaties and appointments; holds the trial of impeached officials.",
     "House: centralized and hierarchical; the majority-party Rules Committee controls the agenda; limited debate time; a powerful Speaker; focus on revenue and spending.",
     "Senate: less centralized; committees have less authority; looser debate (filibuster allowed but limited by cloture); leaders less powerful except the majority leader; focus on foreign policy."
    ],
    "highlight": [
     "House of Representatives — 435 members, 2-year terms, age 25, revenue bills start here",
     "Senate — 100 members, 6-year terms, age 30, advice and consent, impeachment trials"
    ]
   },
   {
    "title": "2.1 Powers of Congress (pp. 104–106)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Enumerated (expressed) powers are listed in Article I, Section 8; they let Congress create public policy.",
     "Power of the purse: the first listed power is to tax; no money leaves the treasury without Congress, which appropriates (spends) revenue. Congress also coins money. The president proposes a budget, and Congress debates it for months.",
     "Regulating commerce: Congress has used the commerce clause to reach many areas, e.g., emissions rules for plants, gun safety locks, and the Affordable Care Act (2010). United States v. Lopez is one of the few modern cases limiting this.",
     "Foreign and military: Congress alone declares war, funds the military and foreign aid, oversees the State and Defense Departments, and can start a draft. The Senate confirms ambassadors and top military officers and ratifies treaties by a two-thirds vote.",
     "The president is Commander in Chief, appoints ambassadors and receives foreign ministers, negotiates treaties, issues executive orders, makes executive agreements, and commissions military officers. Congress cannot deploy troops or receive ambassadors.",
     "The Gulf of Tonkin Resolution (1964) expanded the president’s military power; after Vietnam, the War Powers Act (1973) required notice to Congress within 48 hours and a congressional vote within 60 days (plus a possible 30-day extension). Congress waived the 60 days after 9/11.",
     "Implied powers come from the necessary and proper (elastic) clause. McCulloch v. Maryland (1819) said Congress could create a bank. Congress has used this to create the Department of Education and address modern issues."
    ],
    "highlight": [
     "Enumerated powers — listed in Article I, Section 8",
     "Power of the purse — tax and spend",
     "Necessary and proper clause — the elastic clause",
     "Implied powers — McCulloch v. Maryland (bank)",
     "War Powers Act (1973) — 48 hours to inform; vote within 60 days"
    ]
   },
   {
    "title": "2.1 Differing Powers for House and Senate (pp. 106–107)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "House: priority on revenue bills; chooses the president if no candidate wins an Electoral College majority; can impeach a president or other officers for “treason, bribery, or other high crimes and misdemeanors.”",
     "Senate (representing the states): advice and consent on major appointees like Cabinet secretaries and federal judges. A committee holds a confirmation hearing, and then a simple majority of the full Senate confirms.",
     "The Senate must approve any treaty by a two-thirds vote.",
     "Only the Senate tries impeachments; removal needs a two-thirds vote.",
     "Both chambers have equal say on whether a bill becomes law, because both must pass an identical bill."
    ],
    "highlight": [
     "Advice and consent — Senate approves appointees (majority) and treaties (two-thirds)"
    ]
   },
   {
    "title": "2.2 Leadership (pp. 108–111)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Congress is organized by house, party, leadership, and committee. The majority party sets the agenda through its leaders and committee chairs.",
     "The Constitution names only the Speaker of the House, the President of the Senate, and the president pro tempore; each house “shall choose their other Officers.”",
     "Leaders are elected in early January of odd years. The party caucuses choose privately, and the public vote is a party-line vote.",
     "Speaker of the House: the only House leader in the Constitution and the de facto majority-party leader. Recognizes members to speak, organizes conference committees, and has great influence (Nancy Pelosi was the first woman Speaker, in 2007).",
     "Majority and minority leaders (floor leaders) direct debate for their party, are recognized first, and serve as party spokespersons.",
     "The whip (deputy leader) keeps a vote tally, enforces party discipline, and may push a member to step down after a scandal.",
     "Senate: the vice president is the nonvoting President of the Senate and breaks ties. The president pro tempore is mostly ceremonial (most senior majority member), presides when the VP is absent, signs legislation, and swears in senators.",
     "The Twenty-fifth Amendment addresses the pro tem’s role in succession (the book: the pro tem becomes vice president if that office becomes vacant).",
     "The Senate majority leader is the real chief legislator, recognized first, setting the calendar and deciding which bills reach the floor. Senators still vote independently (Bob Dole joked he was the “Majority Pleader”)."
    ],
    "highlight": [
     "Speaker of the House — only House leader named in the Constitution",
     "Whip — party discipline and vote counts",
     "President of the Senate — the vice president; breaks ties",
     "President pro tempore — senior majority senator; presides without VP",
     "Senate majority leader — most powerful senator; controls the floor"
    ]
   },
   {
    "title": "2.2 Committees (pp. 111–113)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Committees are not in the Constitution, but they have existed since the First Congress. They let lawmakers use their expertise and make lawmaking manageable.",
     "Standing committees are permanent and focus on one policy area (e.g., House Energy and Commerce; Transportation and Infrastructure).",
     "Chairs are senior majority-party members; the “ranking member” is the senior minority member. The majority holds most seats, so it controls which bills clear committee.",
     "Senate standing committees hold confirmation hearings (e.g., a defense nominee goes before Armed Services).",
     "The House Judiciary Committee drafts crime bills and handles impeachments (it voted to impeach Nixon in 1974 and Trump in 2019).",
     "Ways and Means (House only) sets tax policy; Appropriations Committees in both houses control the “purse strings.”",
     "Committee assignments: the Democrats’ Steering and Policy Committee and the Republicans’ Committee on Committees recommend members; each house votes to approve.",
     "Types: standing (permanent), joint (both houses, long-term), select or special (temporary investigations, e.g., Benghazi), conference (reconciles similar bills in a markup session).",
     "Committees also conduct congressional oversight of agencies like the FBI and TSA, calling directors to testify.",
     "In 2019 there were 20 standing committees in the House and 16 in the Senate."
    ],
    "highlight": [
     "Ways and Means Committee — House tax policy",
     "Joint committees — both houses, long-term issues",
     "Select committees — temporary study or investigation",
     "Conference committee — irons out differences between versions"
    ]
   },
   {
    "title": "2.2 House Rules and Procedures (pp. 113–114)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Both houses follow Robert’s Rules of Order, but the large House limits debate: members may not speak more than an hour and may offer only germane amendments.",
     "The presiding officer (the Speaker or an appointee) controls debate. Members address “Madam/Mister Speaker” and call colleagues by state.",
     "The Rules Committee is very powerful: nothing reaches the floor unless it allows it. It assigns bills, schedules debate, and decides when votes happen, reflecting the leadership’s will.",
     "The Committee of the Whole is a relaxed-rules mode, not a real committee. Only 100 members are needed, it allows longer debate and group voting, and territorial delegates can vote. It “rises and reports” the bill back to the House.",
     "A discharge petition signed by a majority (218) brings a bill out of a reluctant committee, letting a majority get around leadership."
    ],
    "highlight": [
     "Germane — directly related; House allows only germane amendments",
     "Rules Committee — House “traffic cop”",
     "Committee of the Whole — relaxed rules, 100 members",
     "Discharge petition — 218 signatures force a bill out of committee"
    ]
   },
   {
    "title": "2.2 Senate Rules and Procedures (pp. 114–115)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The smaller Senate is less centralized, with fewer limits on debate. The presiding officer must recognize anyone who stands (leaders get priority). Senators refer to each other in the third person.",
     "Senators may propose nongermane amendments on any subject.",
     "Filibuster: speaking for an extremely long time to stall or kill a bill or block a nomination. It is a Senate procedure, not a constitutional power.",
     "In the House, only the Speaker and the majority and minority leaders can speak as long as they want (Pelosi spoke 8 hours in 2018 for the “DREAMers”).",
     "Unanimous consent (approval of all senators) is requested before the Senate acts; one objection can stall a motion. A hold stalls a bill or appointment as a bargaining tool.",
     "After a filibuster blocked Woodrow Wilson’s armed-neutrality plan in 1917, the Senate created Rule 22 (cloture), first needing two-thirds; in 1975 it lowered the bar to three-fifths (60). After cloture, each senator may speak up to one more hour.",
     "Foreign policy: the Senate ratifies or rejects treaties and confirms ambassadors. Hamilton (Federalist No. 75) pointed to its continuity. The Foreign Relations chair works closely with the president."
    ],
    "highlight": [
     "Filibuster — endless talk to stall a bill or nomination",
     "Cloture rule — 60 votes end debate",
     "Unanimous consent — all senators agree; one objection stalls",
     "Hold — stalls a bill or appointment as a bargaining tool"
    ]
   },
   {
    "title": "2.2 The Legislative Process (pp. 115–119)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Each house sets its own rules (Article I). Path: draft bill, introduction (H.R. or S. number), committee hearings/markup and vote, floor debate and votes (House bills go through the Rules Committee), a conference committee if needed, then the president signs or vetoes.",
     "Only members can introduce bills, but staffers, lobbyists, White House liaisons, or outside experts often write them. The sponsor introduces the bill, and it is numbered starting at H.R.1 or S.1 each Congress.",
     "Riders (nongermane amendments) can change a bill so much that Rep. Mo Udall once voted against his own bill.",
     "Most bills die: in the 115th Congress, more than 13,000 bills and resolutions were introduced and about 9 percent (1,150) were enacted.",
     "An omnibus bill covers many areas; with many riders it is a “Christmas Tree bill.”",
     "Pork-barrel spending funds projects back home. Earmarks exploded from 1994 to 2004 ($10 billion to $22.9 billion). The worst example: Ted Stevens’s $400+ million “Bridge to Nowhere” rider.",
     "The Senate majority leader and the House Rules Committee assign bills to committee; a bill may get multiple referral (committees at once) or sequential referral (one first).",
     "In committee a bill goes through hearings, markup (amending), and being “reported out.” A chair can “pigeonhole” a bill to stall it.",
     "Lawmakers weigh town halls, polls, and mail when voting; historian David McCullough noted that votes often have hidden reasons.",
     "Logrolling is trading votes to gain support."
    ],
    "highlight": [
     "Sponsor — member who introduces a bill",
     "Rider — nongermane amendment added to a bill",
     "Omnibus bill — many areas; “Christmas Tree bill”",
     "Pork-barrel spending — earmarks for the home district",
     "Logrolling — trading votes"
    ]
   },
   {
    "title": "2.2 Generating a Budget (pp. 119–122)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Budgeting is a long, multistep process that starts with the executive branch’s proposal.",
     "The Congressional Budget and Impoundment Control Act (1974) set up the process; Congress also created the Office of Management and Budget (OMB), the president’s budgeting arm, in the 1970s.",
     "Reconciliation: passing revenue or spending changes by simple majority with limited debate, once a year.",
     "Each chamber’s appropriations committee allots money; the Senate Finance Committee is especially strong. The nonpartisan Congressional Budget Office (CBO) analyzes the budget and checks the OMB.",
     "Revenue (about $3.4 trillion expected in 2019) comes from individual income taxes (the largest share), corporate taxes, social insurance (payroll) taxes, tariffs and excise taxes, and other sources (interest, estate taxes).",
     "Spending ($4.4 trillion in 2019) falls into mandatory spending, discretionary spending, and interest on debt.",
     "Mandatory spending (Social Security, Medicare, Medicaid, unemployment insurance) is automatic under existing law: about $2.7 trillion, over 60 percent of 2019 spending.",
     "The deficit (spending minus revenue) was close to $1 trillion in 2019; borrowing adds to a national debt of $20 trillion. Interest will top $400 billion (about 10 percent) in 2020.",
     "Discretionary spending (about 38 percent in 2019) is what committees debate and divide.",
     "Human resources spending, mostly mandatory, grew from about 30 to 70 percent of revenue (1950–2020). That growth must be balanced by cutting discretionary spending or raising revenue or debt.",
     "Conservatives tend to want to cut the social programs behind mandatory spending; liberals tend to argue the rich can pay higher taxes and that the programs are vital."
    ],
    "highlight": [
     "Mandatory spending — required by law; over 60%",
     "Discretionary spending — committees decide; about 38%",
     "Deficit — spending larger than revenue in a year"
    ]
   },
   {
    "title": "2.3 Influences, Partisanship, and Voting Models (pp. 124–125)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The 35-day shutdown that began in December 2018 (over border-wall money) was the longest ever; it ended when Trump signed a bipartisan bill.",
     "Congress’s effectiveness depends on ideological division, the changing job, constituents, and how lawmakers represent them.",
     "Intensifying partisanship causes gridlock. Redistricting created one-party districts, and bitter, longer campaigns push members apart.",
     "From the 1950s into the 1970s the parties were hard to tell apart. Now moderate Southern Democrats have nearly disappeared, Republicans are more conservative, and party-line voting is common.",
     "Following party or group leaders is the organizational way of voting.",
     "Delegate model: reflect constituents’ will (especially in the House). Representation can be substantive (advocating for groups) or descriptive (also reflecting traits like geography, gender, or ethnicity).",
     "Trustee model: use your own best judgment (especially in the Senate). Politico model: blend the two and follow strong public opinion."
    ],
    "highlight": [
     "Gridlock — opposing forces block action",
     "Delegate model — vote constituents’ will",
     "Trustee model — vote own judgment",
     "Politico model — blend of both"
    ]
   },
   {
    "title": "2.3 Redistricting and Baker v. Carr (pp. 125–128)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "After each census, state legislatures redraw districts, often to help the majority party; this raised partisanship and lowered accountability.",
     "Before Baker: in Colegrove v. Green (1946) the Court upheld uneven Illinois districts; Justice Frankfurter called redistricting a “political thicket” the Court should avoid.",
     "Facts: Tennessee had not redrawn its 95 districts since 1901 even though cities grew. One-third of voters (rural) elected two-thirds of lawmakers; some votes counted one-twentieth as much as others. Charles Baker sued in 1959 under the Fourteenth Amendment’s equal protection clause.",
     "Question: can the Supreme Court rule on whether legislative districts are constitutional? Decision: yes, for Baker, 6:2.",
     "Reasoning: the issue was justiciable (answerable with legal reasoning), not a political question. The Court set six criteria for political questions and left the actual remedy to lower courts.",
     "Chief Justice Earl Warren called Baker the most important case of his tenure. It helped establish “one person-one vote,” and every state had to redraw. Reynolds v. Sims (1964) reaffirmed this.",
     "Baker overturned the Colegrove precedent."
    ],
    "highlight": [
     "Baker v. Carr (1962) — must-know case: districting is justiciable; “one person-one vote”",
     "“One person-one vote” principle — each vote weighted equally"
    ]
   },
   {
    "title": "2.3 Gerrymandering and Shaw v. Reno (pp. 128–130)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Gerrymandering is drawing illogical lines for partisan advantage (named for Governor Elbridge Gerry’s salamander-shaped 1812 district).",
     "Safe seats are won by more than 55 percent; marginal seats or swing districts are close. Each party has 180+ safe seats, leaving about 75 competitive ones.",
     "Safe seats reduce compromise, make the primary the real race (“getting primaried”), and shrink the number of moderates. Some states now use independent commissions.",
     "Racial gerrymandering was used to dilute Black votes (a Fifteenth Amendment violation); later overcorrections could violate others’ Fourteenth Amendment equal protection.",
     "Before Shaw: Gomillion v. Lightfoot. Alabama redrew Tuskegee into a 28-sided shape to exclude Black voters, which violated the Fifteenth Amendment.",
     "Facts: after the 1990 census, the Justice Department (Attorney General Janet Reno) pushed North Carolina to add a second majority-Black district. The result was the snake-like 160-mile “I-85 District.” Five white voters, including Ruth Shaw, sued.",
     "Question: does a district drawn to ensure a Black majority violate equal protection? Answer: yes, for Shaw, 5:4.",
     "Reasoning (Justice O’Connor): race could be a factor, but here only race explained the bizarre shape. That violated the “colorblind” ideal and the Fourteenth Amendment; race-based districting must be narrowly tailored to a compelling interest."
    ],
    "highlight": [
     "Gerrymandering — lines drawn for party advantage",
     "Racial gerrymandering — districts drawn by race",
     "Swing district — close, competitive seat",
     "Shaw v. Reno (1993) — must-know case: race-only district violated equal protection"
    ]
   },
   {
    "title": "2.3 Divided Government and Public Image (pp. 131–132)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Divided government means the president’s party does not control the House and/or Senate; it fuels gridlock, especially over judicial nominations.",
     "In 2016 the Republican Senate refused to consider Obama’s nominee Merrick Garland in his last year, when Obama was a “lame duck.” Trump’s Gorsuch was confirmed in 2017, and Kavanaugh after contentious 2018 hearings.",
     "Real floor debate has been replaced by staged speeches and cable-TV clashes; historian Lewis Gould said collegiality has nearly disappeared.",
     "Congress’s approval rating fell from the mid-30s (early 1970s) to below 20 percent over the past decade, yet individual members get about 60 percent approval at home.",
     "Baker and Shaw are both equal-protection redistricting cases from the 20th century."
    ],
    "highlight": [
     "“Lame duck” president — not reelected or ending a second term"
    ]
   },
   {
    "title": "Chapter 4 Review checklist (p. 133)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "2.1 (CON-3.A): bicameral, House of Representatives, Senate, Seventeenth Amendment, advice and consent, enumerated powers, coalitions, power of the purse, caucuses, implied powers, necessary and proper clause, War Powers Act.",
     "2.2 (CON-3.B): cloture rule, Committee of the Whole, filibuster, conference committee, discretionary spending, germane, discharge petition, hold, joint committees, logrolling, President of the Senate, omnibus bill, president pro tempore, pork-barrel spending, Rules Committee, rider, select committee, sponsor, Senate majority leader, unanimous consent, Ways and Means Committee, deficit, mandatory spending, whip.",
     "2.3 (CON-3.C): Baker v. Carr, politico model, delegate model, racial gerrymandering, gerrymandering, Shaw v. Reno, gridlock, swing district, “lame duck” president, trustee model, “one person-one vote” principle.",
     "The checkpoint (pp. 134–137) has 6 multiple-choice questions and 3 free-response questions (including a SCOTUS comparison with LULAC v. Perry, 2006); the book doesn’t print the answers."
    ],
    "highlight": []
   }
  ],
  "flashcards": [
   {
    "front": "The Senate’s power to approve or reject treaties and major presidential appointees such as Cabinet secretaries and federal judges",
    "back": "Advice and consent"
   },
   {
    "front": "Having two houses; the legislature’s design that came out of the Great Compromise between small and large states",
    "back": "Bicameral"
   },
   {
    "front": "The “elastic clause” at the end of Article I’s list that lets Congress make all laws needed to carry out its listed powers",
    "back": "Necessary and proper clause"
   },
   {
    "front": "Groups of like-minded lawmakers organized around a belief or concern that can meet privately but are not officially part of lawmaking",
    "back": "Caucuses"
   },
   {
    "front": "Working alliances among lawmakers; senators’ longer terms let them build longer-lasting ones than House members",
    "back": "Coalitions"
   },
   {
    "front": "Congress’s power to tax and to decide how revenue is spent, since no money can be drawn from the treasury without its approval",
    "back": "Power of the purse"
   },
   {
    "front": "The specific powers expressly listed for Congress in Article I, Section 8 (also called expressed powers)",
    "back": "Enumerated powers"
   },
   {
    "front": "Powers not listed but implied by the listed ones, such as the power to create a bank upheld in McCulloch v. Maryland",
    "back": "Implied powers"
   },
   {
    "front": "Change that broadened democracy by letting the people of each state, not state legislators, elect their senators",
    "back": "Seventeenth Amendment (1913)"
   },
   {
    "front": "Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension)",
    "back": "War Powers Act (1973)"
   },
   {
    "front": "The chamber of 435 members serving 2-year terms, with seats divided among states by population, where revenue bills must start",
    "back": "House of Representatives"
   },
   {
    "front": "The chamber of 100 members, two per state, serving 6-year terms, with one-third up for reelection every two years",
    "back": "Senate"
   },
   {
    "front": "Senate Rule 22: a vote to stop debate and end a filibuster, now requiring three-fifths (60) of senators",
    "back": "Cloture rule"
   },
   {
    "front": "Federal funds earmarked for specific projects in a lawmaker’s home district (“bringing home the bacon”)",
    "back": "Pork-barrel spending"
   },
   {
    "front": "A House mode with relaxed rules and only 100 members needed, which allows longer debate and lets territorial delegates vote",
    "back": "Committee of the Whole"
   },
   {
    "front": "A temporary group of House and Senate members who iron out the differences when the two chambers pass different versions of a bill",
    "back": "Conference committee"
   },
   {
    "front": "The gap when a year’s government spending is larger than its revenue (close to $1 trillion in 2019)",
    "back": "Deficit"
   },
   {
    "front": "A House measure that, once signed by a majority (218 members), forces a bill out of a reluctant committee and onto the floor",
    "back": "Discharge petition"
   },
   {
    "front": "The vice president’s constitutional Senate role: nonvoting except to break a tie, and rarely present today",
    "back": "President of the Senate"
   },
   {
    "front": "A mostly ceremonial Senate post held by the most senior majority-party member, who presides when the vice president is absent",
    "back": "President pro tempore"
   },
   {
    "front": "A nongermane amendment attached to a bill, often to help a member’s own programs or the bill’s political chances",
    "back": "Rider"
   },
   {
    "front": "The powerful House “traffic cop” that assigns bills to committees, schedules debate, and sets the guidelines for debate",
    "back": "Rules Committee"
   },
   {
    "front": "Funding that congressional committees debate and divide up each year (about 38 percent of the 2019 budget)",
    "back": "Discretionary spending"
   },
   {
    "front": "A Senate tactic of speaking for an extremely long time to stall or kill a bill or block a nomination",
    "back": "Filibuster"
   },
   {
    "front": "Directly related to the bill under consideration; the only kind of amendment House members may offer",
    "back": "Germane"
   },
   {
    "front": "A Senate measure to stall a bill or a presidential appointment, often used as a bargaining tool",
    "back": "Hold"
   },
   {
    "front": "Temporary committees formed for a limited time to perform a particular study or investigation",
    "back": "Select committees"
   },
   {
    "front": "The Senate’s real chief legislator, recognized first in debate, who sets the calendar and decides which bills reach the floor",
    "back": "Senate majority leader"
   },
   {
    "front": "The only House leadership position named in the Constitution; the de facto leader of the House majority party",
    "back": "Speaker of the House"
   },
   {
    "front": "The member who introduces a bill and typically assumes authorship of it",
    "back": "Sponsor"
   },
   {
    "front": "Permanent committees with members from both houses that handle long-term issues, such as the one on taxation",
    "back": "Joint committees"
   },
   {
    "front": "Trading votes: backing another member’s bill in return for their vote on your own",
    "back": "Logrolling"
   },
   {
    "front": "Payments required by law for programs like Social Security, Medicare, and Medicaid (over 60 percent of the 2019 budget)",
    "back": "Mandatory spending"
   },
   {
    "front": "A bill covering multiple areas of law or programs, nicknamed a “Christmas Tree bill” when loaded with riders",
    "back": "Omnibus bill"
   },
   {
    "front": "Approval of all senators, requested before the Senate acts, so that even one objection can stall the motion",
    "back": "Unanimous consent"
   },
   {
    "front": "The powerful House-only committee that determines tax policy",
    "back": "Ways and Means Committee"
   },
   {
    "front": "The deputy party leader in charge of party discipline, who tallies votes and pushes members to vote with the party",
    "back": "Whip"
   },
   {
    "front": "Voting to reflect the will of your constituents; common especially in the House",
    "back": "Delegate model"
   },
   {
    "front": "Voting by your own best judgment, regardless of how constituents view an issue; common especially in the Senate",
    "back": "Trustee model"
   },
   {
    "front": "Blending the other two approaches: making political calculations, but following strong public opinion when it exists",
    "back": "Politico model"
   },
   {
    "front": "Drawing illogical district lines to give one party the advantage",
    "back": "Gerrymandering"
   },
   {
    "front": "Intentionally drawing legislative districts on the basis of race",
    "back": "Racial gerrymandering"
   },
   {
    "front": "The “congestion” of opposing forces that prevents ideas from moving forward, worsened by intensifying partisanship",
    "back": "Gridlock"
   },
   {
    "front": "An executive who has not won reelection or who is near the end of a second term",
    "back": "“Lame duck” president"
   },
   {
    "front": "The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish",
    "back": "“One person-one vote” principle"
   },
   {
    "front": "A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent",
    "back": "Swing district"
   },
   {
    "front": "Must-know case (1962): the Court can rule on whether legislative districts are constitutional; Tennessee’s districts were 60 years out of date",
    "back": "Baker v. Carr (1962)"
   },
   {
    "front": "Must-know case (1993): a district drawn only by race, North Carolina’s snake-like “I-85 District,” violated equal protection",
    "back": "Shaw v. Reno (1993)"
   },
   {
    "front": "Permanent committees focused on one policy area, where members become experts",
    "back": "Standing committees"
   },
   {
    "front": "The president’s budgeting arm, created in the 1970s and headed by the president’s “accountant”",
    "back": "Office of Management and Budget (OMB)"
   },
   {
    "front": "Nonpartisan congressional accountants who analyze the budget and check the president’s OMB",
    "back": "Congressional Budget Office (CBO)"
   },
   {
    "front": "A district a party consistently wins by more than 55 percent of the vote",
    "back": "Safe seat"
   },
   {
    "front": "When the president is from one party and the House and/or Senate is controlled by the other",
    "back": "Divided government"
   },
   {
    "front": "Article I clause Congress has used to regulate a wide range of issues, from emissions to the Affordable Care Act",
    "back": "Commerce clause"
   }
  ],
  "quiz": [
   {
    "sourceId": "advice",
    "q": "Which term matches: “The Senate’s power to approve or reject treaties and major presidential appointees such as Cabinet secretaries and federal judges”?",
    "choices": [
     "Advice and consent",
     "Enumerated powers",
     "Senate",
     "Necessary and proper clause"
    ],
    "answer": 0,
    "explain": "Advice and consent: The Senate’s power to approve or reject treaties and major presidential appointees such as Cabinet secretaries and federal judges (book p. 107)."
   },
   {
    "sourceId": "advice",
    "q": "Which description matches “Advice and consent”?",
    "choices": [
     "The Senate’s power to approve or reject treaties and major presidential appointees such as Cabinet secretaries and federal judges",
     "The specific powers expressly listed for Congress in Article I, Section 8 (also called expressed powers)",
     "The chamber of 100 members, two per state, serving 6-year terms, with one-third up for reelection every two years",
     "The “elastic clause” at the end of Article I’s list that lets Congress make all laws needed to carry out its listed powers"
    ],
    "answer": 0,
    "explain": "Advice and consent: The Senate’s power to approve or reject treaties and major presidential appointees such as Cabinet secretaries and federal judges (book p. 107)."
   },
   {
    "sourceId": "bicameral",
    "q": "Which term matches: “Having two houses; the legislature’s design that came out of the Great Compromise between small and large states”?",
    "choices": [
     "Bicameral",
     "Seventeenth Amendment (1913)",
     "Coalitions",
     "Caucuses"
    ],
    "answer": 0,
    "explain": "Bicameral: Having two houses; the legislature’s design that came out of the Great Compromise between small and large states (book p. 100)."
   },
   {
    "sourceId": "bicameral",
    "q": "Which description matches “Bicameral”?",
    "choices": [
     "Having two houses; the legislature’s design that came out of the Great Compromise between small and large states",
     "Change that broadened democracy by letting the people of each state, not state legislators, elect their senators",
     "Working alliances among lawmakers; senators’ longer terms let them build longer-lasting ones than House members",
     "Groups of like-minded lawmakers organized around a belief or concern that can meet privately but are not officially part of lawmaking"
    ],
    "answer": 0,
    "explain": "Bicameral: Having two houses; the legislature’s design that came out of the Great Compromise between small and large states (book p. 100)."
   },
   {
    "sourceId": "nandp",
    "q": "Which term matches: “The “elastic clause” at the end of Article I’s list that lets Congress make all laws needed to carry out its listed powers”?",
    "choices": [
     "Necessary and proper clause",
     "Enumerated powers",
     "Power of the purse",
     "War Powers Act (1973)"
    ],
    "answer": 0,
    "explain": "Necessary and proper clause: The “elastic clause” at the end of Article I’s list that lets Congress make all laws needed to carry out its listed powers (book p. 106)."
   },
   {
    "sourceId": "nandp",
    "q": "Which description matches “Necessary and proper clause”?",
    "choices": [
     "The “elastic clause” at the end of Article I’s list that lets Congress make all laws needed to carry out its listed powers",
     "The specific powers expressly listed for Congress in Article I, Section 8 (also called expressed powers)",
     "Congress’s power to tax and to decide how revenue is spent, since no money can be drawn from the treasury without its approval",
     "Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension)"
    ],
    "answer": 0,
    "explain": "Necessary and proper clause: The “elastic clause” at the end of Article I’s list that lets Congress make all laws needed to carry out its listed powers (book p. 106)."
   },
   {
    "sourceId": "caucuses",
    "q": "Which term matches: “Groups of like-minded lawmakers organized around a belief or concern that can meet privately but are not officially part of lawmaking”?",
    "choices": [
     "Caucuses",
     "Seventeenth Amendment (1913)",
     "Bicameral",
     "Coalitions"
    ],
    "answer": 0,
    "explain": "Caucuses: Groups of like-minded lawmakers organized around a belief or concern that can meet privately but are not officially part of lawmaking (book p. 103)."
   },
   {
    "sourceId": "caucuses",
    "q": "Which description matches “Caucuses”?",
    "choices": [
     "Groups of like-minded lawmakers organized around a belief or concern that can meet privately but are not officially part of lawmaking",
     "Change that broadened democracy by letting the people of each state, not state legislators, elect their senators",
     "Having two houses; the legislature’s design that came out of the Great Compromise between small and large states",
     "Working alliances among lawmakers; senators’ longer terms let them build longer-lasting ones than House members"
    ],
    "answer": 0,
    "explain": "Caucuses: Groups of like-minded lawmakers organized around a belief or concern that can meet privately but are not officially part of lawmaking (book p. 103)."
   },
   {
    "sourceId": "coalitions",
    "q": "Which term matches: “Working alliances among lawmakers; senators’ longer terms let them build longer-lasting ones than House members”?",
    "choices": [
     "Coalitions",
     "Caucuses",
     "Bicameral",
     "Seventeenth Amendment (1913)"
    ],
    "answer": 0,
    "explain": "Coalitions: Working alliances among lawmakers; senators’ longer terms let them build longer-lasting ones than House members (book p. 104)."
   },
   {
    "sourceId": "coalitions",
    "q": "Which description matches “Coalitions”?",
    "choices": [
     "Working alliances among lawmakers; senators’ longer terms let them build longer-lasting ones than House members",
     "Groups of like-minded lawmakers organized around a belief or concern that can meet privately but are not officially part of lawmaking",
     "Having two houses; the legislature’s design that came out of the Great Compromise between small and large states",
     "Change that broadened democracy by letting the people of each state, not state legislators, elect their senators"
    ],
    "answer": 0,
    "explain": "Coalitions: Working alliances among lawmakers; senators’ longer terms let them build longer-lasting ones than House members (book p. 104)."
   },
   {
    "sourceId": "purse",
    "q": "Which term matches: “Congress’s power to tax and to decide how revenue is spent, since no money can be drawn from the treasury without its approval”?",
    "choices": [
     "Power of the purse",
     "Implied powers",
     "War Powers Act (1973)",
     "Necessary and proper clause"
    ],
    "answer": 0,
    "explain": "Power of the purse: Congress’s power to tax and to decide how revenue is spent, since no money can be drawn from the treasury without its approval (book p. 104)."
   },
   {
    "sourceId": "purse",
    "q": "Which description matches “Power of the purse”?",
    "choices": [
     "Congress’s power to tax and to decide how revenue is spent, since no money can be drawn from the treasury without its approval",
     "Powers not listed but implied by the listed ones, such as the power to create a bank upheld in McCulloch v. Maryland",
     "Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension)",
     "The “elastic clause” at the end of Article I’s list that lets Congress make all laws needed to carry out its listed powers"
    ],
    "answer": 0,
    "explain": "Power of the purse: Congress’s power to tax and to decide how revenue is spent, since no money can be drawn from the treasury without its approval (book p. 104)."
   },
   {
    "sourceId": "enumerated",
    "q": "Which term matches: “The specific powers expressly listed for Congress in Article I, Section 8 (also called expressed powers)”?",
    "choices": [
     "Enumerated powers",
     "War Powers Act (1973)",
     "Power of the purse",
     "Implied powers"
    ],
    "answer": 0,
    "explain": "Enumerated powers: The specific powers expressly listed for Congress in Article I, Section 8 (also called expressed powers) (book p. 104)."
   },
   {
    "sourceId": "enumerated",
    "q": "Which description matches “Enumerated powers”?",
    "choices": [
     "The specific powers expressly listed for Congress in Article I, Section 8 (also called expressed powers)",
     "Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension)",
     "Congress’s power to tax and to decide how revenue is spent, since no money can be drawn from the treasury without its approval",
     "Powers not listed but implied by the listed ones, such as the power to create a bank upheld in McCulloch v. Maryland"
    ],
    "answer": 0,
    "explain": "Enumerated powers: The specific powers expressly listed for Congress in Article I, Section 8 (also called expressed powers) (book p. 104)."
   },
   {
    "sourceId": "implied",
    "q": "Which term matches: “Powers not listed but implied by the listed ones, such as the power to create a bank upheld in McCulloch v. Maryland”?",
    "choices": [
     "Implied powers",
     "Enumerated powers",
     "Power of the purse",
     "War Powers Act (1973)"
    ],
    "answer": 0,
    "explain": "Implied powers: Powers not listed but implied by the listed ones, such as the power to create a bank upheld in McCulloch v. Maryland (book p. 106)."
   },
   {
    "sourceId": "implied",
    "q": "Which description matches “Implied powers”?",
    "choices": [
     "Powers not listed but implied by the listed ones, such as the power to create a bank upheld in McCulloch v. Maryland",
     "The specific powers expressly listed for Congress in Article I, Section 8 (also called expressed powers)",
     "Congress’s power to tax and to decide how revenue is spent, since no money can be drawn from the treasury without its approval",
     "Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension)"
    ],
    "answer": 0,
    "explain": "Implied powers: Powers not listed but implied by the listed ones, such as the power to create a bank upheld in McCulloch v. Maryland (book p. 106)."
   },
   {
    "sourceId": "amend17",
    "q": "Which term matches: “Change that broadened democracy by letting the people of each state, not state legislators, elect their senators”?",
    "choices": [
     "Seventeenth Amendment (1913)",
     "Bicameral",
     "Caucuses",
     "Coalitions"
    ],
    "answer": 0,
    "explain": "Seventeenth Amendment (1913): Change that broadened democracy by letting the people of each state, not state legislators, elect their senators (book p. 101)."
   },
   {
    "sourceId": "amend17",
    "q": "Which description matches “Seventeenth Amendment (1913)”?",
    "choices": [
     "Change that broadened democracy by letting the people of each state, not state legislators, elect their senators",
     "Having two houses; the legislature’s design that came out of the Great Compromise between small and large states",
     "Groups of like-minded lawmakers organized around a belief or concern that can meet privately but are not officially part of lawmaking",
     "Working alliances among lawmakers; senators’ longer terms let them build longer-lasting ones than House members"
    ],
    "answer": 0,
    "explain": "Seventeenth Amendment (1913): Change that broadened democracy by letting the people of each state, not state legislators, elect their senators (book p. 101)."
   },
   {
    "sourceId": "warpowers",
    "q": "Which term matches: “Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension)”?",
    "choices": [
     "War Powers Act (1973)",
     "Necessary and proper clause",
     "Power of the purse",
     "Enumerated powers"
    ],
    "answer": 0,
    "explain": "War Powers Act (1973): Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension) (book p. 106)."
   },
   {
    "sourceId": "warpowers",
    "q": "Which description matches “War Powers Act (1973)”?",
    "choices": [
     "Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension)",
     "The “elastic clause” at the end of Article I’s list that lets Congress make all laws needed to carry out its listed powers",
     "Congress’s power to tax and to decide how revenue is spent, since no money can be drawn from the treasury without its approval",
     "The specific powers expressly listed for Congress in Article I, Section 8 (also called expressed powers)"
    ],
    "answer": 0,
    "explain": "War Powers Act (1973): Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension) (book p. 106)."
   },
   {
    "sourceId": "house",
    "q": "Which term matches: “The chamber of 435 members serving 2-year terms, with seats divided among states by population, where revenue bills must start”?",
    "choices": [
     "House of Representatives",
     "Senate",
     "War Powers Act (1973)",
     "Caucuses"
    ],
    "answer": 0,
    "explain": "House of Representatives: The chamber of 435 members serving 2-year terms, with seats divided among states by population, where revenue bills must start (book p. 102)."
   },
   {
    "sourceId": "house",
    "q": "Which description matches “House of Representatives”?",
    "choices": [
     "The chamber of 435 members serving 2-year terms, with seats divided among states by population, where revenue bills must start",
     "The chamber of 100 members, two per state, serving 6-year terms, with one-third up for reelection every two years",
     "Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension)",
     "Groups of like-minded lawmakers organized around a belief or concern that can meet privately but are not officially part of lawmaking"
    ],
    "answer": 0,
    "explain": "House of Representatives: The chamber of 435 members serving 2-year terms, with seats divided among states by population, where revenue bills must start (book p. 102)."
   },
   {
    "sourceId": "senate",
    "q": "Which term matches: “The chamber of 100 members, two per state, serving 6-year terms, with one-third up for reelection every two years”?",
    "choices": [
     "Senate",
     "House of Representatives",
     "Seventeenth Amendment (1913)",
     "War Powers Act (1973)"
    ],
    "answer": 0,
    "explain": "Senate: The chamber of 100 members, two per state, serving 6-year terms, with one-third up for reelection every two years (book p. 102)."
   },
   {
    "sourceId": "senate",
    "q": "Which description matches “Senate”?",
    "choices": [
     "The chamber of 100 members, two per state, serving 6-year terms, with one-third up for reelection every two years",
     "The chamber of 435 members serving 2-year terms, with seats divided among states by population, where revenue bills must start",
     "Change that broadened democracy by letting the people of each state, not state legislators, elect their senators",
     "Law requiring the president to inform Congress within 48 hours of sending forces into combat and Congress to vote within 60 days (with a possible 30-day extension)"
    ],
    "answer": 0,
    "explain": "Senate: The chamber of 100 members, two per state, serving 6-year terms, with one-third up for reelection every two years (book p. 102)."
   },
   {
    "sourceId": "cloture",
    "q": "Which term matches: “Senate Rule 22: a vote to stop debate and end a filibuster, now requiring three-fifths (60) of senators”?",
    "choices": [
     "Cloture rule",
     "Hold",
     "Filibuster",
     "Unanimous consent"
    ],
    "answer": 0,
    "explain": "Cloture rule: Senate Rule 22: a vote to stop debate and end a filibuster, now requiring three-fifths (60) of senators (book p. 115)."
   },
   {
    "sourceId": "cloture",
    "q": "Which description matches “Cloture rule”?",
    "choices": [
     "Senate Rule 22: a vote to stop debate and end a filibuster, now requiring three-fifths (60) of senators",
     "A Senate measure to stall a bill or a presidential appointment, often used as a bargaining tool",
     "A Senate tactic of speaking for an extremely long time to stall or kill a bill or block a nomination",
     "Approval of all senators, requested before the Senate acts, so that even one objection can stall the motion"
    ],
    "answer": 0,
    "explain": "Cloture rule: Senate Rule 22: a vote to stop debate and end a filibuster, now requiring three-fifths (60) of senators (book p. 115)."
   },
   {
    "sourceId": "pork",
    "q": "Which term matches: “Federal funds earmarked for specific projects in a lawmaker’s home district (“bringing home the bacon”)”?",
    "choices": [
     "Pork-barrel spending",
     "Logrolling",
     "Sponsor",
     "Rider"
    ],
    "answer": 0,
    "explain": "Pork-barrel spending: Federal funds earmarked for specific projects in a lawmaker’s home district (“bringing home the bacon”) (book p. 117)."
   },
   {
    "sourceId": "pork",
    "q": "Which description matches “Pork-barrel spending”?",
    "choices": [
     "Federal funds earmarked for specific projects in a lawmaker’s home district (“bringing home the bacon”)",
     "Trading votes: backing another member’s bill in return for their vote on your own",
     "The member who introduces a bill and typically assumes authorship of it",
     "A nongermane amendment attached to a bill, often to help a member’s own programs or the bill’s political chances"
    ],
    "answer": 0,
    "explain": "Pork-barrel spending: Federal funds earmarked for specific projects in a lawmaker’s home district (“bringing home the bacon”) (book p. 117)."
   },
   {
    "sourceId": "cotw",
    "q": "Which term matches: “A House mode with relaxed rules and only 100 members needed, which allows longer debate and lets territorial delegates vote”?",
    "choices": [
     "Committee of the Whole",
     "Rules Committee",
     "Discharge petition",
     "Germane"
    ],
    "answer": 0,
    "explain": "Committee of the Whole: A House mode with relaxed rules and only 100 members needed, which allows longer debate and lets territorial delegates vote (book p. 113)."
   },
   {
    "sourceId": "cotw",
    "q": "Which description matches “Committee of the Whole”?",
    "choices": [
     "A House mode with relaxed rules and only 100 members needed, which allows longer debate and lets territorial delegates vote",
     "The powerful House “traffic cop” that assigns bills to committees, schedules debate, and sets the guidelines for debate",
     "A House measure that, once signed by a majority (218 members), forces a bill out of a reluctant committee and onto the floor",
     "Directly related to the bill under consideration; the only kind of amendment House members may offer"
    ],
    "answer": 0,
    "explain": "Committee of the Whole: A House mode with relaxed rules and only 100 members needed, which allows longer debate and lets territorial delegates vote (book p. 113)."
   },
   {
    "sourceId": "conference",
    "q": "Which term matches: “A temporary group of House and Senate members who iron out the differences when the two chambers pass different versions of a bill”?",
    "choices": [
     "Conference committee",
     "Ways and Means Committee",
     "Select committees",
     "Joint committees"
    ],
    "answer": 0,
    "explain": "Conference committee: A temporary group of House and Senate members who iron out the differences when the two chambers pass different versions of a bill (book p. 112)."
   },
   {
    "sourceId": "conference",
    "q": "Which description matches “Conference committee”?",
    "choices": [
     "A temporary group of House and Senate members who iron out the differences when the two chambers pass different versions of a bill",
     "The powerful House-only committee that determines tax policy",
     "Temporary committees formed for a limited time to perform a particular study or investigation",
     "Permanent committees with members from both houses that handle long-term issues, such as the one on taxation"
    ],
    "answer": 0,
    "explain": "Conference committee: A temporary group of House and Senate members who iron out the differences when the two chambers pass different versions of a bill (book p. 112)."
   },
   {
    "sourceId": "deficit",
    "q": "Which term matches: “The gap when a year’s government spending is larger than its revenue (close to $1 trillion in 2019)”?",
    "choices": [
     "Deficit",
     "Mandatory spending",
     "Discretionary spending",
     "Select committees"
    ],
    "answer": 0,
    "explain": "Deficit: The gap when a year’s government spending is larger than its revenue (close to $1 trillion in 2019) (book p. 120)."
   },
   {
    "sourceId": "deficit",
    "q": "Which description matches “Deficit”?",
    "choices": [
     "The gap when a year’s government spending is larger than its revenue (close to $1 trillion in 2019)",
     "Payments required by law for programs like Social Security, Medicare, and Medicaid (over 60 percent of the 2019 budget)",
     "Funding that congressional committees debate and divide up each year (about 38 percent of the 2019 budget)",
     "Temporary committees formed for a limited time to perform a particular study or investigation"
    ],
    "answer": 0,
    "explain": "Deficit: The gap when a year’s government spending is larger than its revenue (close to $1 trillion in 2019) (book p. 120)."
   },
   {
    "sourceId": "discharge",
    "q": "Which term matches: “A House measure that, once signed by a majority (218 members), forces a bill out of a reluctant committee and onto the floor”?",
    "choices": [
     "Discharge petition",
     "Germane",
     "Rules Committee",
     "Committee of the Whole"
    ],
    "answer": 0,
    "explain": "Discharge petition: A House measure that, once signed by a majority (218 members), forces a bill out of a reluctant committee and onto the floor (book p. 114)."
   },
   {
    "sourceId": "discharge",
    "q": "Which description matches “Discharge petition”?",
    "choices": [
     "A House measure that, once signed by a majority (218 members), forces a bill out of a reluctant committee and onto the floor",
     "Directly related to the bill under consideration; the only kind of amendment House members may offer",
     "The powerful House “traffic cop” that assigns bills to committees, schedules debate, and sets the guidelines for debate",
     "A House mode with relaxed rules and only 100 members needed, which allows longer debate and lets territorial delegates vote"
    ],
    "answer": 0,
    "explain": "Discharge petition: A House measure that, once signed by a majority (218 members), forces a bill out of a reluctant committee and onto the floor (book p. 114)."
   },
   {
    "sourceId": "presofsenate",
    "q": "Which term matches: “The vice president’s constitutional Senate role: nonvoting except to break a tie, and rarely present today”?",
    "choices": [
     "President of the Senate",
     "Senate majority leader",
     "Speaker of the House",
     "Whip"
    ],
    "answer": 0,
    "explain": "President of the Senate: The vice president’s constitutional Senate role: nonvoting except to break a tie, and rarely present today (book p. 110)."
   },
   {
    "sourceId": "presofsenate",
    "q": "Which description matches “President of the Senate”?",
    "choices": [
     "The vice president’s constitutional Senate role: nonvoting except to break a tie, and rarely present today",
     "The Senate’s real chief legislator, recognized first in debate, who sets the calendar and decides which bills reach the floor",
     "The only House leadership position named in the Constitution; the de facto leader of the House majority party",
     "The deputy party leader in charge of party discipline, who tallies votes and pushes members to vote with the party"
    ],
    "answer": 0,
    "explain": "President of the Senate: The vice president’s constitutional Senate role: nonvoting except to break a tie, and rarely present today (book p. 110)."
   },
   {
    "sourceId": "protem",
    "q": "Which term matches: “A mostly ceremonial Senate post held by the most senior majority-party member, who presides when the vice president is absent”?",
    "choices": [
     "President pro tempore",
     "Speaker of the House",
     "Senate majority leader",
     "President of the Senate"
    ],
    "answer": 0,
    "explain": "President pro tempore: A mostly ceremonial Senate post held by the most senior majority-party member, who presides when the vice president is absent (book p. 110)."
   },
   {
    "sourceId": "protem",
    "q": "Which description matches “President pro tempore”?",
    "choices": [
     "A mostly ceremonial Senate post held by the most senior majority-party member, who presides when the vice president is absent",
     "The only House leadership position named in the Constitution; the de facto leader of the House majority party",
     "The Senate’s real chief legislator, recognized first in debate, who sets the calendar and decides which bills reach the floor",
     "The vice president’s constitutional Senate role: nonvoting except to break a tie, and rarely present today"
    ],
    "answer": 0,
    "explain": "President pro tempore: A mostly ceremonial Senate post held by the most senior majority-party member, who presides when the vice president is absent (book p. 110)."
   },
   {
    "sourceId": "rider",
    "q": "Which term matches: “A nongermane amendment attached to a bill, often to help a member’s own programs or the bill’s political chances”?",
    "choices": [
     "Rider",
     "Omnibus bill",
     "Sponsor",
     "Logrolling"
    ],
    "answer": 0,
    "explain": "Rider: A nongermane amendment attached to a bill, often to help a member’s own programs or the bill’s political chances (book p. 116)."
   },
   {
    "sourceId": "rider",
    "q": "Which description matches “Rider”?",
    "choices": [
     "A nongermane amendment attached to a bill, often to help a member’s own programs or the bill’s political chances",
     "A bill covering multiple areas of law or programs, nicknamed a “Christmas Tree bill” when loaded with riders",
     "The member who introduces a bill and typically assumes authorship of it",
     "Trading votes: backing another member’s bill in return for their vote on your own"
    ],
    "answer": 0,
    "explain": "Rider: A nongermane amendment attached to a bill, often to help a member’s own programs or the bill’s political chances (book p. 116)."
   },
   {
    "sourceId": "rules",
    "q": "Which term matches: “The powerful House “traffic cop” that assigns bills to committees, schedules debate, and sets the guidelines for debate”?",
    "choices": [
     "Rules Committee",
     "Germane",
     "Committee of the Whole",
     "Discharge petition"
    ],
    "answer": 0,
    "explain": "Rules Committee: The powerful House “traffic cop” that assigns bills to committees, schedules debate, and sets the guidelines for debate (book p. 113)."
   },
   {
    "sourceId": "rules",
    "q": "Which description matches “Rules Committee”?",
    "choices": [
     "The powerful House “traffic cop” that assigns bills to committees, schedules debate, and sets the guidelines for debate",
     "Directly related to the bill under consideration; the only kind of amendment House members may offer",
     "A House mode with relaxed rules and only 100 members needed, which allows longer debate and lets territorial delegates vote",
     "A House measure that, once signed by a majority (218 members), forces a bill out of a reluctant committee and onto the floor"
    ],
    "answer": 0,
    "explain": "Rules Committee: The powerful House “traffic cop” that assigns bills to committees, schedules debate, and sets the guidelines for debate (book p. 113)."
   },
   {
    "sourceId": "discretionary",
    "q": "Which term matches: “Funding that congressional committees debate and divide up each year (about 38 percent of the 2019 budget)”?",
    "choices": [
     "Discretionary spending",
     "Deficit",
     "Mandatory spending",
     "Pork-barrel spending"
    ],
    "answer": 0,
    "explain": "Discretionary spending: Funding that congressional committees debate and divide up each year (about 38 percent of the 2019 budget) (book p. 121)."
   },
   {
    "sourceId": "discretionary",
    "q": "Which description matches “Discretionary spending”?",
    "choices": [
     "Funding that congressional committees debate and divide up each year (about 38 percent of the 2019 budget)",
     "The gap when a year’s government spending is larger than its revenue (close to $1 trillion in 2019)",
     "Payments required by law for programs like Social Security, Medicare, and Medicaid (over 60 percent of the 2019 budget)",
     "Federal funds earmarked for specific projects in a lawmaker’s home district (“bringing home the bacon”)"
    ],
    "answer": 0,
    "explain": "Discretionary spending: Funding that congressional committees debate and divide up each year (about 38 percent of the 2019 budget) (book p. 121)."
   },
   {
    "sourceId": "filibuster",
    "q": "Which term matches: “A Senate tactic of speaking for an extremely long time to stall or kill a bill or block a nomination”?",
    "choices": [
     "Filibuster",
     "Hold",
     "Cloture rule",
     "Unanimous consent"
    ],
    "answer": 0,
    "explain": "Filibuster: A Senate tactic of speaking for an extremely long time to stall or kill a bill or block a nomination (book p. 114)."
   },
   {
    "sourceId": "filibuster",
    "q": "Which description matches “Filibuster”?",
    "choices": [
     "A Senate tactic of speaking for an extremely long time to stall or kill a bill or block a nomination",
     "A Senate measure to stall a bill or a presidential appointment, often used as a bargaining tool",
     "Senate Rule 22: a vote to stop debate and end a filibuster, now requiring three-fifths (60) of senators",
     "Approval of all senators, requested before the Senate acts, so that even one objection can stall the motion"
    ],
    "answer": 0,
    "explain": "Filibuster: A Senate tactic of speaking for an extremely long time to stall or kill a bill or block a nomination (book p. 114)."
   },
   {
    "sourceId": "germane",
    "q": "Which term matches: “Directly related to the bill under consideration; the only kind of amendment House members may offer”?",
    "choices": [
     "Germane",
     "Discharge petition",
     "Rules Committee",
     "Committee of the Whole"
    ],
    "answer": 0,
    "explain": "Germane: Directly related to the bill under consideration; the only kind of amendment House members may offer (book p. 113)."
   },
   {
    "sourceId": "germane",
    "q": "Which description matches “Germane”?",
    "choices": [
     "Directly related to the bill under consideration; the only kind of amendment House members may offer",
     "A House measure that, once signed by a majority (218 members), forces a bill out of a reluctant committee and onto the floor",
     "The powerful House “traffic cop” that assigns bills to committees, schedules debate, and sets the guidelines for debate",
     "A House mode with relaxed rules and only 100 members needed, which allows longer debate and lets territorial delegates vote"
    ],
    "answer": 0,
    "explain": "Germane: Directly related to the bill under consideration; the only kind of amendment House members may offer (book p. 113)."
   },
   {
    "sourceId": "hold",
    "q": "Which term matches: “A Senate measure to stall a bill or a presidential appointment, often used as a bargaining tool”?",
    "choices": [
     "Hold",
     "Unanimous consent",
     "Cloture rule",
     "Filibuster"
    ],
    "answer": 0,
    "explain": "Hold: A Senate measure to stall a bill or a presidential appointment, often used as a bargaining tool (book p. 115)."
   },
   {
    "sourceId": "hold",
    "q": "Which description matches “Hold”?",
    "choices": [
     "A Senate measure to stall a bill or a presidential appointment, often used as a bargaining tool",
     "Approval of all senators, requested before the Senate acts, so that even one objection can stall the motion",
     "Senate Rule 22: a vote to stop debate and end a filibuster, now requiring three-fifths (60) of senators",
     "A Senate tactic of speaking for an extremely long time to stall or kill a bill or block a nomination"
    ],
    "answer": 0,
    "explain": "Hold: A Senate measure to stall a bill or a presidential appointment, often used as a bargaining tool (book p. 115)."
   },
   {
    "sourceId": "select",
    "q": "Which term matches: “Temporary committees formed for a limited time to perform a particular study or investigation”?",
    "choices": [
     "Select committees",
     "Joint committees",
     "Conference committee",
     "Ways and Means Committee"
    ],
    "answer": 0,
    "explain": "Select committees: Temporary committees formed for a limited time to perform a particular study or investigation (book p. 112)."
   },
   {
    "sourceId": "select",
    "q": "Which description matches “Select committees”?",
    "choices": [
     "Temporary committees formed for a limited time to perform a particular study or investigation",
     "Permanent committees with members from both houses that handle long-term issues, such as the one on taxation",
     "A temporary group of House and Senate members who iron out the differences when the two chambers pass different versions of a bill",
     "The powerful House-only committee that determines tax policy"
    ],
    "answer": 0,
    "explain": "Select committees: Temporary committees formed for a limited time to perform a particular study or investigation (book p. 112)."
   },
   {
    "sourceId": "majleader",
    "q": "Which term matches: “The Senate’s real chief legislator, recognized first in debate, who sets the calendar and decides which bills reach the floor”?",
    "choices": [
     "Senate majority leader",
     "President of the Senate",
     "Whip",
     "President pro tempore"
    ],
    "answer": 0,
    "explain": "Senate majority leader: The Senate’s real chief legislator, recognized first in debate, who sets the calendar and decides which bills reach the floor (book p. 110)."
   },
   {
    "sourceId": "majleader",
    "q": "What is the Senate majority leader?",
    "choices": [
     "The Senate’s real chief legislator, recognized first in debate, who sets the calendar and decides which bills reach the floor",
     "The vice president’s constitutional Senate role: nonvoting except to break a tie, and rarely present today",
     "The deputy party leader in charge of party discipline, who tallies votes and pushes members to vote with the party",
     "A mostly ceremonial Senate post held by the most senior majority-party member, who presides when the vice president is absent"
    ],
    "answer": 0,
    "explain": "Senate majority leader: The Senate’s real chief legislator, recognized first in debate, who sets the calendar and decides which bills reach the floor (book p. 110)."
   },
   {
    "sourceId": "speaker",
    "q": "Which term matches: “The only House leadership position named in the Constitution; the de facto leader of the House majority party”?",
    "choices": [
     "Speaker of the House",
     "President pro tempore",
     "President of the Senate",
     "Whip"
    ],
    "answer": 0,
    "explain": "Speaker of the House: The only House leadership position named in the Constitution; the de facto leader of the House majority party (book p. 109)."
   },
   {
    "sourceId": "speaker",
    "q": "What is the Speaker of the House?",
    "choices": [
     "The only House leadership position named in the Constitution; the de facto leader of the House majority party",
     "A mostly ceremonial Senate post held by the most senior majority-party member, who presides when the vice president is absent",
     "The vice president’s constitutional Senate role: nonvoting except to break a tie, and rarely present today",
     "The deputy party leader in charge of party discipline, who tallies votes and pushes members to vote with the party"
    ],
    "answer": 0,
    "explain": "Speaker of the House: The only House leadership position named in the Constitution; the de facto leader of the House majority party (book p. 109)."
   },
   {
    "sourceId": "sponsor",
    "q": "Which term matches: “The member who introduces a bill and typically assumes authorship of it”?",
    "choices": [
     "Sponsor",
     "Rider",
     "Logrolling",
     "Pork-barrel spending"
    ],
    "answer": 0,
    "explain": "Sponsor: The member who introduces a bill and typically assumes authorship of it (book p. 116)."
   },
   {
    "sourceId": "sponsor",
    "q": "What is a bill’s sponsor?",
    "choices": [
     "The member who introduces a bill and typically assumes authorship of it",
     "A nongermane amendment attached to a bill, often to help a member’s own programs or the bill’s political chances",
     "Trading votes: backing another member’s bill in return for their vote on your own",
     "Federal funds earmarked for specific projects in a lawmaker’s home district (“bringing home the bacon”)"
    ],
    "answer": 0,
    "explain": "Sponsor: The member who introduces a bill and typically assumes authorship of it (book p. 116)."
   },
   {
    "sourceId": "joint",
    "q": "Which term matches: “Permanent committees with members from both houses that handle long-term issues, such as the one on taxation”?",
    "choices": [
     "Joint committees",
     "Select committees",
     "Conference committee",
     "Ways and Means Committee"
    ],
    "answer": 0,
    "explain": "Joint committees: Permanent committees with members from both houses that handle long-term issues, such as the one on taxation (book p. 112)."
   },
   {
    "sourceId": "joint",
    "q": "Which description matches “Joint committees”?",
    "choices": [
     "Permanent committees with members from both houses that handle long-term issues, such as the one on taxation",
     "Temporary committees formed for a limited time to perform a particular study or investigation",
     "A temporary group of House and Senate members who iron out the differences when the two chambers pass different versions of a bill",
     "The powerful House-only committee that determines tax policy"
    ],
    "answer": 0,
    "explain": "Joint committees: Permanent committees with members from both houses that handle long-term issues, such as the one on taxation (book p. 112)."
   },
   {
    "sourceId": "logrolling",
    "q": "Which term matches: “Trading votes: backing another member’s bill in return for their vote on your own”?",
    "choices": [
     "Logrolling",
     "Omnibus bill",
     "Pork-barrel spending",
     "Rider"
    ],
    "answer": 0,
    "explain": "Logrolling: Trading votes: backing another member’s bill in return for their vote on your own (book p. 119)."
   },
   {
    "sourceId": "logrolling",
    "q": "Which description matches “Logrolling”?",
    "choices": [
     "Trading votes: backing another member’s bill in return for their vote on your own",
     "A bill covering multiple areas of law or programs, nicknamed a “Christmas Tree bill” when loaded with riders",
     "Federal funds earmarked for specific projects in a lawmaker’s home district (“bringing home the bacon”)",
     "A nongermane amendment attached to a bill, often to help a member’s own programs or the bill’s political chances"
    ],
    "answer": 0,
    "explain": "Logrolling: Trading votes: backing another member’s bill in return for their vote on your own (book p. 119)."
   },
   {
    "sourceId": "mandatory",
    "q": "Which term matches: “Payments required by law for programs like Social Security, Medicare, and Medicaid (over 60 percent of the 2019 budget)”?",
    "choices": [
     "Mandatory spending",
     "Discretionary spending",
     "Deficit",
     "Ways and Means Committee"
    ],
    "answer": 0,
    "explain": "Mandatory spending: Payments required by law for programs like Social Security, Medicare, and Medicaid (over 60 percent of the 2019 budget) (book p. 120)."
   },
   {
    "sourceId": "mandatory",
    "q": "Which description matches “Mandatory spending”?",
    "choices": [
     "Payments required by law for programs like Social Security, Medicare, and Medicaid (over 60 percent of the 2019 budget)",
     "Funding that congressional committees debate and divide up each year (about 38 percent of the 2019 budget)",
     "The gap when a year’s government spending is larger than its revenue (close to $1 trillion in 2019)",
     "The powerful House-only committee that determines tax policy"
    ],
    "answer": 0,
    "explain": "Mandatory spending: Payments required by law for programs like Social Security, Medicare, and Medicaid (over 60 percent of the 2019 budget) (book p. 120)."
   },
   {
    "sourceId": "omnibus",
    "q": "Which term matches: “A bill covering multiple areas of law or programs, nicknamed a “Christmas Tree bill” when loaded with riders”?",
    "choices": [
     "Omnibus bill",
     "Pork-barrel spending",
     "Sponsor",
     "Logrolling"
    ],
    "answer": 0,
    "explain": "Omnibus bill: A bill covering multiple areas of law or programs, nicknamed a “Christmas Tree bill” when loaded with riders (book p. 117)."
   },
   {
    "sourceId": "omnibus",
    "q": "What is an omnibus bill?",
    "choices": [
     "A bill covering multiple areas of law or programs, nicknamed a “Christmas Tree bill” when loaded with riders",
     "Federal funds earmarked for specific projects in a lawmaker’s home district (“bringing home the bacon”)",
     "The member who introduces a bill and typically assumes authorship of it",
     "Trading votes: backing another member’s bill in return for their vote on your own"
    ],
    "answer": 0,
    "explain": "Omnibus bill: A bill covering multiple areas of law or programs, nicknamed a “Christmas Tree bill” when loaded with riders (book p. 117)."
   },
   {
    "sourceId": "unanimous",
    "q": "Which term matches: “Approval of all senators, requested before the Senate acts, so that even one objection can stall the motion”?",
    "choices": [
     "Unanimous consent",
     "Filibuster",
     "Cloture rule",
     "Hold"
    ],
    "answer": 0,
    "explain": "Unanimous consent: Approval of all senators, requested before the Senate acts, so that even one objection can stall the motion (book p. 115)."
   },
   {
    "sourceId": "unanimous",
    "q": "Which description matches “Unanimous consent”?",
    "choices": [
     "Approval of all senators, requested before the Senate acts, so that even one objection can stall the motion",
     "A Senate tactic of speaking for an extremely long time to stall or kill a bill or block a nomination",
     "Senate Rule 22: a vote to stop debate and end a filibuster, now requiring three-fifths (60) of senators",
     "A Senate measure to stall a bill or a presidential appointment, often used as a bargaining tool"
    ],
    "answer": 0,
    "explain": "Unanimous consent: Approval of all senators, requested before the Senate acts, so that even one objection can stall the motion (book p. 115)."
   },
   {
    "sourceId": "waysmeans",
    "q": "Which term matches: “The powerful House-only committee that determines tax policy”?",
    "choices": [
     "Ways and Means Committee",
     "Conference committee",
     "Select committees",
     "Joint committees"
    ],
    "answer": 0,
    "explain": "Ways and Means Committee: The powerful House-only committee that determines tax policy (book p. 111)."
   },
   {
    "sourceId": "waysmeans",
    "q": "What is the Ways and Means Committee?",
    "choices": [
     "The powerful House-only committee that determines tax policy",
     "A temporary group of House and Senate members who iron out the differences when the two chambers pass different versions of a bill",
     "Temporary committees formed for a limited time to perform a particular study or investigation",
     "Permanent committees with members from both houses that handle long-term issues, such as the one on taxation"
    ],
    "answer": 0,
    "explain": "Ways and Means Committee: The powerful House-only committee that determines tax policy (book p. 111)."
   },
   {
    "sourceId": "whip",
    "q": "Which term matches: “The deputy party leader in charge of party discipline, who tallies votes and pushes members to vote with the party”?",
    "choices": [
     "Whip",
     "President pro tempore",
     "Speaker of the House",
     "President of the Senate"
    ],
    "answer": 0,
    "explain": "Whip: The deputy party leader in charge of party discipline, who tallies votes and pushes members to vote with the party (book p. 109)."
   },
   {
    "sourceId": "whip",
    "q": "What is a whip?",
    "choices": [
     "The deputy party leader in charge of party discipline, who tallies votes and pushes members to vote with the party",
     "A mostly ceremonial Senate post held by the most senior majority-party member, who presides when the vice president is absent",
     "The only House leadership position named in the Constitution; the de facto leader of the House majority party",
     "The vice president’s constitutional Senate role: nonvoting except to break a tie, and rarely present today"
    ],
    "answer": 0,
    "explain": "Whip: The deputy party leader in charge of party discipline, who tallies votes and pushes members to vote with the party (book p. 109)."
   },
   {
    "sourceId": "delegate",
    "q": "Which term matches: “Voting to reflect the will of your constituents; common especially in the House”?",
    "choices": [
     "Delegate model",
     "Trustee model",
     "Politico model",
     "“One person-one vote” principle"
    ],
    "answer": 0,
    "explain": "Delegate model: Voting to reflect the will of your constituents; common especially in the House (book p. 125)."
   },
   {
    "sourceId": "delegate",
    "q": "What is the delegate model?",
    "choices": [
     "Voting to reflect the will of your constituents; common especially in the House",
     "Voting by your own best judgment, regardless of how constituents view an issue; common especially in the Senate",
     "Blending the other two approaches: making political calculations, but following strong public opinion when it exists",
     "The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish"
    ],
    "answer": 0,
    "explain": "Delegate model: Voting to reflect the will of your constituents; common especially in the House (book p. 125)."
   },
   {
    "sourceId": "trustee",
    "q": "Which term matches: “Voting by your own best judgment, regardless of how constituents view an issue; common especially in the Senate”?",
    "choices": [
     "Trustee model",
     "Politico model",
     "Delegate model",
     "“Lame duck” president"
    ],
    "answer": 0,
    "explain": "Trustee model: Voting by your own best judgment, regardless of how constituents view an issue; common especially in the Senate (book p. 125)."
   },
   {
    "sourceId": "trustee",
    "q": "What is the trustee model?",
    "choices": [
     "Voting by your own best judgment, regardless of how constituents view an issue; common especially in the Senate",
     "Blending the other two approaches: making political calculations, but following strong public opinion when it exists",
     "Voting to reflect the will of your constituents; common especially in the House",
     "An executive who has not won reelection or who is near the end of a second term"
    ],
    "answer": 0,
    "explain": "Trustee model: Voting by your own best judgment, regardless of how constituents view an issue; common especially in the Senate (book p. 125)."
   },
   {
    "sourceId": "politico",
    "q": "Which term matches: “Blending the other two approaches: making political calculations, but following strong public opinion when it exists”?",
    "choices": [
     "Politico model",
     "Trustee model",
     "Delegate model",
     "Swing district"
    ],
    "answer": 0,
    "explain": "Politico model: Blending the other two approaches: making political calculations, but following strong public opinion when it exists (book p. 125)."
   },
   {
    "sourceId": "politico",
    "q": "What is the politico model?",
    "choices": [
     "Blending the other two approaches: making political calculations, but following strong public opinion when it exists",
     "Voting by your own best judgment, regardless of how constituents view an issue; common especially in the Senate",
     "Voting to reflect the will of your constituents; common especially in the House",
     "A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent"
    ],
    "answer": 0,
    "explain": "Politico model: Blending the other two approaches: making political calculations, but following strong public opinion when it exists (book p. 125)."
   },
   {
    "sourceId": "gerry",
    "q": "Which term matches: “Drawing illogical district lines to give one party the advantage”?",
    "choices": [
     "Gerrymandering",
     "Racial gerrymandering",
     "Swing district",
     "“One person-one vote” principle"
    ],
    "answer": 0,
    "explain": "Gerrymandering: Drawing illogical district lines to give one party the advantage (book p. 128)."
   },
   {
    "sourceId": "gerry",
    "q": "Which description matches “Gerrymandering”?",
    "choices": [
     "Drawing illogical district lines to give one party the advantage",
     "Intentionally drawing legislative districts on the basis of race",
     "A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent",
     "The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish"
    ],
    "answer": 0,
    "explain": "Gerrymandering: Drawing illogical district lines to give one party the advantage (book p. 128)."
   },
   {
    "sourceId": "racialgerry",
    "q": "Which term matches: “Intentionally drawing legislative districts on the basis of race”?",
    "choices": [
     "Racial gerrymandering",
     "“One person-one vote” principle",
     "Swing district",
     "Gerrymandering"
    ],
    "answer": 0,
    "explain": "Racial gerrymandering: Intentionally drawing legislative districts on the basis of race (book p. 128)."
   },
   {
    "sourceId": "racialgerry",
    "q": "Which description matches “Racial gerrymandering”?",
    "choices": [
     "Intentionally drawing legislative districts on the basis of race",
     "The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish",
     "A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent",
     "Drawing illogical district lines to give one party the advantage"
    ],
    "answer": 0,
    "explain": "Racial gerrymandering: Intentionally drawing legislative districts on the basis of race (book p. 128)."
   },
   {
    "sourceId": "gridlock",
    "q": "Which term matches: “The “congestion” of opposing forces that prevents ideas from moving forward, worsened by intensifying partisanship”?",
    "choices": [
     "Gridlock",
     "“Lame duck” president",
     "Swing district",
     "“One person-one vote” principle"
    ],
    "answer": 0,
    "explain": "Gridlock: The “congestion” of opposing forces that prevents ideas from moving forward, worsened by intensifying partisanship (book p. 124)."
   },
   {
    "sourceId": "gridlock",
    "q": "Which description matches “Gridlock”?",
    "choices": [
     "The “congestion” of opposing forces that prevents ideas from moving forward, worsened by intensifying partisanship",
     "An executive who has not won reelection or who is near the end of a second term",
     "A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent",
     "The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish"
    ],
    "answer": 0,
    "explain": "Gridlock: The “congestion” of opposing forces that prevents ideas from moving forward, worsened by intensifying partisanship (book p. 124)."
   },
   {
    "sourceId": "lameduck",
    "q": "Which term matches: “An executive who has not won reelection or who is near the end of a second term”?",
    "choices": [
     "“Lame duck” president",
     "Gridlock",
     "Racial gerrymandering",
     "Swing district"
    ],
    "answer": 0,
    "explain": "“Lame duck” president: An executive who has not won reelection or who is near the end of a second term (book p. 131)."
   },
   {
    "sourceId": "lameduck",
    "q": "What is a “lame duck” president?",
    "choices": [
     "An executive who has not won reelection or who is near the end of a second term",
     "The “congestion” of opposing forces that prevents ideas from moving forward, worsened by intensifying partisanship",
     "Intentionally drawing legislative districts on the basis of race",
     "A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent"
    ],
    "answer": 0,
    "explain": "“Lame duck” president: An executive who has not won reelection or who is near the end of a second term (book p. 131)."
   },
   {
    "sourceId": "opov",
    "q": "Which term matches: “The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish”?",
    "choices": [
     "“One person-one vote” principle",
     "Racial gerrymandering",
     "Swing district",
     "Gerrymandering"
    ],
    "answer": 0,
    "explain": "“One person-one vote” principle: The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish (book p. 127)."
   },
   {
    "sourceId": "opov",
    "q": "What is the “one person-one vote” principle?",
    "choices": [
     "The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish",
     "Intentionally drawing legislative districts on the basis of race",
     "A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent",
     "Drawing illogical district lines to give one party the advantage"
    ],
    "answer": 0,
    "explain": "“One person-one vote” principle: The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish (book p. 127)."
   },
   {
    "sourceId": "swing",
    "q": "Which term matches: “A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent”?",
    "choices": [
     "Swing district",
     "Gerrymandering",
     "“One person-one vote” principle",
     "Racial gerrymandering"
    ],
    "answer": 0,
    "explain": "Swing district: A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent (book p. 128)."
   },
   {
    "sourceId": "swing",
    "q": "What is a swing district?",
    "choices": [
     "A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent",
     "Drawing illogical district lines to give one party the advantage",
     "The idea that each person’s vote must be weighted equally, which Baker v. Carr helped establish",
     "Intentionally drawing legislative districts on the basis of race"
    ],
    "answer": 0,
    "explain": "Swing district: A marginal seat with close elections, unlike a safe seat a party wins by more than 55 percent (book p. 128)."
   },
   {
    "sourceId": "baker",
    "q": "What did the Court decide in Baker v. Carr (1962)?",
    "choices": [
     "Courts can rule on whether legislative districts are constitutional, because districting is a justiciable question",
     "Race can never be a factor in drawing districts",
     "States must redraw districts only after the president approves",
     "Redistricting is a political thicket the courts must avoid"
    ],
    "answer": 0,
    "explain": "Baker (6:2): the issue was justiciable, so courts can step in on unequal districts (book pp. 126–127)."
   },
   {
    "sourceId": "baker",
    "q": "Which must-know case grew out of Tennessee not redrawing its legislative districts since 1901?",
    "choices": [
     "Baker v. Carr (1962)",
     "Shaw v. Reno (1993)",
     "Colegrove v. Green (1946)",
     "Gomillion v. Lightfoot (1960)"
    ],
    "answer": 0,
    "explain": "Charles Baker sued because rural votes counted far more than city votes (book p. 126)."
   },
   {
    "sourceId": "baker",
    "q": "Which earlier precedent did Baker v. Carr overturn?",
    "choices": [
     "Colegrove v. Green, which called redistricting a “political thicket”",
     "Shaw v. Reno, which struck down a race-based district",
     "Reynolds v. Sims, which reaffirmed equal districts",
     "McCulloch v. Maryland, which allowed a national bank"
    ],
    "answer": 0,
    "explain": "The book says Baker overturned the Colegrove v. Green precedent (book p. 127)."
   },
   {
    "sourceId": "shaw",
    "q": "What did the Court rule in Shaw v. Reno (1993)?",
    "choices": [
     "A district drawn using race as the only factor violated the Fourteenth Amendment’s equal protection clause",
     "Race may never be considered at all when drawing any district",
     "Partisan gerrymandering always violates the Fifteenth Amendment",
     "Federal courts have no jurisdiction over redistricting"
    ],
    "answer": 0,
    "explain": "Shaw (5:4): only race explained the bizarre shape, which violated equal protection (book p. 130)."
   },
   {
    "sourceId": "shaw",
    "q": "Which must-know case involved North Carolina’s snake-like “I-85 District”?",
    "choices": [
     "Shaw v. Reno (1993)",
     "Baker v. Carr (1962)",
     "Gomillion v. Lightfoot (1960)",
     "United States v. Lopez (1995)"
    ],
    "answer": 0,
    "explain": "Ruth Shaw and other voters challenged the 160-mile district (book p. 129)."
   },
   {
    "sourceId": "shaw",
    "q": "According to the book, why did the Court rule for Shaw?",
    "choices": [
     "Only race could explain the district’s highly irregular shape, opposing the “colorblind” ideal",
     "North Carolina had not redrawn its map in 60 years",
     "The district had far fewer people than other districts",
     "The Justice Department had no power to review state maps"
    ],
    "answer": 0,
    "explain": "The problem wasn’t using race as a factor; it was race as the only factor (book p. 129)."
   },
   {
    "sourceId": "house",
    "q": "How old must a member of the House of Representatives be?",
    "choices": [
     "At least 25",
     "At least 30",
     "At least 35",
     "At least 21"
    ],
    "answer": 0,
    "explain": "House: age 25 and a citizen for 7 years; Senate: age 30 and a citizen for 9 years (book p. 102)."
   },
   {
    "sourceId": "senate",
    "q": "How old must a senator be?",
    "choices": [
     "At least 30",
     "At least 25",
     "At least 35",
     "At least 40"
    ],
    "answer": 0,
    "explain": "Senators must be at least 30 and citizens for 9 years (book p. 102)."
   },
   {
    "sourceId": "commerce",
    "q": "Which constitutional clause did Congress use to justify the Affordable Care Act (2010) and many environmental rules?",
    "choices": [
     "The commerce clause",
     "The supremacy clause",
     "The establishment clause",
     "The equal protection clause"
    ],
    "answer": 0,
    "explain": "Congress has used the commerce clause in Article I, Section 8 to reach a wide policy area (book p. 105)."
   },
   {
    "sourceId": "commerce",
    "q": "Which case is one of the few modern decisions limiting Congress’s use of the commerce clause?",
    "choices": [
     "United States v. Lopez",
     "Baker v. Carr",
     "McCulloch v. Maryland",
     "Shaw v. Reno"
    ],
    "answer": 0,
    "explain": "The book names United States v. Lopez as a rare limit on commerce-clause power (book p. 105)."
   },
   {
    "sourceId": "standing",
    "q": "What are standing committees?",
    "choices": [
     "Permanent committees focused on a particular policy area",
     "Temporary committees for one investigation",
     "Committees that reconcile House and Senate bills",
     "Party groups that elect leaders"
    ],
    "answer": 0,
    "explain": "Standing committees are permanent and let members become experts (book p. 111)."
   },
   {
    "sourceId": "standing",
    "q": "Who usually chairs a congressional standing committee?",
    "choices": [
     "A senior member of the majority party",
     "The most junior member of the minority party",
     "The vice president",
     "A member chosen by the president"
    ],
    "answer": 0,
    "explain": "Chairs are senior majority members; the senior minority member is the “ranking member” (book p. 111)."
   },
   {
    "sourceId": "omb",
    "q": "Which agency is the president’s budgeting arm?",
    "choices": [
     "Office of Management and Budget (OMB)",
     "Congressional Budget Office (CBO)",
     "House Ways and Means Committee",
     "Senate Finance Committee"
    ],
    "answer": 0,
    "explain": "The OMB is headed by a director who is essentially the president’s accountant (book p. 119)."
   },
   {
    "sourceId": "omb",
    "q": "What does the Congressional Budget Office (CBO) do?",
    "choices": [
     "Its nonpartisan experts analyze the budget proposal and check the president’s OMB",
     "It writes the president’s budget proposal",
     "It collects income taxes",
     "It decides which bills reach the House floor"
    ],
    "answer": 0,
    "explain": "The CBO is Congress’s check on the OMB (book p. 119)."
   },
   {
    "sourceId": "revenue",
    "q": "According to the book’s revenue table, which source brings in the most federal revenue?",
    "choices": [
     "Individual income taxes",
     "Corporate income taxes",
     "Tariffs and excise taxes",
     "Estate taxes"
    ],
    "answer": 0,
    "explain": "Individual income taxes are the highest percentage of revenue (book p. 120)."
   },
   {
    "sourceId": "revenue",
    "q": "Which is NOT one of the five main sources of federal revenue the book lists?",
    "choices": [
     "Fines collected by the Supreme Court",
     "Individual income taxes",
     "Social insurance (payroll) taxes",
     "Tariffs and excise taxes"
    ],
    "answer": 0,
    "explain": "The five: individual income, corporate, social insurance, tariffs/excise, and other sources (book pp. 119–120)."
   },
   {
    "sourceId": "divided",
    "q": "What is divided government?",
    "choices": [
     "When the president is from one party and the House and/or Senate is controlled by the other",
     "When the House and Senate disagree on a bill",
     "When the Supreme Court splits 5-4",
     "When a state has two senators from different parties"
    ],
    "answer": 0,
    "explain": "Divided government fuels partisan gridlock, especially over judicial nominations (book p. 131)."
   },
   {
    "sourceId": "divided",
    "q": "Which 2016 event does the book use to show divided government and partisan gridlock?",
    "choices": [
     "The Republican Senate refusing to consider Obama’s nominee Merrick Garland",
     "The 35-day government shutdown",
     "The House impeachment of Richard Nixon",
     "Pelosi’s 8-hour speech for DREAMers"
    ],
    "answer": 0,
    "explain": "Obama was a “lame duck” and the Senate was Republican-held (book p. 131)."
   }
  ]
 },
 "apgov-amsco-ch5": {
  "sections": [
   {
    "title": "Chapter 5 at a glance (p. 138)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Topic 2.4 Roles and Powers of the President (CON-4.A). Topic 2.5 Checks on the Presidency (CON-4.B).",
     "Topic 2.6 Expansion of Presidential Power (CON-4.C). Required foundational document: Federalist No. 70.",
     "Topic 2.7 Presidential Communication (CON-4.D).",
     "Note: in this PDF copy the chapter number on the opener page didn’t print clearly. The chapter review on p. 172 confirms this is Chapter 5."
    ],
    "highlight": []
   },
   {
    "title": "2.4 Framers’ Vision and Article II (pp. 139–140)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "A policy agenda is the set of issues significant to people in policymaking; the president is the most prominent of them.",
     "Many framers feared a strong executive (one called it “the fetus of monarchy”). Article II created a limited office checked by Congress.",
     "Article II: a natural-born citizen, at least 35 years old, living in the U.S. 14 years; chosen by the Electoral College for 4 years.",
     "Duties: Commander in Chief; may require department heads’ written opinions; grant reprieves and pardons (not for impeachment); make treaties with two-thirds of the Senate; appoint ambassadors, judges, and officers with Senate consent; report on the State of the Union and recommend measures; convene Congress; receive ambassadors; “take care that the laws be faithfully executed”; commission officers.",
     "Formal powers are written in Article II; informal powers are political powers understood to come with the office.",
     "Roles: chief legislator (recommends measures, State of the Union), head of state / chief diplomat, Commander in Chief, chief executive of about 3 million employees, and party leader."
    ],
    "highlight": []
   },
   {
    "title": "2.4 Persuasion and the Veto (pp. 140–143)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Bargaining and persuasion: Trump personally called senators to pass the Tax Cuts and Jobs Act, cutting the corporate rate from 35 to 21 percent.",
     "Veto: the president has 10 days (Sundays excepted) to sign or return a bill with objections. A threat to veto is an informal power.",
     "A bill becomes law without a signature after 10 days if Congress is in session. If it arrives in the final 10 days of the session and the president does nothing, that is a pocket veto.",
     "Congress overrides with two-thirds of each house, which is hard; fewer than 10 percent of vetoes are overridden.",
     "Divided government brings more vetoes. Clinton vetoed 37 bills, and G.W. Bush and Obama 12 each.",
     "Line-item veto: Congress gave presidents this power in 1996, but Clinton v. City of New York (1998) struck it down. Changing that would take a constitutional amendment."
    ],
    "highlight": [
     "Policy agenda — issues significant to policymakers",
     "Formal powers — written in Article II",
     "Informal powers — not written; come with the office",
     "Bargaining and persuasion — informal power to win votes",
     "Veto — return a bill with objections",
     "Pocket veto — do nothing in the final 10 days of a session",
     "Line-item veto — struck down in Clinton v. City of New York (1998)"
    ]
   },
   {
    "title": "2.4 Commander in Chief and Chief Diplomat (pp. 143–145)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The president runs the military, but Congress declares war. Senator Barry Goldwater counted only 5 declared wars among roughly 150 uses of force.",
     "Presidents have acted defensively without declarations: FDR in Greenland (1940), Clinton bombing Iraq, Obama’s bin Laden raid (2011). Cold War thinking widened “imminent” threats.",
     "Treaties need two-thirds of the Senate; the Senate refused to ratify Wilson’s Treaty of Versailles (League of Nations).",
     "An executive agreement needs no Senate vote. It can’t violate treaties or laws, doesn’t bind later presidents, and allows secrecy and speed. Example: in the Cuban Missile Crisis (1962), Kennedy agreed to remove U.S. missiles from Turkey if the Soviets removed theirs from Cuba.",
     "Panama Canal: Theodore Roosevelt (“speak softly and carry a big stick”) used gunboat diplomacy when Colombia balked; “I took the Canal Zone and let Congress debate.” The canal opened in 1914.",
     "After the 1964 flag riot, Carter used briefings, persuasion, and public relations to win the 1978 treaties (68–32) returning the Canal Zone to Panama from December 31, 1999."
    ],
    "highlight": [
     "Commander in Chief — runs the military; Congress declares war",
     "Executive agreement — no Senate vote; not binding on successors"
    ]
   },
   {
    "title": "2.4 Chief Executive: Orders, Statements, Privilege (pp. 146–147)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The president can fire most Senate-approved subordinates without cause.",
     "Executive orders have the effect of law. Examples: FDR’s Executive Order 9066 (1942, Japanese American internment), Truman’s 1948 order integrating the military, and Trump’s travel ban on six Muslim-majority countries.",
     "Executive orders can’t cover exclusive congressional matters (tax code, interstate commerce rules, currency) and can be challenged in court. The Court upheld both the internment and the travel ban.",
     "Signing statements explain how the president understands a bill and will enforce it; critics say they can twist Congress’s intent.",
     "Executive privilege: the right to withhold information from another branch, dating back to Washington. In United States v. Nixon (1974) the Court unanimously agreed privilege exists, but Nixon had to turn over the Watergate tapes as evidence in a criminal case."
    ],
    "highlight": [
     "Executive order — directive with the effect of law",
     "Signing statements — the president’s interpretation when signing",
     "Executive privilege — withholding information; limited by U.S. v. Nixon (1974)"
    ]
   },
   {
    "title": "2.5 The President’s Team (pp. 148–152)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The vice president is chosen by the nominee, is President of the Senate, and takes over if the presidency is vacant. Cheney (Iraq) and Biden were influential; Pence led the 2020 coronavirus task force.",
     "Cabinet: 15 department secretaries, the “principal officers” in Article II. Trump also gave Cabinet rank to the VP, chief of staff, and others.",
     "Presidents seek balance and diversity: Frances Perkins (FDR, first woman) and Robert Weaver (LBJ, first African American, HUD).",
     "State Department: the first department (1789; Jefferson first secretary). About two-thirds of ambassadors are career diplomats and one-third political appointees.",
     "Defense Department (the Pentagon): a civilian secretary; the Joint Chiefs of Staff advise on strategy. Defense is about one-fifth of the budget, the largest discretionary share.",
     "Agencies include the FBI (Justice), Coast Guard (Homeland Security), FDA, IRS, CIA, and Postal Service.",
     "Executive Office of the President: created in 1939 (FDR); includes OMB, the CIA, and the Council of Economic Advisers.",
     "White House staff need no Senate approval and work in the West Wing. The chief of staff is the gatekeeper (dating back to Eisenhower). Others include the press secretary, legal counsel, and national security adviser (who heads the National Security Council).",
     "Independent regulatory agencies (FCC, FEC, EPA, SEC) and government corporations (NASA, Amtrak, TVA) are part of the executive branch."
    ],
    "highlight": [
     "Cabinet — 15 department secretaries and others",
     "Ambassador — top diplomat to a foreign nation",
     "Joint Chiefs of Staff — top military advisers",
     "Chief of staff — White House gatekeeper"
    ]
   },
   {
    "title": "2.5 Checks on the Presidency (pp. 152–157)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Checks: Senate advice and consent, a salary that can’t change during the term, and impeachment. Inherent powers aren’t listed but are claimed as executive.",
     "About 65,000 military and 2,000 civilian appointments per Congress, mostly confirmed en bloc.",
     "A recess appointment fills a vacancy while the Senate is out; the Senate may hold brief pro forma sessions to block it.",
     "The Senate rejected Jackson’s Treasury pick Roger Taney (1834), who later became chief justice. It rejected John Tower for defense 53–47 (1989). Betsy DeVos was confirmed in 2017 only after VP Pence broke a tie.",
     "About 30 percent of ambassadors are political picks, often donors (e.g., Gordon Sondland).",
     "Removal: appointees “serve at the pleasure of the president,” except heads of independent regulatory agencies, who can be removed only for cause. Andrew Johnson’s firing of Edwin Stanton led to his impeachment.",
     "Judicial interactions: Eisenhower sent the 101st Airborne to enforce desegregation in Little Rock (1957). The Court overturned Truman’s steel seizure (1952), and a 4–4 split blocked Obama’s 2014 deportation order.",
     "Judges have life terms, so judicial picks are a lasting legacy. Since 2013 a simple majority can stop filibusters on judicial nominees."
    ],
    "highlight": [
     "Inherent powers — unlisted powers claimed as executive"
    ]
   },
   {
    "title": "2.6 Federalist No. 70 and Washington’s Example (pp. 158–159)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The presidency has been shaped by Article II, amendments, laws, court decisions, and customs.",
     "Anti-Federalists feared a single executive. Hamilton (as Publius) wrote Federalist No. 70 to defend it.",
     "Main argument: “energy in the executive” is key to good government. Unity (one person) brings decisiveness, speed, and secrecy.",
     "A plural executive would cause disagreement and factions and let officials shift blame. One person is watched more closely and held accountable.",
     "Washington set precedents: the title “Mr. President” and leaving after two terms. Jefferson (Louisiana Purchase) and Monroe (Monroe Doctrine) also expanded the role."
    ],
    "highlight": [
     "Federalist No. 70 — Hamilton: a single, energetic executive is accountable",
     "George Washington — two-term precedent"
    ]
   },
   {
    "title": "2.6 The Imperial Presidency and Its Builders (pp. 160–163)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Imperial presidency: more power than the Constitution allows (Schlesinger, 1973, about Nixon). John Locke had argued executives need emergency power.",
     "Jackson: popular and headstrong; vetoed 12 bills and fought the national bank. Power shrank under weaker presidents like Pierce and Buchanan.",
     "Lincoln: Civil War crisis powers, including suspending habeas corpus over Chief Justice Taney’s objection.",
     "Theodore Roosevelt: stewardship theory, meaning the president should do anything for the nation not clearly forbidden.",
     "Wilson: World War I leadership; delivered the State of the Union in person, the first since John Adams.",
     "FDR: the New Deal (Social Security, minimum wage, public works), the failed Court-packing plan, internment upheld in Korematsu v. U.S. (1944), and four election wins (he died early in his fourth term). His 1941 Four Freedoms speech is a practice source."
    ],
    "highlight": [
     "Imperial presidency — beyond constitutional limits",
     "Stewardship theory — TR: act unless forbidden",
     "Andrew Jackson, Abraham Lincoln, Theodore Roosevelt, Woodrow Wilson, FDR — power expanders"
    ]
   },
   {
    "title": "2.6 Contemporary Expansion of Powers (p. 164)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The Twenty-second Amendment (1951) limits presidents to two terms or 10 years.",
     "The Gulf of Tonkin Resolution (1964) let Johnson escalate in Vietnam. In response, the War Powers Act (1973) requires notice within 48 hours and congressional approval within 60 days (90 with an extension).",
     "Recent presidents still act on their own: Obama’s drone strikes and Trump’s 2020 strike on Iranian general Soleimani (Congress was notified within 48 hours)."
    ],
    "highlight": [
     "Twenty-second Amendment (1951) — two-term limit",
     "War Powers Act (1973) — 48-hour notice; 60–90 day limit"
    ]
   },
   {
    "title": "2.7 Presidential Communication (pp. 166–171)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The president is “communicator in chief.” Theodore Roosevelt called the office a bully pulpit (“bully” meant excellent). FDR reached the nation with radio fireside chats.",
     "State of the Union: required “from time to time.” Washington and John Adams gave it in person, Jefferson sent it in writing (a practice that lasted about a century), and Wilson revived the speech in 1913. Today it comes in late January or February.",
     "Press conferences: Coolidge through Eisenhower held them for print and radio; JFK held the first live televised ones (early 1960s). The press secretary briefs the press corps.",
     "Spin: the Bush administration paid commentator Armstrong Williams $240,000 to promote No Child Left Behind.",
     "The 24-hour news cycle and the internet changed coverage. Obama’s digital office used social media, infographics, and microtargeting; critics called him “Obama the Omnipresent.”",
     "Trump, the “Tweeter in Chief,” spoke directly through Twitter, called critical coverage “fake news,” and ended daily press briefings in March 2019."
    ],
    "highlight": [
     "Bully pulpit — TR: the presidency as a stage",
     "State of the Union Address — required report to Congress"
    ]
   },
   {
    "title": "Chapter 5 Review checklist (p. 172)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "2.4: bargaining and persuasion, Commander in Chief, executive agreement, executive order, executive privilege, formal powers, informal powers, line-item veto, pocket veto, policy agenda, signing statements, veto.",
     "2.5: ambassador, Cabinet, chief of staff, inherent powers, Joint Chiefs of Staff.",
     "2.6: Federalist No. 70, imperial presidency, Jackson, Lincoln, Theodore Roosevelt, Franklin Roosevelt, Washington, Wilson, stewardship theory, Twenty-second Amendment, War Powers Act.",
     "2.7: bully pulpit, State of the Union Address.",
     "The checkpoint (pp. 173–176) has multiple-choice and free-response practice; the book doesn’t print answers."
    ],
    "highlight": []
   }
  ],
  "flashcards": [
   {
    "front": "An informal power presidents use to win Congress’s support, like personally calling senators to pass the 2017 tax cuts",
    "back": "Bargaining and persuasion"
   },
   {
    "front": "The president’s role as head of the armed forces, while Congress keeps the power to declare war",
    "back": "Commander in Chief"
   },
   {
    "front": "Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges",
    "back": "Formal powers"
   },
   {
    "front": "Political powers understood to come with the office even though they are not written in Article II",
    "back": "Informal powers"
   },
   {
    "front": "A contract between the president and another nation’s head of state that does not need a two-thirds Senate vote and does not bind later presidents",
    "back": "Executive agreement"
   },
   {
    "front": "Rejecting one spending item while signing the rest of a bill; struck down in Clinton v. City of New York (1998)",
    "back": "Line-item veto"
   },
   {
    "front": "Killing a bill by doing nothing when it arrives in the final ten days of a congressional session",
    "back": "Pocket veto"
   },
   {
    "front": "The set of issues that matter to the people involved in making policy",
    "back": "Policy agenda"
   },
   {
    "front": "A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment",
    "back": "Executive order"
   },
   {
    "front": "The right to withhold information or decision-making from another branch, especially Congress",
    "back": "Executive privilege"
   },
   {
    "front": "Remarks issued when signing a bill that explain how the president understands it and plans to enforce it",
    "back": "Signing statements"
   },
   {
    "front": "The president’s rejection of a bill, sent back with objections to the chamber where it started",
    "back": "Veto"
   },
   {
    "front": "A top diplomat appointed to represent the United States in a foreign nation",
    "back": "Ambassador"
   },
   {
    "front": "The heads of the 15 executive departments, plus others the president adds, who run departments and advise the president",
    "back": "Cabinet"
   },
   {
    "front": "The president’s “gatekeeper,” who runs the White House staff and controls access to the president",
    "back": "Chief of staff"
   },
   {
    "front": "Powers not explicitly listed in the Constitution but claimed to fall within the executive’s jurisdiction",
    "back": "Inherent powers"
   },
   {
    "front": "A council of top uniformed leaders from each military branch who advise the president on military strategy",
    "back": "Joint Chiefs of Staff"
   },
   {
    "front": "A presidency with greater powers than the Constitution allows; a term Arthur Schlesinger Jr. popularized in 1973",
    "back": "Imperial presidency"
   },
   {
    "front": "Theodore Roosevelt’s belief that the president must act for the national interest unless the Constitution clearly forbids it",
    "back": "Stewardship theory"
   },
   {
    "front": "Limit of two elected terms or ten total years as president, added after FDR won four elections",
    "back": "Twenty-second Amendment (1951)"
   },
   {
    "front": "Post-Vietnam law letting the president send troops into combat but requiring notice to Congress within 48 hours and congressional approval within 60 days (90 with an extension)",
    "back": "War Powers Act (1973)"
   },
   {
    "front": "accepted the modest title “Mr. President” and stepped down after two terms, setting a long-lasting precedent",
    "back": "George Washington"
   },
   {
    "front": "a popular, headstrong leader who vetoed 12 bills, more than all earlier presidents combined, and fought the national bank",
    "back": "Andrew Jackson"
   },
   {
    "front": "expanded executive power in a national crisis, even suspending habeas corpus during the Civil War",
    "back": "Abraham Lincoln"
   },
   {
    "front": "used “every ounce of power” under his stewardship theory and acted boldly on the world stage",
    "back": "Theodore Roosevelt"
   },
   {
    "front": "led the nation into World War I and was the first since John Adams to give the State of the Union in person",
    "back": "Woodrow Wilson"
   },
   {
    "front": "expanded government with the New Deal, tried to “pack” the Court, and won four elections",
    "back": "Franklin D. Roosevelt"
   },
   {
    "front": "Theodore Roosevelt’s phrase for the presidency as an excellent stage to pitch ideas directly to the people",
    "back": "Bully pulpit"
   },
   {
    "front": "The report on the nation’s condition the Constitution requires the president to give Congress “from time to time”",
    "back": "State of the Union Address"
   },
   {
    "front": "Foundational document: Hamilton argues a single executive brings “energy” and accountability, while several executives would divide and dodge blame",
    "back": "Federalist No. 70"
   },
   {
    "front": "1974 unanimous case: executive privilege exists, but Nixon still had to hand over the Watergate tapes as criminal evidence",
    "back": "United States v. Nixon (1974)"
   },
   {
    "front": "1998 case that struck down the line-item veto",
    "back": "Clinton v. City of New York (1998)"
   },
   {
    "front": "Created in 1939 when FDR needed more help; includes OMB, the CIA, and the Council of Economic Advisers",
    "back": "Executive Office of the President (EOP)"
   },
   {
    "front": "A temporary appointment made while the Senate is not in session",
    "back": "Recess appointment"
   },
   {
    "front": "1964 resolution that expanded the president’s war-making power in Vietnam",
    "back": "Gulf of Tonkin Resolution"
   }
  ],
  "quiz": [
   {
    "sourceId": "bargain",
    "q": "Which term matches: “An informal power presidents use to win Congress’s support, like personally calling senators to pass the 2017 tax cuts”?",
    "choices": [
     "Bargaining and persuasion",
     "Formal powers",
     "Informal powers",
     "Inherent powers"
    ],
    "answer": 0,
    "explain": "Bargaining and persuasion: An informal power presidents use to win Congress’s support, like personally calling senators to pass the 2017 tax cuts (book p. 141)."
   },
   {
    "sourceId": "bargain",
    "q": "Which description matches “Bargaining and persuasion”?",
    "choices": [
     "An informal power presidents use to win Congress’s support, like personally calling senators to pass the 2017 tax cuts",
     "Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges",
     "Political powers understood to come with the office even though they are not written in Article II",
     "Powers not explicitly listed in the Constitution but claimed to fall within the executive’s jurisdiction"
    ],
    "answer": 0,
    "explain": "Bargaining and persuasion: An informal power presidents use to win Congress’s support, like personally calling senators to pass the 2017 tax cuts (book p. 141)."
   },
   {
    "sourceId": "cinc",
    "q": "Which term matches: “The president’s role as head of the armed forces, while Congress keeps the power to declare war”?",
    "choices": [
     "Commander in Chief",
     "Pocket veto",
     "Line-item veto",
     "Executive agreement"
    ],
    "answer": 0,
    "explain": "Commander in Chief: The president’s role as head of the armed forces, while Congress keeps the power to declare war (book p. 143)."
   },
   {
    "sourceId": "cinc",
    "q": "What is the president’s role as Commander in Chief?",
    "choices": [
     "The president’s role as head of the armed forces, while Congress keeps the power to declare war",
     "Killing a bill by doing nothing when it arrives in the final ten days of a congressional session",
     "Rejecting one spending item while signing the rest of a bill; struck down in Clinton v. City of New York (1998)",
     "A contract between the president and another nation’s head of state that does not need a two-thirds Senate vote and does not bind later presidents"
    ],
    "answer": 0,
    "explain": "Commander in Chief: The president’s role as head of the armed forces, while Congress keeps the power to declare war (book p. 143)."
   },
   {
    "sourceId": "formal",
    "q": "Which term matches: “Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges”?",
    "choices": [
     "Formal powers",
     "Policy agenda",
     "Bargaining and persuasion",
     "Inherent powers"
    ],
    "answer": 0,
    "explain": "Formal powers: Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges (book p. 140)."
   },
   {
    "sourceId": "formal",
    "q": "Which description matches “Formal powers”?",
    "choices": [
     "Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges",
     "The set of issues that matter to the people involved in making policy",
     "An informal power presidents use to win Congress’s support, like personally calling senators to pass the 2017 tax cuts",
     "Powers not explicitly listed in the Constitution but claimed to fall within the executive’s jurisdiction"
    ],
    "answer": 0,
    "explain": "Formal powers: Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges (book p. 140)."
   },
   {
    "sourceId": "informal",
    "q": "Which term matches: “Political powers understood to come with the office even though they are not written in Article II”?",
    "choices": [
     "Informal powers",
     "Bargaining and persuasion",
     "Formal powers",
     "Policy agenda"
    ],
    "answer": 0,
    "explain": "Informal powers: Political powers understood to come with the office even though they are not written in Article II (book p. 140)."
   },
   {
    "sourceId": "informal",
    "q": "Which description matches “Informal powers”?",
    "choices": [
     "Political powers understood to come with the office even though they are not written in Article II",
     "An informal power presidents use to win Congress’s support, like personally calling senators to pass the 2017 tax cuts",
     "Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges",
     "The set of issues that matter to the people involved in making policy"
    ],
    "answer": 0,
    "explain": "Informal powers: Political powers understood to come with the office even though they are not written in Article II (book p. 140)."
   },
   {
    "sourceId": "execagree",
    "q": "Which term matches: “A contract between the president and another nation’s head of state that does not need a two-thirds Senate vote and does not bind later presidents”?",
    "choices": [
     "Executive agreement",
     "Executive order",
     "Formal powers",
     "Commander in Chief"
    ],
    "answer": 0,
    "explain": "Executive agreement: A contract between the president and another nation’s head of state that does not need a two-thirds Senate vote and does not bind later presidents (book p. 144)."
   },
   {
    "sourceId": "execagree",
    "q": "Which description matches “Executive agreement”?",
    "choices": [
     "A contract between the president and another nation’s head of state that does not need a two-thirds Senate vote and does not bind later presidents",
     "A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment",
     "Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges",
     "The president’s role as head of the armed forces, while Congress keeps the power to declare war"
    ],
    "answer": 0,
    "explain": "Executive agreement: A contract between the president and another nation’s head of state that does not need a two-thirds Senate vote and does not bind later presidents (book p. 144)."
   },
   {
    "sourceId": "lineitem",
    "q": "Which term matches: “Rejecting one spending item while signing the rest of a bill; struck down in Clinton v. City of New York (1998)”?",
    "choices": [
     "Line-item veto",
     "Veto",
     "Pocket veto",
     "Executive order"
    ],
    "answer": 0,
    "explain": "Line-item veto: Rejecting one spending item while signing the rest of a bill; struck down in Clinton v. City of New York (1998) (book p. 143)."
   },
   {
    "sourceId": "lineitem",
    "q": "Which description matches “Line-item veto”?",
    "choices": [
     "Rejecting one spending item while signing the rest of a bill; struck down in Clinton v. City of New York (1998)",
     "The president’s rejection of a bill, sent back with objections to the chamber where it started",
     "Killing a bill by doing nothing when it arrives in the final ten days of a congressional session",
     "A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment"
    ],
    "answer": 0,
    "explain": "Line-item veto: Rejecting one spending item while signing the rest of a bill; struck down in Clinton v. City of New York (1998) (book p. 143)."
   },
   {
    "sourceId": "pocket",
    "q": "Which term matches: “Killing a bill by doing nothing when it arrives in the final ten days of a congressional session”?",
    "choices": [
     "Pocket veto",
     "Veto",
     "Line-item veto",
     "Formal powers"
    ],
    "answer": 0,
    "explain": "Pocket veto: Killing a bill by doing nothing when it arrives in the final ten days of a congressional session (book p. 141)."
   },
   {
    "sourceId": "pocket",
    "q": "Which description matches “Pocket veto”?",
    "choices": [
     "Killing a bill by doing nothing when it arrives in the final ten days of a congressional session",
     "The president’s rejection of a bill, sent back with objections to the chamber where it started",
     "Rejecting one spending item while signing the rest of a bill; struck down in Clinton v. City of New York (1998)",
     "Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges"
    ],
    "answer": 0,
    "explain": "Pocket veto: Killing a bill by doing nothing when it arrives in the final ten days of a congressional session (book p. 141)."
   },
   {
    "sourceId": "agenda",
    "q": "Which term matches: “The set of issues that matter to the people involved in making policy”?",
    "choices": [
     "Policy agenda",
     "Informal powers",
     "Bargaining and persuasion",
     "Formal powers"
    ],
    "answer": 0,
    "explain": "Policy agenda: The set of issues that matter to the people involved in making policy (book p. 139)."
   },
   {
    "sourceId": "agenda",
    "q": "Which description matches “Policy agenda”?",
    "choices": [
     "The set of issues that matter to the people involved in making policy",
     "Political powers understood to come with the office even though they are not written in Article II",
     "An informal power presidents use to win Congress’s support, like personally calling senators to pass the 2017 tax cuts",
     "Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges"
    ],
    "answer": 0,
    "explain": "Policy agenda: The set of issues that matter to the people involved in making policy (book p. 139)."
   },
   {
    "sourceId": "eo",
    "q": "Which term matches: “A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment”?",
    "choices": [
     "Executive order",
     "Executive privilege",
     "Signing statements",
     "Informal powers"
    ],
    "answer": 0,
    "explain": "Executive order: A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment (book p. 146)."
   },
   {
    "sourceId": "eo",
    "q": "Which description matches “Executive order”?",
    "choices": [
     "A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment",
     "The right to withhold information or decision-making from another branch, especially Congress",
     "Remarks issued when signing a bill that explain how the president understands it and plans to enforce it",
     "Political powers understood to come with the office even though they are not written in Article II"
    ],
    "answer": 0,
    "explain": "Executive order: A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment (book p. 146)."
   },
   {
    "sourceId": "privilege",
    "q": "Which term matches: “The right to withhold information or decision-making from another branch, especially Congress”?",
    "choices": [
     "Executive privilege",
     "Executive order",
     "Signing statements",
     "Executive agreement"
    ],
    "answer": 0,
    "explain": "Executive privilege: The right to withhold information or decision-making from another branch, especially Congress (book p. 147)."
   },
   {
    "sourceId": "privilege",
    "q": "Which description matches “Executive privilege”?",
    "choices": [
     "The right to withhold information or decision-making from another branch, especially Congress",
     "A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment",
     "Remarks issued when signing a bill that explain how the president understands it and plans to enforce it",
     "A contract between the president and another nation’s head of state that does not need a two-thirds Senate vote and does not bind later presidents"
    ],
    "answer": 0,
    "explain": "Executive privilege: The right to withhold information or decision-making from another branch, especially Congress (book p. 147)."
   },
   {
    "sourceId": "signing",
    "q": "Which term matches: “Remarks issued when signing a bill that explain how the president understands it and plans to enforce it”?",
    "choices": [
     "Signing statements",
     "Executive privilege",
     "Executive order",
     "Line-item veto"
    ],
    "answer": 0,
    "explain": "Signing statements: Remarks issued when signing a bill that explain how the president understands it and plans to enforce it (book p. 147)."
   },
   {
    "sourceId": "signing",
    "q": "Which description matches “Signing statements”?",
    "choices": [
     "Remarks issued when signing a bill that explain how the president understands it and plans to enforce it",
     "The right to withhold information or decision-making from another branch, especially Congress",
     "A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment",
     "Rejecting one spending item while signing the rest of a bill; struck down in Clinton v. City of New York (1998)"
    ],
    "answer": 0,
    "explain": "Signing statements: Remarks issued when signing a bill that explain how the president understands it and plans to enforce it (book p. 147)."
   },
   {
    "sourceId": "veto",
    "q": "Which term matches: “The president’s rejection of a bill, sent back with objections to the chamber where it started”?",
    "choices": [
     "Veto",
     "Line-item veto",
     "Pocket veto",
     "Executive order"
    ],
    "answer": 0,
    "explain": "Veto: The president’s rejection of a bill, sent back with objections to the chamber where it started (book p. 141)."
   },
   {
    "sourceId": "veto",
    "q": "What is a regular veto?",
    "choices": [
     "The president’s rejection of a bill, sent back with objections to the chamber where it started",
     "Rejecting one spending item while signing the rest of a bill; struck down in Clinton v. City of New York (1998)",
     "Killing a bill by doing nothing when it arrives in the final ten days of a congressional session",
     "A presidential directive to carry out the law or run the government that has the effect of law, like FDR’s order leading to Japanese American internment"
    ],
    "answer": 0,
    "explain": "Veto: The president’s rejection of a bill, sent back with objections to the chamber where it started (book p. 141)."
   },
   {
    "sourceId": "ambassador",
    "q": "Which term matches: “A top diplomat appointed to represent the United States in a foreign nation”?",
    "choices": [
     "Ambassador",
     "Chief of staff",
     "Cabinet",
     "Joint Chiefs of Staff"
    ],
    "answer": 0,
    "explain": "Ambassador: A top diplomat appointed to represent the United States in a foreign nation (book p. 150)."
   },
   {
    "sourceId": "ambassador",
    "q": "What is an ambassador?",
    "choices": [
     "A top diplomat appointed to represent the United States in a foreign nation",
     "The president’s “gatekeeper,” who runs the White House staff and controls access to the president",
     "The heads of the 15 executive departments, plus others the president adds, who run departments and advise the president",
     "A council of top uniformed leaders from each military branch who advise the president on military strategy"
    ],
    "answer": 0,
    "explain": "Ambassador: A top diplomat appointed to represent the United States in a foreign nation (book p. 150)."
   },
   {
    "sourceId": "cabinet",
    "q": "Which term matches: “The heads of the 15 executive departments, plus others the president adds, who run departments and advise the president”?",
    "choices": [
     "Cabinet",
     "Joint Chiefs of Staff",
     "Ambassador",
     "Chief of staff"
    ],
    "answer": 0,
    "explain": "Cabinet: The heads of the 15 executive departments, plus others the president adds, who run departments and advise the president (book p. 149)."
   },
   {
    "sourceId": "cabinet",
    "q": "What is the Cabinet?",
    "choices": [
     "The heads of the 15 executive departments, plus others the president adds, who run departments and advise the president",
     "A council of top uniformed leaders from each military branch who advise the president on military strategy",
     "A top diplomat appointed to represent the United States in a foreign nation",
     "The president’s “gatekeeper,” who runs the White House staff and controls access to the president"
    ],
    "answer": 0,
    "explain": "Cabinet: The heads of the 15 executive departments, plus others the president adds, who run departments and advise the president (book p. 149)."
   },
   {
    "sourceId": "cos",
    "q": "Which term matches: “The president’s “gatekeeper,” who runs the White House staff and controls access to the president”?",
    "choices": [
     "Chief of staff",
     "Joint Chiefs of Staff",
     "Cabinet",
     "Ambassador"
    ],
    "answer": 0,
    "explain": "Chief of staff: The president’s “gatekeeper,” who runs the White House staff and controls access to the president (book p. 151)."
   },
   {
    "sourceId": "cos",
    "q": "What is the White House chief of staff?",
    "choices": [
     "The president’s “gatekeeper,” who runs the White House staff and controls access to the president",
     "A council of top uniformed leaders from each military branch who advise the president on military strategy",
     "The heads of the 15 executive departments, plus others the president adds, who run departments and advise the president",
     "A top diplomat appointed to represent the United States in a foreign nation"
    ],
    "answer": 0,
    "explain": "Chief of staff: The president’s “gatekeeper,” who runs the White House staff and controls access to the president (book p. 151)."
   },
   {
    "sourceId": "inherent",
    "q": "Which term matches: “Powers not explicitly listed in the Constitution but claimed to fall within the executive’s jurisdiction”?",
    "choices": [
     "Inherent powers",
     "Policy agenda",
     "Formal powers",
     "Bargaining and persuasion"
    ],
    "answer": 0,
    "explain": "Inherent powers: Powers not explicitly listed in the Constitution but claimed to fall within the executive’s jurisdiction (book p. 153)."
   },
   {
    "sourceId": "inherent",
    "q": "Which description matches “Inherent powers”?",
    "choices": [
     "Powers not explicitly listed in the Constitution but claimed to fall within the executive’s jurisdiction",
     "The set of issues that matter to the people involved in making policy",
     "Presidential powers written in Article II, such as vetoing bills, granting pardons, and appointing judges",
     "An informal power presidents use to win Congress’s support, like personally calling senators to pass the 2017 tax cuts"
    ],
    "answer": 0,
    "explain": "Inherent powers: Powers not explicitly listed in the Constitution but claimed to fall within the executive’s jurisdiction (book p. 153)."
   },
   {
    "sourceId": "jcs",
    "q": "Which term matches: “A council of top uniformed leaders from each military branch who advise the president on military strategy”?",
    "choices": [
     "Joint Chiefs of Staff",
     "Chief of staff",
     "Cabinet",
     "Ambassador"
    ],
    "answer": 0,
    "explain": "Joint Chiefs of Staff: A council of top uniformed leaders from each military branch who advise the president on military strategy (book p. 150)."
   },
   {
    "sourceId": "jcs",
    "q": "What is the Joint Chiefs of Staff?",
    "choices": [
     "A council of top uniformed leaders from each military branch who advise the president on military strategy",
     "The president’s “gatekeeper,” who runs the White House staff and controls access to the president",
     "The heads of the 15 executive departments, plus others the president adds, who run departments and advise the president",
     "A top diplomat appointed to represent the United States in a foreign nation"
    ],
    "answer": 0,
    "explain": "Joint Chiefs of Staff: A council of top uniformed leaders from each military branch who advise the president on military strategy (book p. 150)."
   },
   {
    "sourceId": "imperial",
    "q": "Which term matches: “A presidency with greater powers than the Constitution allows; a term Arthur Schlesinger Jr. popularized in 1973”?",
    "choices": [
     "Imperial presidency",
     "War Powers Act (1973)",
     "Stewardship theory",
     "Twenty-second Amendment (1951)"
    ],
    "answer": 0,
    "explain": "Imperial presidency: A presidency with greater powers than the Constitution allows; a term Arthur Schlesinger Jr. popularized in 1973 (book p. 160)."
   },
   {
    "sourceId": "imperial",
    "q": "What is an imperial presidency?",
    "choices": [
     "A presidency with greater powers than the Constitution allows; a term Arthur Schlesinger Jr. popularized in 1973",
     "Post-Vietnam law letting the president send troops into combat but requiring notice to Congress within 48 hours and congressional approval within 60 days (90 with an extension)",
     "Theodore Roosevelt’s belief that the president must act for the national interest unless the Constitution clearly forbids it",
     "Limit of two elected terms or ten total years as president, added after FDR won four elections"
    ],
    "answer": 0,
    "explain": "Imperial presidency: A presidency with greater powers than the Constitution allows; a term Arthur Schlesinger Jr. popularized in 1973 (book p. 160)."
   },
   {
    "sourceId": "steward",
    "q": "Which term matches: “Theodore Roosevelt’s belief that the president must act for the national interest unless the Constitution clearly forbids it”?",
    "choices": [
     "Stewardship theory",
     "Twenty-second Amendment (1951)",
     "War Powers Act (1973)",
     "Imperial presidency"
    ],
    "answer": 0,
    "explain": "Stewardship theory: Theodore Roosevelt’s belief that the president must act for the national interest unless the Constitution clearly forbids it (book p. 162)."
   },
   {
    "sourceId": "steward",
    "q": "What is the stewardship theory?",
    "choices": [
     "Theodore Roosevelt’s belief that the president must act for the national interest unless the Constitution clearly forbids it",
     "Limit of two elected terms or ten total years as president, added after FDR won four elections",
     "Post-Vietnam law letting the president send troops into combat but requiring notice to Congress within 48 hours and congressional approval within 60 days (90 with an extension)",
     "A presidency with greater powers than the Constitution allows; a term Arthur Schlesinger Jr. popularized in 1973"
    ],
    "answer": 0,
    "explain": "Stewardship theory: Theodore Roosevelt’s belief that the president must act for the national interest unless the Constitution clearly forbids it (book p. 162)."
   },
   {
    "sourceId": "amend22",
    "q": "Which term matches: “Limit of two elected terms or ten total years as president, added after FDR won four elections”?",
    "choices": [
     "Twenty-second Amendment (1951)",
     "War Powers Act (1973)",
     "Stewardship theory",
     "Imperial presidency"
    ],
    "answer": 0,
    "explain": "Twenty-second Amendment (1951): Limit of two elected terms or ten total years as president, added after FDR won four elections (book p. 164)."
   },
   {
    "sourceId": "amend22",
    "q": "What is the Twenty-second Amendment (1951)?",
    "choices": [
     "Limit of two elected terms or ten total years as president, added after FDR won four elections",
     "Post-Vietnam law letting the president send troops into combat but requiring notice to Congress within 48 hours and congressional approval within 60 days (90 with an extension)",
     "Theodore Roosevelt’s belief that the president must act for the national interest unless the Constitution clearly forbids it",
     "A presidency with greater powers than the Constitution allows; a term Arthur Schlesinger Jr. popularized in 1973"
    ],
    "answer": 0,
    "explain": "Twenty-second Amendment (1951): Limit of two elected terms or ten total years as president, added after FDR won four elections (book p. 164)."
   },
   {
    "sourceId": "warpowers5",
    "q": "Which term matches: “Post-Vietnam law letting the president send troops into combat but requiring notice to Congress within 48 hours and congressional approval within 60 days (90 with an extension)”?",
    "choices": [
     "War Powers Act (1973)",
     "Stewardship theory",
     "Imperial presidency",
     "Twenty-second Amendment (1951)"
    ],
    "answer": 0,
    "explain": "War Powers Act (1973): Post-Vietnam law letting the president send troops into combat but requiring notice to Congress within 48 hours and congressional approval within 60 days (90 with an extension) (book p. 164)."
   },
   {
    "sourceId": "warpowers5",
    "q": "What is the War Powers Act (1973)?",
    "choices": [
     "Post-Vietnam law letting the president send troops into combat but requiring notice to Congress within 48 hours and congressional approval within 60 days (90 with an extension)",
     "Theodore Roosevelt’s belief that the president must act for the national interest unless the Constitution clearly forbids it",
     "A presidency with greater powers than the Constitution allows; a term Arthur Schlesinger Jr. popularized in 1973",
     "Limit of two elected terms or ten total years as president, added after FDR won four elections"
    ],
    "answer": 0,
    "explain": "War Powers Act (1973): Post-Vietnam law letting the president send troops into combat but requiring notice to Congress within 48 hours and congressional approval within 60 days (90 with an extension) (book p. 164)."
   },
   {
    "sourceId": "washington",
    "q": "Which president does the book describe this way: accepted the modest title “Mr. President” and stepped down after two terms, setting a long-lasting precedent?",
    "choices": [
     "George Washington",
     "Andrew Jackson",
     "Abraham Lincoln",
     "Theodore Roosevelt"
    ],
    "answer": 0,
    "explain": "George Washington: accepted the modest title “Mr. President” and stepped down after two terms, setting a long-lasting precedent (book p. 159)."
   },
   {
    "sourceId": "washington",
    "q": "How does the book describe George Washington's presidency?",
    "choices": [
     "accepted the modest title “Mr. President” and stepped down after two terms, setting a long-lasting precedent",
     "a popular, headstrong leader who vetoed 12 bills, more than all earlier presidents combined, and fought the national bank",
     "expanded executive power in a national crisis, even suspending habeas corpus during the Civil War",
     "used “every ounce of power” under his stewardship theory and acted boldly on the world stage"
    ],
    "answer": 0,
    "explain": "George Washington: accepted the modest title “Mr. President” and stepped down after two terms, setting a long-lasting precedent (book p. 159)."
   },
   {
    "sourceId": "jackson",
    "q": "Which president does the book describe this way: a popular, headstrong leader who vetoed 12 bills, more than all earlier presidents combined, and fought the national bank?",
    "choices": [
     "Andrew Jackson",
     "George Washington",
     "Abraham Lincoln",
     "Woodrow Wilson"
    ],
    "answer": 0,
    "explain": "Andrew Jackson: a popular, headstrong leader who vetoed 12 bills, more than all earlier presidents combined, and fought the national bank (book p. 161)."
   },
   {
    "sourceId": "jackson",
    "q": "How does the book describe Andrew Jackson's presidency?",
    "choices": [
     "a popular, headstrong leader who vetoed 12 bills, more than all earlier presidents combined, and fought the national bank",
     "accepted the modest title “Mr. President” and stepped down after two terms, setting a long-lasting precedent",
     "expanded executive power in a national crisis, even suspending habeas corpus during the Civil War",
     "led the nation into World War I and was the first since John Adams to give the State of the Union in person"
    ],
    "answer": 0,
    "explain": "Andrew Jackson: a popular, headstrong leader who vetoed 12 bills, more than all earlier presidents combined, and fought the national bank (book p. 161)."
   },
   {
    "sourceId": "lincoln",
    "q": "Which president does the book describe this way: expanded executive power in a national crisis, even suspending habeas corpus during the Civil War?",
    "choices": [
     "Abraham Lincoln",
     "Woodrow Wilson",
     "Franklin D. Roosevelt",
     "Theodore Roosevelt"
    ],
    "answer": 0,
    "explain": "Abraham Lincoln: expanded executive power in a national crisis, even suspending habeas corpus during the Civil War (book p. 161)."
   },
   {
    "sourceId": "lincoln",
    "q": "How does the book describe Abraham Lincoln's presidency?",
    "choices": [
     "expanded executive power in a national crisis, even suspending habeas corpus during the Civil War",
     "led the nation into World War I and was the first since John Adams to give the State of the Union in person",
     "expanded government with the New Deal, tried to “pack” the Court, and won four elections",
     "used “every ounce of power” under his stewardship theory and acted boldly on the world stage"
    ],
    "answer": 0,
    "explain": "Abraham Lincoln: expanded executive power in a national crisis, even suspending habeas corpus during the Civil War (book p. 161)."
   },
   {
    "sourceId": "troosevelt",
    "q": "Which president does the book describe this way: used “every ounce of power” under his stewardship theory and acted boldly on the world stage?",
    "choices": [
     "Theodore Roosevelt",
     "Andrew Jackson",
     "Woodrow Wilson",
     "George Washington"
    ],
    "answer": 0,
    "explain": "Theodore Roosevelt: used “every ounce of power” under his stewardship theory and acted boldly on the world stage (book p. 162)."
   },
   {
    "sourceId": "troosevelt",
    "q": "How does the book describe Theodore Roosevelt's presidency?",
    "choices": [
     "used “every ounce of power” under his stewardship theory and acted boldly on the world stage",
     "a popular, headstrong leader who vetoed 12 bills, more than all earlier presidents combined, and fought the national bank",
     "led the nation into World War I and was the first since John Adams to give the State of the Union in person",
     "accepted the modest title “Mr. President” and stepped down after two terms, setting a long-lasting precedent"
    ],
    "answer": 0,
    "explain": "Theodore Roosevelt: used “every ounce of power” under his stewardship theory and acted boldly on the world stage (book p. 162)."
   },
   {
    "sourceId": "wilson",
    "q": "Which president does the book describe this way: led the nation into World War I and was the first since John Adams to give the State of the Union in person?",
    "choices": [
     "Woodrow Wilson",
     "Franklin D. Roosevelt",
     "Theodore Roosevelt",
     "George Washington"
    ],
    "answer": 0,
    "explain": "Woodrow Wilson: led the nation into World War I and was the first since John Adams to give the State of the Union in person (book p. 162)."
   },
   {
    "sourceId": "wilson",
    "q": "How does the book describe Woodrow Wilson's presidency?",
    "choices": [
     "led the nation into World War I and was the first since John Adams to give the State of the Union in person",
     "expanded government with the New Deal, tried to “pack” the Court, and won four elections",
     "used “every ounce of power” under his stewardship theory and acted boldly on the world stage",
     "accepted the modest title “Mr. President” and stepped down after two terms, setting a long-lasting precedent"
    ],
    "answer": 0,
    "explain": "Woodrow Wilson: led the nation into World War I and was the first since John Adams to give the State of the Union in person (book p. 162)."
   },
   {
    "sourceId": "fdr",
    "q": "Which president does the book describe this way: expanded government with the New Deal, tried to “pack” the Court, and won four elections?",
    "choices": [
     "Franklin D. Roosevelt",
     "Abraham Lincoln",
     "Theodore Roosevelt",
     "Woodrow Wilson"
    ],
    "answer": 0,
    "explain": "Franklin D. Roosevelt: expanded government with the New Deal, tried to “pack” the Court, and won four elections (book p. 162)."
   },
   {
    "sourceId": "fdr",
    "q": "How does the book describe Franklin D. Roosevelt's presidency?",
    "choices": [
     "expanded government with the New Deal, tried to “pack” the Court, and won four elections",
     "expanded executive power in a national crisis, even suspending habeas corpus during the Civil War",
     "used “every ounce of power” under his stewardship theory and acted boldly on the world stage",
     "led the nation into World War I and was the first since John Adams to give the State of the Union in person"
    ],
    "answer": 0,
    "explain": "Franklin D. Roosevelt: expanded government with the New Deal, tried to “pack” the Court, and won four elections (book p. 162)."
   },
   {
    "sourceId": "bully",
    "q": "Which term matches: “Theodore Roosevelt’s phrase for the presidency as an excellent stage to pitch ideas directly to the people”?",
    "choices": [
     "Bully pulpit",
     "State of the Union Address",
     "Commander in Chief",
     "Ambassador"
    ],
    "answer": 0,
    "explain": "Bully pulpit: Theodore Roosevelt’s phrase for the presidency as an excellent stage to pitch ideas directly to the people (book p. 166)."
   },
   {
    "sourceId": "bully",
    "q": "What is the bully pulpit?",
    "choices": [
     "Theodore Roosevelt’s phrase for the presidency as an excellent stage to pitch ideas directly to the people",
     "The report on the nation’s condition the Constitution requires the president to give Congress “from time to time”",
     "The president’s role as head of the armed forces, while Congress keeps the power to declare war",
     "A top diplomat appointed to represent the United States in a foreign nation"
    ],
    "answer": 0,
    "explain": "Bully pulpit: Theodore Roosevelt’s phrase for the presidency as an excellent stage to pitch ideas directly to the people (book p. 166)."
   },
   {
    "sourceId": "sotu",
    "q": "Which term matches: “The report on the nation’s condition the Constitution requires the president to give Congress “from time to time””?",
    "choices": [
     "State of the Union Address",
     "Bully pulpit",
     "Executive privilege",
     "Stewardship theory"
    ],
    "answer": 0,
    "explain": "State of the Union Address: The report on the nation’s condition the Constitution requires the president to give Congress “from time to time” (book p. 167)."
   },
   {
    "sourceId": "sotu",
    "q": "What is the State of the Union Address?",
    "choices": [
     "The report on the nation’s condition the Constitution requires the president to give Congress “from time to time”",
     "Theodore Roosevelt’s phrase for the presidency as an excellent stage to pitch ideas directly to the people",
     "The right to withhold information or decision-making from another branch, especially Congress",
     "Theodore Roosevelt’s belief that the president must act for the national interest unless the Constitution clearly forbids it"
    ],
    "answer": 0,
    "explain": "State of the Union Address: The report on the nation’s condition the Constitution requires the president to give Congress “from time to time” (book p. 167)."
   },
   {
    "sourceId": "fed70",
    "q": "In Federalist No. 70, what does Hamilton argue?",
    "choices": [
     "A single executive brings energy and makes it easier to hold the president accountable",
     "Executive power should be split among a council to prevent tyranny",
     "The president should be chosen by Congress",
     "The judiciary is the least dangerous branch"
    ],
    "answer": 0,
    "explain": "Fed 70: unity gives energy; a plural executive invites faction and blame-shifting (book pp. 158–159)."
   },
   {
    "sourceId": "fed70",
    "q": "Which foundational document defends a single, energetic president?",
    "choices": [
     "Federalist No. 70",
     "Federalist No. 78",
     "Brutus No. 1",
     "Federalist No. 64"
    ],
    "answer": 0,
    "explain": "Hamilton wrote Fed 70 to answer Anti-Federalist fears of one executive (book p. 158)."
   },
   {
    "sourceId": "fed70",
    "q": "Per Federalist No. 70, what is a problem with having several executives?",
    "choices": [
     "They would disagree, form factions, and shift blame for mistakes",
     "They would be too fast and secretive",
     "They would take too much power from Congress",
     "They would make the courts too weak"
    ],
    "answer": 0,
    "explain": "Plurality hides responsibility; one person is watched more closely (book p. 159)."
   },
   {
    "sourceId": "qual",
    "q": "What are the Article II requirements to be president?",
    "choices": [
     "A natural-born citizen, at least 35, and a U.S. resident for 14 years",
     "A citizen for 9 years and at least 30",
     "At least 25 and a resident of the state",
     "A natural-born citizen, at least 30, resident 7 years"
    ],
    "answer": 0,
    "explain": "Article II sets these qualifications (book p. 140)."
   },
   {
    "sourceId": "qual",
    "q": "How long is a presidential term under Article II?",
    "choices": [
     "Four years",
     "Two years",
     "Six years",
     "Eight years"
    ],
    "answer": 0,
    "explain": "Article II sets a four-year term; the 22nd Amendment later limited terms (book p. 140)."
   },
   {
    "sourceId": "override",
    "q": "How can Congress override a presidential veto?",
    "choices": [
     "A two-thirds vote in each house",
     "A simple majority in each house",
     "A three-fifths vote in the Senate only",
     "Unanimous consent in the Senate"
    ],
    "answer": 0,
    "explain": "Overrides are hard; fewer than 10% succeed (book p. 141)."
   },
   {
    "sourceId": "override",
    "q": "About how often are presidential vetoes overridden, according to the book?",
    "choices": [
     "Fewer than 10 percent of the time",
     "About half the time",
     "About 75 percent of the time",
     "Never in U.S. history"
    ],
    "answer": 0,
    "explain": "Overrides need two-thirds in both houses (book p. 141)."
   },
   {
    "sourceId": "tenday",
    "q": "How long does the president have to act on a bill after receiving it?",
    "choices": [
     "Ten days, not counting Sundays",
     "Thirty days",
     "Forty-eight hours",
     "Sixty days"
    ],
    "answer": 0,
    "explain": "After ten days a bill becomes law without signature if Congress is in session (book p. 141)."
   },
   {
    "sourceId": "tenday",
    "q": "What happens if a president does not sign a bill within ten days while Congress is in session?",
    "choices": [
     "The bill becomes law without the president’s signature",
     "The bill is automatically vetoed",
     "The bill goes to the Supreme Court",
     "The bill goes back to committee"
    ],
    "answer": 0,
    "explain": "Inaction only kills a bill (pocket veto) in the session’s final ten days (book p. 141)."
   },
   {
    "sourceId": "nixon",
    "q": "What did United States v. Nixon (1974) decide?",
    "choices": [
     "Executive privilege exists, but Nixon had to hand over the tapes as evidence in a criminal case",
     "Executive privilege does not exist",
     "The president can never be investigated",
     "The line-item veto is unconstitutional"
    ],
    "answer": 0,
    "explain": "The Court was unanimous (book p. 147)."
   },
   {
    "sourceId": "nixon",
    "q": "Which case limited executive privilege during Watergate?",
    "choices": [
     "United States v. Nixon (1974)",
     "Clinton v. City of New York (1998)",
     "Korematsu v. United States (1944)",
     "Marbury v. Madison (1803)"
    ],
    "answer": 0,
    "explain": "The tapes were criminal evidence, so privilege gave way (book p. 147)."
   },
   {
    "sourceId": "eoex",
    "q": "Which is an example of an executive order from the book?",
    "choices": [
     "Truman’s 1948 order to racially integrate the military",
     "The War Powers Act of 1973",
     "The Twenty-second Amendment",
     "The Treaty of Versailles"
    ],
    "answer": 0,
    "explain": "Truman integrated the military by executive order (book p. 146)."
   },
   {
    "sourceId": "eoex",
    "q": "What can an executive order NOT do, according to the book?",
    "choices": [
     "Change the tax code or other matters under exclusive congressional jurisdiction",
     "Direct how the military operates",
     "Have the effect of law",
     "Be challenged in court"
    ],
    "answer": 0,
    "explain": "Taxes, interstate commerce rules, and currency belong to Congress (book p. 146)."
   },
   {
    "sourceId": "cuba",
    "q": "Which crisis does the book use to show the advantage of an executive agreement?",
    "choices": [
     "The Cuban Missile Crisis (1962)",
     "The Panama flag riot (1964)",
     "The Watergate scandal",
     "The 2018–2019 shutdown"
    ],
    "answer": 0,
    "explain": "Kennedy traded removal of missiles in Turkey for Soviet removal in Cuba (book p. 144)."
   },
   {
    "sourceId": "cuba",
    "q": "Why might a president prefer an executive agreement over a treaty?",
    "choices": [
     "It allows secrecy and speed and avoids needing two-thirds of the Senate",
     "It binds all future presidents",
     "It cannot be broken by either side",
     "It automatically has Supreme Court approval"
    ],
    "answer": 0,
    "explain": "Executive agreements avoid Senate delays but don’t bind successors (book p. 144)."
   },
   {
    "sourceId": "versailles",
    "q": "Which treaty did the Senate refuse to ratify, blocking U.S. entry into the League of Nations?",
    "choices": [
     "Wilson’s Treaty of Versailles",
     "Carter’s Panama Canal treaties",
     "TR’s 1904 canal treaty",
     "The 1962 Cuban missile agreement"
    ],
    "answer": 0,
    "explain": "Treaties need two-thirds Senate approval (book p. 144)."
   },
   {
    "sourceId": "versailles",
    "q": "What fraction of the Senate must approve a treaty?",
    "choices": [
     "Two-thirds",
     "A simple majority",
     "Three-fifths",
     "Three-fourths"
    ],
    "answer": 0,
    "explain": "Article II requires two-thirds of senators present (book pp. 140, 144)."
   },
   {
    "sourceId": "panama",
    "q": "How did Carter win Senate approval of the 1978 Panama Canal treaties?",
    "choices": [
     "Patient persuasion: briefings, personal involvement, and a public relations campaign",
     "Gunboat diplomacy with the USS Nashville",
     "An executive order bypassing the Senate",
     "A line-item veto of opposing funds"
    ],
    "answer": 0,
    "explain": "The treaties passed 68–32 (book p. 146)."
   },
   {
    "sourceId": "panama",
    "q": "Which president said, “I took the Canal Zone and let Congress debate”?",
    "choices": [
     "Theodore Roosevelt",
     "Jimmy Carter",
     "Woodrow Wilson",
     "Franklin D. Roosevelt"
    ],
    "answer": 0,
    "explain": "TR used gunboat diplomacy when Colombia balked (book p. 145)."
   },
   {
    "sourceId": "vp",
    "q": "What is one formal role of the vice president described in the book?",
    "choices": [
     "Serving as President of the Senate and taking over if the presidency is vacant",
     "Chairing the Joint Chiefs of Staff",
     "Appointing Cabinet secretaries",
     "Leading the House majority"
    ],
    "answer": 0,
    "explain": "The VP presides over the Senate and is first in succession (book p. 148)."
   },
   {
    "sourceId": "vp",
    "q": "How was Betsy DeVos confirmed as education secretary in 2017?",
    "choices": [
     "Vice President Pence broke a tie vote",
     "By unanimous consent",
     "By a recess appointment",
     "By a two-thirds vote"
    ],
    "answer": 0,
    "explain": "The Senate split evenly, and Pence cast the deciding vote (book p. 154)."
   },
   {
    "sourceId": "eop",
    "q": "When was the Executive Office of the President created?",
    "choices": [
     "1939, under FDR",
     "1789, under Washington",
     "1947, under Truman",
     "1974, under Nixon"
    ],
    "answer": 0,
    "explain": "FDR needed expanded staff; the EOP includes OMB (book p. 151)."
   },
   {
    "sourceId": "eop",
    "q": "Which is true of White House staff, unlike Cabinet secretaries?",
    "choices": [
     "They do not need Senate confirmation",
     "They must be approved by two-thirds of the Senate",
     "They serve life terms",
     "They are elected by the Electoral College"
    ],
    "answer": 0,
    "explain": "Presidents rely more on loyal West Wing staff (book p. 151)."
   },
   {
    "sourceId": "statedept",
    "q": "Which was the first executive department Congress created, in 1789?",
    "choices": [
     "The State Department",
     "The Defense Department",
     "The Treasury Department",
     "The Justice Department"
    ],
    "answer": 0,
    "explain": "Thomas Jefferson was the first secretary of state (book p. 150)."
   },
   {
    "sourceId": "statedept",
    "q": "About what share of U.S. ambassadors are political appointees rather than career diplomats?",
    "choices": [
     "About one-third",
     "Nearly all",
     "None",
     "About nine-tenths"
    ],
    "answer": 0,
    "explain": "About two-thirds are career foreign service officers (book pp. 150, 154)."
   },
   {
    "sourceId": "recess",
    "q": "What is a recess appointment?",
    "choices": [
     "A temporary appointment while the Senate is not in session",
     "An appointment approved during a Senate filibuster",
     "A judge appointed for life",
     "A Cabinet post that needs no confirmation ever"
    ],
    "answer": 0,
    "explain": "The appointee serves until the Senate reconvenes and votes (book p. 153)."
   },
   {
    "sourceId": "recess",
    "q": "How can the Senate prevent recess appointments?",
    "choices": [
     "By holding brief pro forma sessions so it is technically still in session",
     "By passing a discharge petition",
     "By invoking cloture",
     "By using the line-item veto"
    ],
    "answer": 0,
    "explain": "Pro forma means “in form only” (book p. 153)."
   },
   {
    "sourceId": "removal",
    "q": "Which appointees can a president remove only for cause?",
    "choices": [
     "Heads of independent regulatory agencies",
     "Cabinet secretaries",
     "White House chiefs of staff",
     "Ambassadors"
    ],
    "answer": 0,
    "explain": "Most appointees serve at the president’s pleasure (book p. 156)."
   },
   {
    "sourceId": "removal",
    "q": "Which president was impeached after firing Secretary of War Edwin Stanton?",
    "choices": [
     "Andrew Johnson",
     "Andrew Jackson",
     "Richard Nixon",
     "Abraham Lincoln"
    ],
    "answer": 0,
    "explain": "Congress said it violated the Tenure of Office Act (book p. 156)."
   },
   {
    "sourceId": "tower",
    "q": "Which Cabinet nominee did the Senate reject 53–47 in 1989?",
    "choices": [
     "John Tower, for secretary of defense",
     "Betsy DeVos, for education",
     "Roger Taney, for chief justice",
     "Robert Bork, for secretary of state"
    ],
    "answer": 0,
    "explain": "Concerns included drinking and conflicts of interest (book p. 154)."
   },
   {
    "sourceId": "tower",
    "q": "Which Andrew Jackson nominee did the Senate reject in 1834?",
    "choices": [
     "Roger Taney, for secretary of the treasury",
     "John Tower, for defense",
     "Edwin Stanton, for war",
     "Thurgood Marshall, for the Court"
    ],
    "answer": 0,
    "explain": "Taney was later confirmed as chief justice (book p. 153)."
   },
   {
    "sourceId": "littlerock",
    "q": "How did Eisenhower enforce the 1957 Little Rock desegregation order?",
    "choices": [
     "He sent the 101st Airborne Division",
     "He issued a signing statement",
     "He asked Congress to declare war",
     "He used a pocket veto"
    ],
    "answer": 0,
    "explain": "Presidents enforce court orders (book p. 156)."
   },
   {
    "sourceId": "littlerock",
    "q": "Which presidential action did the Supreme Court overturn in 1952?",
    "choices": [
     "Truman’s seizure of the steel industry during the Korean War",
     "FDR’s Japanese American internment",
     "Trump’s travel ban",
     "Washington’s two-term precedent"
    ],
    "answer": 0,
    "explain": "The president lacked authority to seize private property (book p. 156)."
   },
   {
    "sourceId": "tonkin",
    "q": "Which 1964 resolution expanded the president’s military powers in Vietnam?",
    "choices": [
     "The Gulf of Tonkin Resolution",
     "The War Powers Act",
     "The Twenty-second Amendment",
     "Executive Order 9066"
    ],
    "answer": 0,
    "explain": "The War Powers Act later responded to this expansion (book p. 164)."
   },
   {
    "sourceId": "tonkin",
    "q": "What was the War Powers Act (1973) a reaction to?",
    "choices": [
     "Presidents escalating the Vietnam War without a declaration of war",
     "FDR winning four elections",
     "Nixon’s refusal to release the Watergate tapes",
     "The rejection of the Treaty of Versailles"
    ],
    "answer": 0,
    "explain": "Congress wanted to reclaim war powers (book p. 164)."
   },
   {
    "sourceId": "fireside",
    "q": "Which president used radio “fireside chats” to speak to Americans?",
    "choices": [
     "Franklin D. Roosevelt",
     "Theodore Roosevelt",
     "John F. Kennedy",
     "Woodrow Wilson"
    ],
    "answer": 0,
    "explain": "FDR pioneered radio messages in the 1930s (book pp. 167, 169)."
   },
   {
    "sourceId": "fireside",
    "q": "Which president held the first live televised press conferences?",
    "choices": [
     "John F. Kennedy",
     "Calvin Coolidge",
     "Dwight Eisenhower",
     "Barack Obama"
    ],
    "answer": 0,
    "explain": "JFK did so in the early 1960s (book p. 169)."
   },
   {
    "sourceId": "sotupaper",
    "q": "Which president began sending the State of the Union in writing, a practice that lasted about a century?",
    "choices": [
     "Thomas Jefferson",
     "George Washington",
     "Woodrow Wilson",
     "John Adams"
    ],
    "answer": 0,
    "explain": "Wilson revived the in-person address in 1913 (book p. 167)."
   },
   {
    "sourceId": "sotupaper",
    "q": "In what year did Wilson revive the in-person State of the Union?",
    "choices": [
     "1913",
     "1801",
     "1933",
     "1961"
    ],
    "answer": 0,
    "explain": "He was the first to deliver it in person since John Adams (book p. 167)."
   },
   {
    "sourceId": "newmedia",
    "q": "What is microtargeting, as used by Obama’s digital team?",
    "choices": [
     "Aiming specific messages at specific audiences through social media",
     "Bombing small targets with drones",
     "Paying commentators to praise policies",
     "Holding press conferences in small towns"
    ],
    "answer": 0,
    "explain": "Obama’s office used new media to reach targeted audiences (book p. 170)."
   },
   {
    "sourceId": "newmedia",
    "q": "Which president became known as the “Tweeter in Chief”?",
    "choices": [
     "Donald Trump",
     "Barack Obama",
     "George W. Bush",
     "Bill Clinton"
    ],
    "answer": 0,
    "explain": "Trump used Twitter to speak directly to the nation (book p. 171)."
   }
  ]
 },
 "apgov-amsco-ch6": {
  "sections": [
   {
    "title": "Chapter 6 at a glance (p. 177)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Topic 2.8 The Judicial Branch (CON-5.A). Required: Federalist No. 78 and Marbury v. Madison (1803).",
     "Topic 2.9 Legitimacy of the Judicial Branch (CON-5.B). Topic 2.10 The Court in Action (CON-5.C). Topic 2.11 Checks on the Judicial Branch (CON-5.D).",
     "This copy ends at book p. 206 in the middle of 2.11, so later 2.11 material is missing."
    ],
    "highlight": []
   },
   {
    "title": "2.8 Constitutional Authority of the Federal Courts (pp. 178–179)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Three levels: U.S. District Courts (trial), U.S. Circuit Courts of Appeals, and the U.S. Supreme Court. Judges are appointed by the president, confirmed by the Senate, and serve for life.",
     "Federalist No. 80 argued that 13 independent state courts ruling on the same law would cause confusion, so a national judiciary was needed.",
     "Article III names only the Supreme Court; Congress creates the “inferior” courts.",
     "Judges hold office during “good behavior” (a life term), and their pay can’t be reduced while in office.",
     "Original jurisdiction means hearing a case first (the Supreme Court does so for cases involving ambassadors or a state as a party). Appellate jurisdiction means hearing appeals, which is most of the Supreme Court’s work.",
     "Treason (levying war or giving aid and comfort to enemies) is the only crime defined in the Constitution; conviction needs two witnesses or a confession in open court. Criminal defendants have a right to a jury trial."
    ],
    "highlight": [
     "Original jurisdiction — hears a case first",
     "Appellate jurisdiction — hears appeals"
    ]
   },
   {
    "title": "2.8 Federalist No. 78 (pp. 179–180)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Anti-Federalists feared an unchecked judiciary. Brutus No. 15 warned judges would “feel themselves independent of heaven itself.”",
     "Hamilton’s Federalist No. 78: the independent judiciary has the power of judicial review to check whether acts conform to the Constitution.",
     "“Permanency” (good behavior / life terms) protects judges from the other branches when they make unpopular but constitutional decisions.",
     "The judiciary is the “least dangerous” branch because it has neither the sword (military) nor the purse (money), only judgment.",
     "Judicial review wasn’t settled by Hamilton’s essay; Marbury v. Madison (1803) established it, and it is still debated."
    ],
    "highlight": [
     "Federalist No. 78 — foundational document: least dangerous branch; life terms; judicial review",
     "Judicial review — courts can strike down unconstitutional acts"
    ]
   },
   {
    "title": "2.8 A Three-Level System (pp. 181–183)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The Judiciary Act of 1789 created one district court per state, three regional circuit courts, and a six-justice Supreme Court. Justices traveled to hold appeals courts (“riding circuit”).",
     "Today: 9 Supreme Court justices hear about 80–100 cases a term (October–June). There are 13 circuits (11 regional plus DC and the Federal Circuit), with about 200 judges in panels of three. There are 94 district courts with about 700 judges.",
     "District courts are trial courts with original jurisdiction: plaintiffs or prosecutors versus defendants, juries, evidence, and witnesses. Federal crimes include counterfeiting, mail fraud, tax evasion, drug trafficking, bank robbery, and terrorism (e.g., U.S. v. McVeigh).",
     "94 U.S. attorneys, under the attorney general, prosecute federal crimes.",
     "Civil cases need a “preponderance of evidence.” Others may join a class action, and courts may issue an injunction (court order).",
     "Sovereign immunity protects the government from suit unless it allows the claim; Congress created a Court of Claims.",
     "Appeals courts became permanent in 1891. Certiorari means “to make more certain.” A petitioner appeals and the respondent answers; there is no jury, and judges decide points of law, not facts.",
     "The Federal Circuit hears patent cases; the DC Circuit hears many regulatory agency cases and feeds justices to the Supreme Court."
    ],
    "highlight": [
     "U.S. District Courts — 94 trial courts",
     "U.S. Circuit Courts of Appeals — 13 circuits; points of law",
     "Attorney General — heads Justice Department over U.S. attorneys",
     "Certiorari — “to make more certain”"
    ]
   },
   {
    "title": "2.8 The Supreme Court and Marbury v. Madison (pp. 184–187)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The Supreme Court has a chief justice and eight associate justices; it may sit en banc (all judges). It overturns about 70 percent of the cases it hears, and its rulings are “the law of the land.”",
     "Marbury facts: outgoing President John Adams appointed “midnight judges.” Secretary of State John Marshall failed to deliver 17 commissions, and President Jefferson told new Secretary of State James Madison to hold them. William Marbury sought a writ of mandamus from the Supreme Court.",
     "Question: Can the Court order delivery? Decision: “yes and no,” unanimous 4:0. Marbury had a right to his commission, but the Court could not order it.",
     "Reasoning (Chief Justice Marshall): Section 13 of the Judiciary Act of 1789 gave the Court original jurisdiction the Constitution didn’t, so that part of the law conflicted with Article III and was void.",
     "Congress cannot expand the Court’s original jurisdiction beyond the Constitution. “It is emphatically the province and duty of the judicial department to say what the law is.”",
     "The ruling established judicial review. The Court did not strike down another federal law until Dred Scott (1857).",
     "Supporting text: Article III (judicial power and jurisdiction) and Article VI (the Constitution is the supreme law of the land)."
    ],
    "highlight": [
     "Marbury v. Madison (1803) — must-know case: established judicial review",
     "U.S. Supreme Court — chief justice + 8 associates; final appeals court"
    ]
   },
   {
    "title": "2.9 Common Law and Precedent (pp. 188–189)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "The U.S. follows common law from England: decisions build on earlier ones.",
     "A precedent is a ruling that firmly establishes a legal principle. Stare decisis (“let the decision stand”) is the idea of following precedent.",
     "Binding precedent: lower courts must follow higher courts in their system. Persuasive precedent: rulings from other courts a judge may consider but need not follow.",
     "John Jay was the first chief justice. John Marshall (1801–1835), “Father of the Supreme Court,” built a unified Court (McCulloch v. Maryland, 1819; Gibbons v. Ogden, 1824) that defined federalism."
    ],
    "highlight": [
     "Precedent — ruling that sets a legal principle",
     "Stare decisis — “let the decision stand”",
     "Binding precedent — lower courts must follow",
     "Persuasive precedent — may consider, need not follow"
    ]
   },
   {
    "title": "2.9 Continuity, Change, and Legitimacy (pp. 189–193)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Life tenure and unelected judges raise legitimacy questions; Brutus doubted unelected judges could be legitimate arbiters of democratic law.",
     "Justice Brandeis (Burnet v. Coronado Oil & Gas, 1932): stare decisis is usually wise, but the Court may overturn its own constitutional errors.",
     "Overturning precedent: Plessy v. Ferguson (1896) allowed separate schools and was reversed by Brown v. Board of Education (1954). Grovey v. Townsend (1935) let the Texas Democratic Party bar Black voters from primaries, and Smith v. Allwright (1944) overruled it just 9 years later.",
     "Practice source: Martin v. Hunter’s Lessee (1816) on federal court power over state courts.",
     "Current Court table: Roberts (2005), Sotomayor (2009), Kagan (2010), Gorsuch (2017), Kavanaugh (2018), and others. Swing justices like O’Connor and Kennedy often decided close cases.",
     "Chief Justice John Roberts favors judicial minimalism and said judges are “like umpires” who apply rules."
    ],
    "highlight": [
     "John Roberts — chief justice; minimalism; “umpires”"
    ]
   },
   {
    "title": "2.10 An Evolving Court (pp. 194–197)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Andrew Jackson defied the Court in the Cherokee case (Worcester v. Georgia, 1832): “John Marshall has made his decision, now let him enforce it.”",
     "The Taney Court (nine justices from 1837) protected slavery; Dred Scott v. Sandford (1857) said Scott was not a citizen and could not sue.",
     "Industrial era: a laissez-faire Court struck down regulations, e.g., Lochner v. New York (1905) voided a 10-hour limit for bakers.",
     "A strict constructionist reads the Constitution in its original context; a liberal constructionist reads it as a living document.",
     "Hughes Court: the conservative “Four Horsemen” blocked New Deal laws. FDR’s plan would have added a justice for every justice over 70 (up to six). In West Coast Hotel v. Parrish (1937) Owen Roberts switched, “the switch in time that saved nine.”",
     "Warren Court (1953–1969) expanded rights: Brown (1954), Mapp (1961), Engel v. Vitale (1962), Gideon (1963), Miranda (1966), Tinker (1969). Critics called for Warren’s impeachment.",
     "The Burger Court decided Roe v. Wade (1973) and upheld busing. The Rehnquist Court (from 1986) was more conservative."
    ],
    "highlight": [
     "Strict constructionist — original context",
     "Liberal constructionist — living document"
    ]
   },
   {
    "title": "2.10 Legislating After Decisions and Implementation (pp. 198–199)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Amending the Constitution is the surest way around a ruling. The Eleventh Amendment answered Chisholm v. Georgia (1794; the book spells it “Chisolm”) and is the only amendment changing federal court jurisdiction.",
     "The Fourteenth Amendment effectively overturned Dred Scott; the Sixteenth Amendment (1913) allowed the income tax the Court had struck down.",
     "Failed amendment efforts have targeted abortion, same-sex marriage, and flag burning. Congress can also re-pass a law in a different form.",
     "The Court depends on the executive to carry out rulings: Jackson refused in the Cherokee case, while Eisenhower sent troops to Little Rock."
    ],
    "highlight": []
   },
   {
    "title": "2.10 How Cases Reach the Court and Opinions (pp. 200–201)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Original jurisdiction is rare (e.g., state vs. state border disputes). Most cases are appeals from the 13 circuits and 50 states; about two-thirds come through federal courts.",
     "The petitioner files a petition for certiorari arguing the lower court erred. Worthy claims go on the “discuss list,” and actual (not hypothetical) damage is required.",
     "Rule of four: the appeal is granted when four of nine justices agree, less than a majority.",
     "Decisions are unanimous only 30–40 percent of the time. The chief justice (or the most senior justice in the majority) writes or assigns the majority opinion.",
     "A concurring opinion agrees with the vote but not all the reasoning. A dissenting opinion opposes the majority and has no force of law. A per curiam opinion is issued without full explanation."
    ],
    "highlight": [
     "Petition for certiorari — brief asking the Court to hear an appeal",
     "Rule of four — four justices grant review",
     "Majority opinion — the Court’s ruling and rationale",
     "Concurring opinion — agrees with result, different reasoning",
     "Dissenting opinion — disagrees; no force of law"
    ]
   },
   {
    "title": "2.11 Judicial Activism vs. Judicial Restraint (pp. 202–204)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Brutus No. 1 warned the Court would be above the other branches. Montesquieu’s checks-and-balances ideas shape the limits on the Court.",
     "Judicial activism means striking down laws or reversing policy; it can be conservative (Lochner, 1905) or liberal (Roe v. Wade, Texas abortion law).",
     "Examples: Heller struck down DC’s handgun ban. NFIB v. Sebelius (2012, 5:4) upheld the Affordable Care Act’s individual mandate. Citizens United v. FEC (2010) struck parts of the Bipartisan Campaign Reform Act (2002).",
     "Judicial restraint: elected legislatures should make policy. Chief Justice Harlan Fiske Stone first used the term in a 1936 dissent. Strict constructionists like Scalia call activism “legislating from the bench.”",
     "Critics also say judges lack policy expertise and unpopular rulings may be ignored."
    ],
    "highlight": [
     "Judicial activism — striking down laws or policy",
     "Judicial restraint — defer to elected lawmakers"
    ]
   },
   {
    "title": "2.11 Appointments and Senate Confirmation (pp. 204–206, partial)",
    "banner": "📘 From the AMSCO textbook (Wolfford), not Reese's class notes.",
    "bullets": [
     "Presidents nominate judges and the Senate Judiciary Committee holds hearings. A “litmus test” is a quick check of a nominee’s ideology.",
     "Senatorial courtesy: home-state senators greatly influence lower-court picks. Each senator gets a blue slip; not returning it can stall a district nominee.",
     "Hearings have been public since 1929. The American Bar Association (ABA) rates nominees “highly qualified,” “qualified,” or “not qualified,” and interest groups lobby and run ads.",
     "“Getting Borked”: Reagan’s 1987 nominee Robert Bork, an originalist, faced an ideological confirmation fight (Senators Biden and Edward Kennedy). The PDF stops mid-quote here, on p. 206.",
     "The judicial-appointments numbers table on p. 206 didn’t come through in the text extract, so it isn’t quizzed."
    ],
    "highlight": [
     "Senatorial courtesy — home-state senators’ say over judges (blue slip)"
    ]
   }
  ],
  "flashcards": [
   {
    "front": "The authority to hear a case on appeal from a lower court, which is most of what the Supreme Court does",
    "back": "Appellate jurisdiction"
   },
   {
    "front": "The authority to hear a case for the first time, as the Supreme Court does in cases involving ambassadors or a state as a party",
    "back": "Original jurisdiction"
   },
   {
    "front": "Head of the Department of Justice, who oversees the 94 U.S. attorneys prosecuting federal crimes",
    "back": "Attorney General"
   },
   {
    "front": "Latin for “to make more certain”; the concept a losing party relies on to ask a higher court to review a lower court’s ruling",
    "back": "Certiorari"
   },
   {
    "front": "The courts’ power to examine acts of the other branches and strike down those that conflict with the Constitution",
    "back": "Judicial review"
   },
   {
    "front": "The 94 federal trial courts, where federal cases are first heard with juries, evidence, and witnesses",
    "back": "U.S. District Courts"
   },
   {
    "front": "Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts",
    "back": "U.S. Circuit Courts of Appeals"
   },
   {
    "front": "The nation’s highest court, with a chief justice and eight associates whose rulings become “the law of the land”",
    "back": "U.S. Supreme Court"
   },
   {
    "front": "A court ruling that firmly establishes a legal principle for later cases",
    "back": "Precedent"
   },
   {
    "front": "Latin for “let the decision stand”: the common-law idea of following earlier rulings",
    "back": "Stare decisis"
   },
   {
    "front": "The rule that a lower court must decide a similar case the same way a higher court in its system already did",
    "back": "Binding precedent"
   },
   {
    "front": "Rulings from other courts, like distant circuits, that a judge may consider as a guide but need not follow",
    "back": "Persuasive precedent"
   },
   {
    "front": "Chief justice since 2005 who favors judicial minimalism and compared judges to umpires who apply rules",
    "back": "John Roberts"
   },
   {
    "front": "The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale",
    "back": "Majority opinion"
   },
   {
    "front": "An opinion by a justice who votes with the majority but has reservations about its legal reasoning",
    "back": "Concurring opinion"
   },
   {
    "front": "An opinion by a justice who votes against the majority; it has no force of law but can influence later cases",
    "back": "Dissenting opinion"
   },
   {
    "front": "A judge who interprets the Constitution in its original context",
    "back": "Strict constructionist"
   },
   {
    "front": "A judge who reads the Constitution as a living document, considering changes in society since ratification",
    "back": "Liberal constructionist"
   },
   {
    "front": "A brief the petitioner files arguing why the lower court erred, asking the Supreme Court to take the appeal",
    "back": "Petition for certiorari"
   },
   {
    "front": "The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it",
    "back": "Rule of four"
   },
   {
    "front": "Judges striking down laws or reversing public policy (“think judges acting to create the law”)",
    "back": "Judicial activism"
   },
   {
    "front": "The view that elected legislatures should make policy and judges should strike down laws only when they clearly contradict the Constitution",
    "back": "Judicial restraint"
   },
   {
    "front": "The custom that home-state senators have strong say, even a veto through the blue slip, over judge nominees from their state",
    "back": "Senatorial courtesy"
   },
   {
    "front": "Must-know case (1803): the Court said it could not issue Marbury’s commission, and in doing so established judicial review",
    "back": "Marbury v. Madison (1803)"
   },
   {
    "front": "Foundational document: Hamilton calls the judiciary the “least dangerous” branch, with neither sword nor purse, and defends life terms and judicial review",
    "back": "Federalist No. 78"
   },
   {
    "front": "The only crime defined in the Constitution: levying war against the U.S. or giving aid and comfort to its enemies",
    "back": "Treason"
   },
   {
    "front": "Anti-Federalist essay warning that unaccountable judges would “feel themselves independent of heaven itself”",
    "back": "Brutus No. 15"
   },
   {
    "front": "Law of 1789 that set up district courts, three circuit courts, and a six-justice Supreme Court",
    "back": "Judiciary Act of 1789"
   },
   {
    "front": "A Court decision issued without the full explanation",
    "back": "Per curiam opinion"
   },
   {
    "front": "The government is protected from lawsuits unless it allows them",
    "back": "Sovereign immunity"
   },
   {
    "front": "Quick test of a judicial nominee’s ideology, often by asking about one controversial issue",
    "back": "Litmus test"
   },
   {
    "front": "Judge Bork’s philosophy of reading the Constitution as the framers intended",
    "back": "Originalism (original intent)"
   },
   {
    "front": "1937 case where Justice Owen Roberts switched sides and upheld a minimum wage law, “the switch in time that saved nine”",
    "back": "West Coast Hotel v. Parrish (1937)"
   }
  ],
  "quiz": [
   {
    "sourceId": "appellate",
    "q": "Which term matches: “The authority to hear a case on appeal from a lower court, which is most of what the Supreme Court does”?",
    "choices": [
     "Appellate jurisdiction",
     "Judicial review",
     "Original jurisdiction",
     "U.S. District Courts"
    ],
    "answer": 0,
    "explain": "Appellate jurisdiction: The authority to hear a case on appeal from a lower court, which is most of what the Supreme Court does (book p. 179)."
   },
   {
    "sourceId": "appellate",
    "q": "Which description matches “Appellate jurisdiction”?",
    "choices": [
     "The authority to hear a case on appeal from a lower court, which is most of what the Supreme Court does",
     "The courts’ power to examine acts of the other branches and strike down those that conflict with the Constitution",
     "The authority to hear a case for the first time, as the Supreme Court does in cases involving ambassadors or a state as a party",
     "The 94 federal trial courts, where federal cases are first heard with juries, evidence, and witnesses"
    ],
    "answer": 0,
    "explain": "Appellate jurisdiction: The authority to hear a case on appeal from a lower court, which is most of what the Supreme Court does (book p. 179)."
   },
   {
    "sourceId": "original",
    "q": "Which term matches: “The authority to hear a case for the first time, as the Supreme Court does in cases involving ambassadors or a state as a party”?",
    "choices": [
     "Original jurisdiction",
     "Judicial review",
     "Appellate jurisdiction",
     "U.S. Circuit Courts of Appeals"
    ],
    "answer": 0,
    "explain": "Original jurisdiction: The authority to hear a case for the first time, as the Supreme Court does in cases involving ambassadors or a state as a party (book p. 179)."
   },
   {
    "sourceId": "original",
    "q": "Which description matches “Original jurisdiction”?",
    "choices": [
     "The authority to hear a case for the first time, as the Supreme Court does in cases involving ambassadors or a state as a party",
     "The courts’ power to examine acts of the other branches and strike down those that conflict with the Constitution",
     "The authority to hear a case on appeal from a lower court, which is most of what the Supreme Court does",
     "Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts"
    ],
    "answer": 0,
    "explain": "Original jurisdiction: The authority to hear a case for the first time, as the Supreme Court does in cases involving ambassadors or a state as a party (book p. 179)."
   },
   {
    "sourceId": "ag",
    "q": "Which term matches: “Head of the Department of Justice, who oversees the 94 U.S. attorneys prosecuting federal crimes”?",
    "choices": [
     "Attorney General",
     "U.S. District Courts",
     "U.S. Supreme Court",
     "U.S. Circuit Courts of Appeals"
    ],
    "answer": 0,
    "explain": "Attorney General: Head of the Department of Justice, who oversees the 94 U.S. attorneys prosecuting federal crimes (book p. 182)."
   },
   {
    "sourceId": "ag",
    "q": "What is the Attorney General?",
    "choices": [
     "Head of the Department of Justice, who oversees the 94 U.S. attorneys prosecuting federal crimes",
     "The 94 federal trial courts, where federal cases are first heard with juries, evidence, and witnesses",
     "The nation’s highest court, with a chief justice and eight associates whose rulings become “the law of the land”",
     "Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts"
    ],
    "answer": 0,
    "explain": "Attorney General: Head of the Department of Justice, who oversees the 94 U.S. attorneys prosecuting federal crimes (book p. 182)."
   },
   {
    "sourceId": "cert",
    "q": "Which term matches: “Latin for “to make more certain”; the concept a losing party relies on to ask a higher court to review a lower court’s ruling”?",
    "choices": [
     "Certiorari",
     "Rule of four",
     "Judicial review",
     "U.S. Circuit Courts of Appeals"
    ],
    "answer": 0,
    "explain": "Certiorari: Latin for “to make more certain”; the concept a losing party relies on to ask a higher court to review a lower court’s ruling (book p. 183)."
   },
   {
    "sourceId": "cert",
    "q": "Which description matches “Certiorari”?",
    "choices": [
     "Latin for “to make more certain”; the concept a losing party relies on to ask a higher court to review a lower court’s ruling",
     "The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it",
     "The courts’ power to examine acts of the other branches and strike down those that conflict with the Constitution",
     "Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts"
    ],
    "answer": 0,
    "explain": "Certiorari: Latin for “to make more certain”; the concept a losing party relies on to ask a higher court to review a lower court’s ruling (book p. 183)."
   },
   {
    "sourceId": "jr",
    "q": "Which term matches: “The courts’ power to examine acts of the other branches and strike down those that conflict with the Constitution”?",
    "choices": [
     "Judicial review",
     "Appellate jurisdiction",
     "Original jurisdiction",
     "Certiorari"
    ],
    "answer": 0,
    "explain": "Judicial review: The courts’ power to examine acts of the other branches and strike down those that conflict with the Constitution (book p. 180)."
   },
   {
    "sourceId": "jr",
    "q": "Which description matches “Judicial review”?",
    "choices": [
     "The courts’ power to examine acts of the other branches and strike down those that conflict with the Constitution",
     "The authority to hear a case on appeal from a lower court, which is most of what the Supreme Court does",
     "The authority to hear a case for the first time, as the Supreme Court does in cases involving ambassadors or a state as a party",
     "Latin for “to make more certain”; the concept a losing party relies on to ask a higher court to review a lower court’s ruling"
    ],
    "answer": 0,
    "explain": "Judicial review: The courts’ power to examine acts of the other branches and strike down those that conflict with the Constitution (book p. 180)."
   },
   {
    "sourceId": "district",
    "q": "Which term matches: “The 94 federal trial courts, where federal cases are first heard with juries, evidence, and witnesses”?",
    "choices": [
     "U.S. District Courts",
     "U.S. Supreme Court",
     "Attorney General",
     "U.S. Circuit Courts of Appeals"
    ],
    "answer": 0,
    "explain": "U.S. District Courts: The 94 federal trial courts, where federal cases are first heard with juries, evidence, and witnesses (book p. 182)."
   },
   {
    "sourceId": "district",
    "q": "What is the U.S. District Courts?",
    "choices": [
     "The 94 federal trial courts, where federal cases are first heard with juries, evidence, and witnesses",
     "The nation’s highest court, with a chief justice and eight associates whose rulings become “the law of the land”",
     "Head of the Department of Justice, who oversees the 94 U.S. attorneys prosecuting federal crimes",
     "Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts"
    ],
    "answer": 0,
    "explain": "U.S. District Courts: The 94 federal trial courts, where federal cases are first heard with juries, evidence, and witnesses (book p. 182)."
   },
   {
    "sourceId": "circuit",
    "q": "Which term matches: “Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts”?",
    "choices": [
     "U.S. Circuit Courts of Appeals",
     "Attorney General",
     "U.S. Supreme Court",
     "U.S. District Courts"
    ],
    "answer": 0,
    "explain": "U.S. Circuit Courts of Appeals: Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts (book p. 183)."
   },
   {
    "sourceId": "circuit",
    "q": "What is the U.S. Circuit Courts of Appeals?",
    "choices": [
     "Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts",
     "Head of the Department of Justice, who oversees the 94 U.S. attorneys prosecuting federal crimes",
     "The nation’s highest court, with a chief justice and eight associates whose rulings become “the law of the land”",
     "The 94 federal trial courts, where federal cases are first heard with juries, evidence, and witnesses"
    ],
    "answer": 0,
    "explain": "U.S. Circuit Courts of Appeals: Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts (book p. 183)."
   },
   {
    "sourceId": "scotus",
    "q": "Which term matches: “The nation’s highest court, with a chief justice and eight associates whose rulings become “the law of the land””?",
    "choices": [
     "U.S. Supreme Court",
     "Attorney General",
     "U.S. District Courts",
     "U.S. Circuit Courts of Appeals"
    ],
    "answer": 0,
    "explain": "U.S. Supreme Court: The nation’s highest court, with a chief justice and eight associates whose rulings become “the law of the land” (book p. 184)."
   },
   {
    "sourceId": "scotus",
    "q": "What is the U.S. Supreme Court?",
    "choices": [
     "The nation’s highest court, with a chief justice and eight associates whose rulings become “the law of the land”",
     "Head of the Department of Justice, who oversees the 94 U.S. attorneys prosecuting federal crimes",
     "The 94 federal trial courts, where federal cases are first heard with juries, evidence, and witnesses",
     "Mid-level federal courts in 13 circuits whose panels of three judges review points of law, not facts"
    ],
    "answer": 0,
    "explain": "U.S. Supreme Court: The nation’s highest court, with a chief justice and eight associates whose rulings become “the law of the land” (book p. 184)."
   },
   {
    "sourceId": "precedent",
    "q": "Which term matches: “A court ruling that firmly establishes a legal principle for later cases”?",
    "choices": [
     "Precedent",
     "John Roberts",
     "Senatorial courtesy",
     "U.S. Supreme Court"
    ],
    "answer": 0,
    "explain": "Precedent: A court ruling that firmly establishes a legal principle for later cases (book p. 188)."
   },
   {
    "sourceId": "precedent",
    "q": "Which description matches “Precedent”?",
    "choices": [
     "A court ruling that firmly establishes a legal principle for later cases",
     "Chief justice since 2005 who favors judicial minimalism and compared judges to umpires who apply rules",
     "The custom that home-state senators have strong say, even a veto through the blue slip, over judge nominees from their state",
     "The nation’s highest court, with a chief justice and eight associates whose rulings become “the law of the land”"
    ],
    "answer": 0,
    "explain": "Precedent: A court ruling that firmly establishes a legal principle for later cases (book p. 188)."
   },
   {
    "sourceId": "stare",
    "q": "Which term matches: “Latin for “let the decision stand”: the common-law idea of following earlier rulings”?",
    "choices": [
     "Stare decisis",
     "Persuasive precedent",
     "John Roberts",
     "Judicial activism"
    ],
    "answer": 0,
    "explain": "Stare decisis: Latin for “let the decision stand”: the common-law idea of following earlier rulings (book p. 188)."
   },
   {
    "sourceId": "stare",
    "q": "Which description matches “Stare decisis”?",
    "choices": [
     "Latin for “let the decision stand”: the common-law idea of following earlier rulings",
     "Rulings from other courts, like distant circuits, that a judge may consider as a guide but need not follow",
     "Chief justice since 2005 who favors judicial minimalism and compared judges to umpires who apply rules",
     "Judges striking down laws or reversing public policy (“think judges acting to create the law”)"
    ],
    "answer": 0,
    "explain": "Stare decisis: Latin for “let the decision stand”: the common-law idea of following earlier rulings (book p. 188)."
   },
   {
    "sourceId": "binding",
    "q": "Which term matches: “The rule that a lower court must decide a similar case the same way a higher court in its system already did”?",
    "choices": [
     "Binding precedent",
     "Persuasive precedent",
     "John Roberts",
     "Strict constructionist"
    ],
    "answer": 0,
    "explain": "Binding precedent: The rule that a lower court must decide a similar case the same way a higher court in its system already did (book p. 188)."
   },
   {
    "sourceId": "binding",
    "q": "Which description matches “Binding precedent”?",
    "choices": [
     "The rule that a lower court must decide a similar case the same way a higher court in its system already did",
     "Rulings from other courts, like distant circuits, that a judge may consider as a guide but need not follow",
     "Chief justice since 2005 who favors judicial minimalism and compared judges to umpires who apply rules",
     "A judge who interprets the Constitution in its original context"
    ],
    "answer": 0,
    "explain": "Binding precedent: The rule that a lower court must decide a similar case the same way a higher court in its system already did (book p. 188)."
   },
   {
    "sourceId": "persuasive",
    "q": "Which term matches: “Rulings from other courts, like distant circuits, that a judge may consider as a guide but need not follow”?",
    "choices": [
     "Persuasive precedent",
     "Stare decisis",
     "Binding precedent",
     "John Roberts"
    ],
    "answer": 0,
    "explain": "Persuasive precedent: Rulings from other courts, like distant circuits, that a judge may consider as a guide but need not follow (book p. 188)."
   },
   {
    "sourceId": "persuasive",
    "q": "Which description matches “Persuasive precedent”?",
    "choices": [
     "Rulings from other courts, like distant circuits, that a judge may consider as a guide but need not follow",
     "Latin for “let the decision stand”: the common-law idea of following earlier rulings",
     "The rule that a lower court must decide a similar case the same way a higher court in its system already did",
     "Chief justice since 2005 who favors judicial minimalism and compared judges to umpires who apply rules"
    ],
    "answer": 0,
    "explain": "Persuasive precedent: Rulings from other courts, like distant circuits, that a judge may consider as a guide but need not follow (book p. 188)."
   },
   {
    "sourceId": "roberts",
    "q": "Which term matches: “Chief justice since 2005 who favors judicial minimalism and compared judges to umpires who apply rules”?",
    "choices": [
     "John Roberts",
     "Precedent",
     "Binding precedent",
     "Persuasive precedent"
    ],
    "answer": 0,
    "explain": "John Roberts: Chief justice since 2005 who favors judicial minimalism and compared judges to umpires who apply rules (book p. 193)."
   },
   {
    "sourceId": "roberts",
    "q": "What is Chief Justice John Roberts?",
    "choices": [
     "Chief justice since 2005 who favors judicial minimalism and compared judges to umpires who apply rules",
     "A court ruling that firmly establishes a legal principle for later cases",
     "The rule that a lower court must decide a similar case the same way a higher court in its system already did",
     "Rulings from other courts, like distant circuits, that a judge may consider as a guide but need not follow"
    ],
    "answer": 0,
    "explain": "John Roberts: Chief justice since 2005 who favors judicial minimalism and compared judges to umpires who apply rules (book p. 193)."
   },
   {
    "sourceId": "majority",
    "q": "Which term matches: “The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale”?",
    "choices": [
     "Majority opinion",
     "Dissenting opinion",
     "Concurring opinion",
     "Rule of four"
    ],
    "answer": 0,
    "explain": "Majority opinion: The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale (book p. 201)."
   },
   {
    "sourceId": "majority",
    "q": "What is a majority opinion?",
    "choices": [
     "The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale",
     "An opinion by a justice who votes against the majority; it has no force of law but can influence later cases",
     "An opinion by a justice who votes with the majority but has reservations about its legal reasoning",
     "The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it"
    ],
    "answer": 0,
    "explain": "Majority opinion: The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale (book p. 201)."
   },
   {
    "sourceId": "concurring",
    "q": "Which term matches: “An opinion by a justice who votes with the majority but has reservations about its legal reasoning”?",
    "choices": [
     "Concurring opinion",
     "Dissenting opinion",
     "Majority opinion",
     "Petition for certiorari"
    ],
    "answer": 0,
    "explain": "Concurring opinion: An opinion by a justice who votes with the majority but has reservations about its legal reasoning (book p. 201)."
   },
   {
    "sourceId": "concurring",
    "q": "What is a concurring opinion?",
    "choices": [
     "An opinion by a justice who votes with the majority but has reservations about its legal reasoning",
     "An opinion by a justice who votes against the majority; it has no force of law but can influence later cases",
     "The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale",
     "A brief the petitioner files arguing why the lower court erred, asking the Supreme Court to take the appeal"
    ],
    "answer": 0,
    "explain": "Concurring opinion: An opinion by a justice who votes with the majority but has reservations about its legal reasoning (book p. 201)."
   },
   {
    "sourceId": "dissenting",
    "q": "Which term matches: “An opinion by a justice who votes against the majority; it has no force of law but can influence later cases”?",
    "choices": [
     "Dissenting opinion",
     "Concurring opinion",
     "Majority opinion",
     "Strict constructionist"
    ],
    "answer": 0,
    "explain": "Dissenting opinion: An opinion by a justice who votes against the majority; it has no force of law but can influence later cases (book p. 201)."
   },
   {
    "sourceId": "dissenting",
    "q": "What is a dissenting opinion?",
    "choices": [
     "An opinion by a justice who votes against the majority; it has no force of law but can influence later cases",
     "An opinion by a justice who votes with the majority but has reservations about its legal reasoning",
     "The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale",
     "A judge who interprets the Constitution in its original context"
    ],
    "answer": 0,
    "explain": "Dissenting opinion: An opinion by a justice who votes against the majority; it has no force of law but can influence later cases (book p. 201)."
   },
   {
    "sourceId": "strict",
    "q": "Which term matches: “A judge who interprets the Constitution in its original context”?",
    "choices": [
     "Strict constructionist",
     "Liberal constructionist",
     "Rule of four",
     "Dissenting opinion"
    ],
    "answer": 0,
    "explain": "Strict constructionist: A judge who interprets the Constitution in its original context (book p. 195)."
   },
   {
    "sourceId": "strict",
    "q": "What is a strict constructionist?",
    "choices": [
     "A judge who interprets the Constitution in its original context",
     "A judge who reads the Constitution as a living document, considering changes in society since ratification",
     "The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it",
     "An opinion by a justice who votes against the majority; it has no force of law but can influence later cases"
    ],
    "answer": 0,
    "explain": "Strict constructionist: A judge who interprets the Constitution in its original context (book p. 195)."
   },
   {
    "sourceId": "liberal",
    "q": "Which term matches: “A judge who reads the Constitution as a living document, considering changes in society since ratification”?",
    "choices": [
     "Liberal constructionist",
     "Strict constructionist",
     "Majority opinion",
     "Rule of four"
    ],
    "answer": 0,
    "explain": "Liberal constructionist: A judge who reads the Constitution as a living document, considering changes in society since ratification (book p. 195)."
   },
   {
    "sourceId": "liberal",
    "q": "What is a liberal constructionist?",
    "choices": [
     "A judge who reads the Constitution as a living document, considering changes in society since ratification",
     "A judge who interprets the Constitution in its original context",
     "The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale",
     "The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it"
    ],
    "answer": 0,
    "explain": "Liberal constructionist: A judge who reads the Constitution as a living document, considering changes in society since ratification (book p. 195)."
   },
   {
    "sourceId": "petition",
    "q": "Which term matches: “A brief the petitioner files arguing why the lower court erred, asking the Supreme Court to take the appeal”?",
    "choices": [
     "Petition for certiorari",
     "Rule of four",
     "Strict constructionist",
     "Concurring opinion"
    ],
    "answer": 0,
    "explain": "Petition for certiorari: A brief the petitioner files arguing why the lower court erred, asking the Supreme Court to take the appeal (book p. 200)."
   },
   {
    "sourceId": "petition",
    "q": "What is a petition for certiorari?",
    "choices": [
     "A brief the petitioner files arguing why the lower court erred, asking the Supreme Court to take the appeal",
     "The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it",
     "A judge who interprets the Constitution in its original context",
     "An opinion by a justice who votes with the majority but has reservations about its legal reasoning"
    ],
    "answer": 0,
    "explain": "Petition for certiorari: A brief the petitioner files arguing why the lower court erred, asking the Supreme Court to take the appeal (book p. 200)."
   },
   {
    "sourceId": "four",
    "q": "Which term matches: “The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it”?",
    "choices": [
     "Rule of four",
     "Petition for certiorari",
     "Certiorari",
     "Majority opinion"
    ],
    "answer": 0,
    "explain": "Rule of four: The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it (book p. 201)."
   },
   {
    "sourceId": "four",
    "q": "What is the rule of four?",
    "choices": [
     "The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it",
     "A brief the petitioner files arguing why the lower court erred, asking the Supreme Court to take the appeal",
     "Latin for “to make more certain”; the concept a losing party relies on to ask a higher court to review a lower court’s ruling",
     "The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale"
    ],
    "answer": 0,
    "explain": "Rule of four: The custom that the Supreme Court takes an appeal once four of the nine justices agree to hear it (book p. 201)."
   },
   {
    "sourceId": "activism",
    "q": "Which term matches: “Judges striking down laws or reversing public policy (“think judges acting to create the law”)”?",
    "choices": [
     "Judicial activism",
     "Judicial restraint",
     "Senatorial courtesy",
     "Original jurisdiction"
    ],
    "answer": 0,
    "explain": "Judicial activism: Judges striking down laws or reversing public policy (“think judges acting to create the law”) (book p. 202)."
   },
   {
    "sourceId": "activism",
    "q": "Which description matches “Judicial activism”?",
    "choices": [
     "Judges striking down laws or reversing public policy (“think judges acting to create the law”)",
     "The view that elected legislatures should make policy and judges should strike down laws only when they clearly contradict the Constitution",
     "The custom that home-state senators have strong say, even a veto through the blue slip, over judge nominees from their state",
     "The authority to hear a case for the first time, as the Supreme Court does in cases involving ambassadors or a state as a party"
    ],
    "answer": 0,
    "explain": "Judicial activism: Judges striking down laws or reversing public policy (“think judges acting to create the law”) (book p. 202)."
   },
   {
    "sourceId": "restraint",
    "q": "Which term matches: “The view that elected legislatures should make policy and judges should strike down laws only when they clearly contradict the Constitution”?",
    "choices": [
     "Judicial restraint",
     "Senatorial courtesy",
     "Judicial activism",
     "Dissenting opinion"
    ],
    "answer": 0,
    "explain": "Judicial restraint: The view that elected legislatures should make policy and judges should strike down laws only when they clearly contradict the Constitution (book p. 203)."
   },
   {
    "sourceId": "restraint",
    "q": "Which description matches “Judicial restraint”?",
    "choices": [
     "The view that elected legislatures should make policy and judges should strike down laws only when they clearly contradict the Constitution",
     "The custom that home-state senators have strong say, even a veto through the blue slip, over judge nominees from their state",
     "Judges striking down laws or reversing public policy (“think judges acting to create the law”)",
     "An opinion by a justice who votes against the majority; it has no force of law but can influence later cases"
    ],
    "answer": 0,
    "explain": "Judicial restraint: The view that elected legislatures should make policy and judges should strike down laws only when they clearly contradict the Constitution (book p. 203)."
   },
   {
    "sourceId": "courtesy",
    "q": "Which term matches: “The custom that home-state senators have strong say, even a veto through the blue slip, over judge nominees from their state”?",
    "choices": [
     "Senatorial courtesy",
     "Judicial restraint",
     "Judicial activism",
     "Majority opinion"
    ],
    "answer": 0,
    "explain": "Senatorial courtesy: The custom that home-state senators have strong say, even a veto through the blue slip, over judge nominees from their state (book p. 205)."
   },
   {
    "sourceId": "courtesy",
    "q": "Which description matches “Senatorial courtesy”?",
    "choices": [
     "The custom that home-state senators have strong say, even a veto through the blue slip, over judge nominees from their state",
     "The view that elected legislatures should make policy and judges should strike down laws only when they clearly contradict the Constitution",
     "Judges striking down laws or reversing public policy (“think judges acting to create the law”)",
     "The opinion reflecting the Court’s ruling that sums up the case, the decision, and its rationale"
    ],
    "answer": 0,
    "explain": "Senatorial courtesy: The custom that home-state senators have strong say, even a veto through the blue slip, over judge nominees from their state (book p. 205)."
   },
   {
    "sourceId": "marbury",
    "q": "What did Marbury v. Madison (1803) establish?",
    "choices": [
     "Judicial review, the Court’s power to strike down laws that conflict with the Constitution",
     "The rule of four for accepting cases",
     "That Congress can expand the Court’s original jurisdiction",
     "That states may ignore federal court rulings"
    ],
    "answer": 0,
    "explain": "Marshall voided part of the Judiciary Act of 1789 (book pp. 184–186)."
   },
   {
    "sourceId": "marbury",
    "q": "Which must-know case began with undelivered “midnight judge” commissions?",
    "choices": [
     "Marbury v. Madison (1803)",
     "McCulloch v. Maryland (1819)",
     "Dred Scott v. Sandford (1857)",
     "Chisholm v. Georgia (1794)"
    ],
    "answer": 0,
    "explain": "Adams’s late appointments weren’t delivered, and Madison held them (book p. 185)."
   },
   {
    "sourceId": "marbury",
    "q": "Why did the Court say it could not order Marbury’s commission delivered?",
    "choices": [
     "The law giving it that power conflicted with Article III by expanding its original jurisdiction",
     "Marbury had no right to the commission",
     "The president has executive privilege over commissions",
     "The case had become moot after Marbury died"
    ],
    "answer": 0,
    "explain": "Decision: “yes and no,” unanimous 4:0 (book pp. 184–185)."
   },
   {
    "sourceId": "fed78",
    "q": "In Federalist No. 78, why does Hamilton call the judiciary the “least dangerous” branch?",
    "choices": [
     "It controls neither the sword nor the purse, only judgment",
     "It is elected directly by the people",
     "It can be overruled by any state court",
     "Its judges serve short terms"
    ],
    "answer": 0,
    "explain": "Hamilton argued it posed no threat to liberty (book p. 180)."
   },
   {
    "sourceId": "fed78",
    "q": "Which foundational document defends life terms (“good behavior”) and judicial review?",
    "choices": [
     "Federalist No. 78",
     "Federalist No. 70",
     "Brutus No. 15",
     "Federalist No. 80"
    ],
    "answer": 0,
    "explain": "Permanency protects judges making unpopular but constitutional rulings (book p. 180)."
   },
   {
    "sourceId": "fed78",
    "q": "What did Brutus No. 15 warn about federal judges?",
    "choices": [
     "They would feel “independent of heaven itself” with no check on them",
     "They would be too weak to enforce rulings",
     "They would be elected by Congress",
     "They would refuse to hear state cases"
    ],
    "answer": 0,
    "explain": "Anti-Federalists feared an unaccountable judiciary (book p. 180)."
   },
   {
    "sourceId": "treason",
    "q": "How does the Constitution define treason?",
    "choices": [
     "Levying war against the United States or giving aid and comfort to its enemies",
     "Criticizing the president in wartime",
     "Lying to Congress under oath",
     "Refusing to pay federal taxes"
    ],
    "answer": 0,
    "explain": "Treason is the only crime defined in the Constitution (book p. 179)."
   },
   {
    "sourceId": "treason",
    "q": "Which crime is the only one defined in the Constitution?",
    "choices": [
     "Treason",
     "Counterfeiting",
     "Bribery",
     "Mail fraud"
    ],
    "answer": 0,
    "explain": "Conviction requires two witnesses or a confession in open court (book p. 179)."
   },
   {
    "sourceId": "goodbehavior",
    "q": "What does it mean that federal judges serve during “good behavior”?",
    "choices": [
     "They effectively have life terms",
     "They serve four-year terms",
     "They must be reconfirmed every six years",
     "They can be fired by the president at will"
    ],
    "answer": 0,
    "explain": "Judges’ pay also can’t be reduced (book p. 179)."
   },
   {
    "sourceId": "goodbehavior",
    "q": "Which part of the Constitution creates only the Supreme Court and lets Congress create lower courts?",
    "choices": [
     "Article III",
     "Article I",
     "Article II",
     "Article VI"
    ],
    "answer": 0,
    "explain": "Congress created the “inferior” courts (book p. 179)."
   },
   {
    "sourceId": "judact",
    "q": "What did the Judiciary Act of 1789 create?",
    "choices": [
     "One district court per state, three circuit courts, and a six-justice Supreme Court",
     "A nine-justice Supreme Court and 94 district courts",
     "The U.S. Court of Claims",
     "The rule of four"
    ],
    "answer": 0,
    "explain": "Justices “rode circuit” to hold appeals courts (book p. 181)."
   },
   {
    "sourceId": "judact",
    "q": "What was “riding circuit”?",
    "choices": [
     "Supreme Court justices traveling to preside over regional appeals courts",
     "Senators reviewing judicial nominees",
     "Judges hearing cases without a jury",
     "Lawyers filing appeals in every circuit"
    ],
    "answer": 0,
    "explain": "Appeals courts became permanent in 1891 (book pp. 181, 183)."
   },
   {
    "sourceId": "courtsize",
    "q": "About how many cases does the Supreme Court hear each term?",
    "choices": [
     "About 80 to 100",
     "About 10",
     "About 1,000",
     "About 300,000"
    ],
    "answer": 0,
    "explain": "District courts handle about 300,000 filings; the Court picks a few (book p. 181)."
   },
   {
    "sourceId": "courtsize",
    "q": "How do circuit court judges usually hear appeals?",
    "choices": [
     "In panels of three judges",
     "With a 12-person jury",
     "All nine together",
     "One judge alone with witnesses"
    ],
    "answer": 0,
    "explain": "Appeals courts rule on points of law (book pp. 181, 183)."
   },
   {
    "sourceId": "civil",
    "q": "What standard of proof applies in civil cases?",
    "choices": [
     "A “preponderance of evidence”",
     "Beyond a reasonable doubt",
     "Unanimous consent",
     "Original intent"
    ],
    "answer": 0,
    "explain": "Civil plaintiffs must show liability by a preponderance (book p. 182)."
   },
   {
    "sourceId": "civil",
    "q": "What is an injunction?",
    "choices": [
     "A court order to a party to do or stop doing something",
     "A Supreme Court decision without explanation",
     "A petition asking for appeal",
     "A ruling that a law is unconstitutional"
    ],
    "answer": 0,
    "explain": "Courts may issue injunctions after decisions (book p. 182)."
   },
   {
    "sourceId": "sovereign",
    "q": "What is sovereign immunity?",
    "choices": [
     "The government is protected from lawsuits unless it allows them",
     "Judges cannot be removed from office",
     "Ambassadors cannot be tried in U.S. courts",
     "States can ignore federal laws"
    ],
    "answer": 0,
    "explain": "Congress later created a Court of Claims for suits (book p. 183)."
   },
   {
    "sourceId": "sovereign",
    "q": "Which court did Congress create so citizens could bring complaints against the United States?",
    "choices": [
     "The U.S. Court of Claims",
     "The Federal Circuit",
     "The DC Circuit",
     "The Court of the Whole"
    ],
    "answer": 0,
    "explain": "It is an exception to sovereign immunity (book p. 183)."
   },
   {
    "sourceId": "marshall",
    "q": "Who is called the “Father of the Supreme Court”?",
    "choices": [
     "John Marshall",
     "John Jay",
     "Roger Taney",
     "Earl Warren"
    ],
    "answer": 0,
    "explain": "He was chief justice 1801–1835 and built a unified Court (book p. 189)."
   },
   {
    "sourceId": "marshall",
    "q": "Who was the first chief justice?",
    "choices": [
     "John Jay",
     "John Marshall",
     "Roger Taney",
     "Earl Warren"
    ],
    "answer": 0,
    "explain": "Jay later resigned (book p. 189)."
   },
   {
    "sourceId": "overturn",
    "q": "Which pair shows the Court overturning its own precedent?",
    "choices": [
     "Plessy v. Ferguson (1896) → Brown v. Board of Education (1954)",
     "Baker v. Carr → Shaw v. Reno",
     "Marbury v. Madison → McCulloch v. Maryland",
     "Gideon → Miranda"
    ],
    "answer": 0,
    "explain": "Brown reversed Plessy’s separate-but-equal principle (book p. 191)."
   },
   {
    "sourceId": "overturn",
    "q": "Smith v. Allwright (1944) overruled which case only 9 years later?",
    "choices": [
     "Grovey v. Townsend (1935)",
     "Plessy v. Ferguson (1896)",
     "Lochner v. New York (1905)",
     "Dred Scott v. Sandford (1857)"
    ],
    "answer": 0,
    "explain": "New justices and wartime views on democracy changed the outcome (book p. 191)."
   },
   {
    "sourceId": "dred",
    "q": "What did Dred Scott v. Sandford (1857) hold?",
    "choices": [
     "Scott was not a citizen and could not sue in federal court",
     "Slavery was unconstitutional everywhere",
     "Congress could not tax income",
     "States must redraw districts"
    ],
    "answer": 0,
    "explain": "The Fourteenth Amendment later effectively overturned it (book pp. 195, 198)."
   },
   {
    "sourceId": "dred",
    "q": "Which amendment effectively overturned Dred Scott v. Sandford?",
    "choices": [
     "The Fourteenth Amendment",
     "The Eleventh Amendment",
     "The Sixteenth Amendment",
     "The Twenty-second Amendment"
    ],
    "answer": 0,
    "explain": "It guaranteed birthright citizenship and equal protection (book p. 198)."
   },
   {
    "sourceId": "pack",
    "q": "What was FDR’s 1937 Court-packing plan?",
    "choices": [
     "Add one justice for each justice over 70, up to six new members",
     "Limit justices to 10-year terms",
     "Let Congress overrule Court decisions",
     "Abolish the circuit courts"
    ],
    "answer": 0,
    "explain": "Even many allies saw it as an attack on judicial independence (book p. 196)."
   },
   {
    "sourceId": "pack",
    "q": "What is “the switch in time that saved nine”?",
    "choices": [
     "Justice Owen Roberts switching to uphold a minimum wage law in West Coast Hotel v. Parrish (1937)",
     "FDR dropping his plan after losing an election",
     "The Senate confirming nine justices at once",
     "Chief Justice Hughes resigning"
    ],
    "answer": 0,
    "explain": "After that, the Court upheld New Deal measures (book p. 196)."
   },
   {
    "sourceId": "warren",
    "q": "Which Court expanded civil rights and liberties in cases like Brown, Gideon, and Miranda?",
    "choices": [
     "The Warren Court",
     "The Taney Court",
     "The Hughes Court",
     "The Rehnquist Court"
    ],
    "answer": 0,
    "explain": "The Warren Court began in 1953 under Eisenhower appointee Earl Warren (book pp. 196–197)."
   },
   {
    "sourceId": "warren",
    "q": "Which case did the Warren Court decide in 1966?",
    "choices": [
     "Miranda",
     "Lochner v. New York",
     "Dred Scott v. Sandford",
     "Plessy v. Ferguson"
    ],
    "answer": 0,
    "explain": "Other Warren Court cases include Mapp, Gideon, and Tinker (book p. 197)."
   },
   {
    "sourceId": "lochner",
    "q": "What did Lochner v. New York (1905) do?",
    "choices": [
     "Struck down a New York law limiting bakers to 10 hours a day",
     "Upheld a state minimum wage law",
     "Created the income tax",
     "Established judicial review"
    ],
    "answer": 0,
    "explain": "It reflected a laissez-faire Court (book p. 195)."
   },
   {
    "sourceId": "lochner",
    "q": "Why does the book call the Lochner ruling conservative judicial activism?",
    "choices": [
     "It struck down an established liberal worker-protection law",
     "It refused to rule on a political question",
     "It expanded voting rights",
     "It followed precedent strictly"
    ],
    "answer": 0,
    "explain": "Activism can be conservative or liberal (book p. 202)."
   },
   {
    "sourceId": "eleventh",
    "q": "Which amendment is the only one that alters the federal courts’ jurisdiction?",
    "choices": [
     "The Eleventh Amendment",
     "The Fourteenth Amendment",
     "The Sixteenth Amendment",
     "The Seventeenth Amendment"
    ],
    "answer": 0,
    "explain": "It answered Chisholm v. Georgia, spelled “Chisolm” in the book (book p. 198)."
   },
   {
    "sourceId": "eleventh",
    "q": "Which amendment was ratified to allow the national income tax after the Court struck it down?",
    "choices": [
     "The Sixteenth Amendment (1913)",
     "The Eleventh Amendment (1795)",
     "The Fourteenth Amendment (1868)",
     "The Twenty-second Amendment (1951)"
    ],
    "answer": 0,
    "explain": "Amending is the surest way around a ruling (book p. 198)."
   },
   {
    "sourceId": "jackson",
    "q": "“John Marshall has made his decision, now let him enforce it” shows what weakness of the Court?",
    "choices": [
     "It depends on the executive branch to carry out its rulings",
     "It cannot hear appeals from state courts",
     "It cannot declare laws unconstitutional",
     "It has no life-tenure protection"
    ],
    "answer": 0,
    "explain": "Jackson reportedly said this after Worcester v. Georgia (1832) (book pp. 194, 199)."
   },
   {
    "sourceId": "jackson",
    "q": "How did Eisenhower respond to a Court desegregation order in Little Rock?",
    "choices": [
     "He sent troops to carry out the ruling",
     "He refused to enforce it",
     "He packed the Court",
     "He issued a pocket veto"
    ],
    "answer": 0,
    "explain": "Implementation depends on the executive (book p. 199)."
   },
   {
    "sourceId": "unanimity",
    "q": "About how often is the Court unanimous today?",
    "choices": [
     "About 30 to 40 percent of the time",
     "Almost always",
     "Never",
     "About 90 percent of the time"
    ],
    "answer": 0,
    "explain": "John Marshall’s legacy of unanimity has vanished (book p. 201)."
   },
   {
    "sourceId": "unanimity",
    "q": "Who writes or assigns the majority opinion?",
    "choices": [
     "The chief justice, or the most senior justice in the majority",
     "The most junior justice",
     "The Senate Judiciary Committee",
     "The solicitor general"
    ],
    "answer": 0,
    "explain": "The majority opinion sums up the ruling and rationale (book p. 201)."
   },
   {
    "sourceId": "activeex",
    "q": "Which case shows the Court upholding the Affordable Care Act’s individual mandate?",
    "choices": [
     "NFIB v. Sebelius (2012)",
     "Citizens United v. FEC (2010)",
     "Heller",
     "Lochner v. New York (1905)"
    ],
    "answer": 0,
    "explain": "It was a 5:4 decision (book p. 203)."
   },
   {
    "sourceId": "activeex",
    "q": "In Citizens United v. FEC (2010), what did the Court do?",
    "choices": [
     "Struck down parts of the Bipartisan Campaign Reform Act limiting corporate campaign ads",
     "Upheld all campaign finance limits",
     "Upheld DC’s handgun ban",
     "Created the rule of four"
    ],
    "answer": 0,
    "explain": "An example of striking down a federal law (book p. 203)."
   },
   {
    "sourceId": "aba",
    "q": "What does the American Bar Association do in the confirmation process?",
    "choices": [
     "Rates nominees “highly qualified,” “qualified,” or “not qualified”",
     "Votes to confirm judges",
     "Writes majority opinions",
     "Assigns cases to circuits"
    ],
    "answer": 0,
    "explain": "The ABA has been involved since the 1950s (book p. 206)."
   },
   {
    "sourceId": "aba",
    "q": "Since when have Supreme Court confirmation hearings been public?",
    "choices": [
     "1929",
     "1789",
     "1803",
     "1987"
    ],
    "answer": 0,
    "explain": "Hearings have since become a spectacle (book p. 206)."
   },
   {
    "sourceId": "bork",
    "q": "What judicial philosophy did Robert Bork advocate?",
    "choices": [
     "Original intent, or “originalism”",
     "Judicial activism",
     "Living Constitution",
     "Persuasive precedent"
    ],
    "answer": 0,
    "explain": "Bork wanted to uphold the Constitution as the framers intended (book p. 206)."
   },
   {
    "sourceId": "bork",
    "q": "What is a “litmus test” for a judicial nominee?",
    "choices": [
     "A quick check of the nominee’s ideology, often through one controversial issue",
     "A medical exam required by the Senate",
     "The ABA’s written rating",
     "A vote of the full Senate"
    ],
    "answer": 0,
    "explain": "The book notes the term carries built-in criticism (book p. 205)."
   }
  ],
  "notice": "📘 Heads-up: the PDF Dad sent stops at book p. 206, partway through Topic 2.11 (it cuts off during the Robert Bork story). The rest of 2.11, its key-terms list, and the Chapter 6 review and checkpoint (pp. 207+) aren’t included here yet."
 }
};
