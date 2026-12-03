import { SOURCES } from "./sources.ts";
import type { DocLink, Fact, OpenQuestion, TimelineItem } from "./types.ts";

// Police cameras, drones, and privacy. Checked against the City's agendas, packets, and minutes
// for Oct 7, 2025 and Nov 17, 2026, and against state and national reporting through Dec 2, 2026.

const L = (url: string, label: string) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
const U = (id: string): string => {
  const u = SOURCES[id]?.url;
  if (!u) throw new Error(`Source ${id} has no URL`);
  return u;
};

export const PV_SRC = {
  civicclerk: "https://sanangelotx.portal.civicclerk.com/",
  flockPortal: U("flock-portal-sapd"),
  droneDashboard: U("aerodome-dashboard-sapd"),
  records: "https://sanangelotx.mycusthelp.com/WEBAPP/_rs/supporthome.aspx",
};
const S = PV_SRC;

export const PV_LEDE =
  "On Nov 17, 2026, the City Council approved an eight-year, $8.8 million contract with Axon for police body cameras, Tasers, drones, plate cameras, and report-writing software. SAPD's Flock plate cameras, approved in 2025, end in February 2027. Here is what the City is buying, what it costs, how it works, what the law says, and where we stand.";

/** Short statement shown near the top of the page, linking to the full position. */
export const PV_STANCE_SHORT =
  "My view: privacy is a human right. I support plate cameras that the City owns outright, kept on a local network cut off from the internet, and searched only for an APB or a warrant. I also propose a Technology Bill of Rights for the City and County.";

export const PV_FACTS: Fact[] = [
  {
    k: "Axon contract (2026)",
    v: "An eight-year agreement with Axon Enterprise for $8,798,046.75, running January 2027 through December 2034. Council approved it 6 to 0 on Nov 17, 2026.",
    cite: ["cc-packet-2026-11-17", "sal-2026-11-20-axon"],
  },
  {
    k: "What it covers",
    v: "Body cameras and patrol car cameras, Tasers, Evidence.com storage, a drone first responder program, 20 pole-mounted plate readers, live body camera video for the department's real time crime center, and Draft One, software that drafts police reports from body camera audio.",
    cite: ["cc-packet-2026-11-17"],
  },
  {
    k: "Who pays",
    v: "The City pays $0 in year one, then $1,019,075 a year from December 2027 through December 2033. The drone and plate reader pieces, $208,065 a year, are expected to be paid by grants. That money is not guaranteed.",
    cite: ["cc-packet-2026-11-17"],
  },
  {
    k: "Plate cameras",
    v: "The 20 Axon pole cameras replace SAPD's Flock cameras. Patrol cars also read plates; the 2024 Axon renewal added plate readers to all patrol cars.",
    cite: ["cc-packet-2026-11-17", "cc-packet-2024-08-19"],
    src: "SAPD told me on Nov 30, 2026 that it is going from 33 plate cameras to 20.",
  },
  {
    k: "Flock contract (2025)",
    v: "Flock plate cameras and drones, up to $309,050, approved 7 to 0 on Oct 7, 2025. Two state auto theft grants totaling $464,961 paid most of it, with a local match of $77,495. SAPD's Flock agreement ends in February 2027 and will not be renewed.",
    cite: ["cc-agenda-2025-10-07", "cc-minutes-2025-10-07", "cc-packet-2025-10-07", "sal-2026-11-20-axon"],
  },
  {
    k: "State highways",
    v: "In 2025 a multiple use agreement with TxDOT let Flock cameras go on state right-of-way inside city limits. Since then, Gov. Greg Abbott has told TxDOT to stop approving new plate readers on state right-of-way.",
    cite: ["cc-agenda-2025-10-07", "tpr-2027-bills"],
  },
  {
    k: "Stated purpose",
    v: "In 2025, combating motor vehicle theft, according to the City's packet. Police Chief Travis Griffith said the plate readers would help with Amber Alerts and give officers in the field real-time information, and that a drone could give a bird's eye view of a major crime in about 45 seconds.",
    cite: ["cc-packet-2025-10-07", "cvh-2025-10-07"],
  },
  {
    k: "Public dashboards",
    v: `SAPD links a ${L(S.flockPortal, "license plate reader transparency portal")} and a ${L(S.droneDashboard, "drone flight dashboard")} from its Transparency and Accountability page. Both are Flock pages.`,
    cite: ["sapd-transparency"],
  },
  {
    k: "Drone training",
    v: "The Mar 17, 2026 council agenda included accepting donated funds from Skyline Aviation Inc. for training and certification in the police drone program. No amount was listed.",
    cite: ["cc-agenda-2026-03-17"],
  },
];

export const HOW_IT_WORKS = [
  "<strong>Plate cameras.</strong> Each camera photographs passing vehicles and reads the plate. The software checks each plate against hotlists, such as stolen vehicles and Amber Alerts, and a match alerts officers. Flock's system also records make, model, and color, which police can use as search terms. {{c:npr-2026-02-17,flock-lpr-product}}",
  "<strong>How long records are kept, and who can search them.</strong> Each agency decides. Flock recommends 7 days and offers statewide and national lookup networks; Flock says sharing is off by default and every search is logged with the agency and a stated reason. Axon keeps plate records 30 days by default, but sets no maximum. Axon does not offer a nationwide network; departments can share case by case under agreements with each other. {{c:npr-2026-02-17,flock-blog-how,flock-lpr-product,aclu-2026-08-25-axon}}",
  "<strong>Drones.</strong> A drone first responder program launches a docked drone toward a 911 call, so police can see the scene before officers arrive. The Axon contract includes one. {{c:flock-aerodome-product,cc-packet-2026-11-17}}",
  "<strong>AI police reports.</strong> Draft One, part of the Axon contract, uses AI to write a first draft of a police report from body camera audio. The officer edits the draft and signs off. Draft One does not save the AI's first draft, so a reader cannot later tell which words came from the software; Axon has described this as by design. One Washington prosecutor's office stopped accepting police narratives written with AI. {{c:eff-2025-07-10-draft-one,cc-packet-2026-11-17}}",
];

export const SUPPORTERS = [
  "Police credit plate readers with tracking down stolen cars and helping solve high-profile crimes. {{c:npr-2026-02-17}}",
  "SAPD publishes a plate reader transparency portal and a drone flight dashboard for the public. {{c:sapd-transparency}}",
  "State grants paid most of the 2025 Flock contract. {{c:cc-packet-2025-10-07}}",
  "A drone can reach a scene before officers do, which can tell them what they are driving into. {{c:cvh-2025-10-07,flock-aerodome-product}}",
];

export const CRITICS = [
  "The cameras record every passing car, not only suspects, and the records can be searched without a warrant. That is the claim in a federal lawsuit against Norfolk, Virginia. {{c:ij-2024-10-21}}",
  "Several cities learned their data was shared more widely than they knew, and audits found local searches that appeared to be for immigration enforcement. {{c:npr-2026-02-17}}",
  "In Texas, sheriff's deputies searched the network for the car of a woman who had an abortion, according to a 404 Media report. {{c:404media-2025-05-29,npr-2026-02-17}}",
  "At least 30 local governments turned off Flock cameras or canceled contracts between the start of 2025 and February 2026. {{c:npr-2026-02-17}}",
];

/** Research on whether plate cameras reduce crime, as each side reads it. */
export const EVIDENCE = {
  pro: "The Manhattan Institute says the best available evidence shows plate readers help reduce crime. It cites a University of South Carolina study that found an 11% drop in car theft where Flock was adopted, and it favors regulation over bans. {{c:mi-2026-09-22}}",
  con: "The Institute for Justice says that study cannot show the cameras caused the drop. Theft trends were already moving before the cameras went up, and the 11% figure appears only when results are weighted toward agencies with more thefts. Averaged across agencies, the change was not statistically significant. {{c:ij-2026-09-17}}",
  ours: "<strong>My suggestion.</strong> The best evidence for San Angelo would be San Angelo's own. SAPD could publish plate reader results each quarter: alerts, stolen cars recovered, and warrants served.",
};

export const FLOCK_RESPONSE =
  "Flock says it ended its federal pilot programs, that immigration authorities have no direct access to its platform, and that in June 2025 it added filters that block searches for immigration or reproductive health terms where state law bars them. It later required officers to pick an offense type before searching. {{c:flock-blog-ice,npr-2026-02-17}}";

export const CONSTITUTION_INTRO = [
  "The Fourth Amendment protects \"the right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures,\" and says no warrant shall issue but upon probable cause, particularly describing what is to be searched. The Texas Constitution makes the same promise in Article I, Section 9. {{c:us-const-4a,tx-const-1-9}}",
  "The question for plate cameras is whether photographing every passing car, and keeping those records to search later, is itself a search. If it is, police generally need a warrant to look. Courts have not settled it for camera networks. Since 2012, though, the Supreme Court has extended Fourth Amendment protection to records of where a person goes. {{c:scotus-jones,scotus-carpenter,scotus-chatrie}}",
];

export const COURTS: TimelineItem[] = [
  { d: "1983", e: "<b>United States v. Knotts.</b> Following a car on public roads with a radio beeper was not a search: \"A person travelling in an automobile on public thoroughfares has no reasonable expectation of privacy in his movements from one place to another.\" The Court left open whether \"dragnet type law enforcement practices\" would call for different rules. Courts upholding plate cameras still lean on this case. {{c:scotus-knotts,norfolk-appeal}}" },
  { d: "2012", e: "<b>United States v. Jones.</b> Attaching a GPS tracker to a car and following it for 28 days was a search. Justice Alito, writing for four justices, said \"longer term GPS monitoring in investigations of most offenses impinges on expectations of privacy.\" {{c:scotus-jones}}" },
  { d: "2018", e: "<b>Carpenter v. United States.</b> Getting a person's historical cell phone location records was a search, and police needed a warrant. The Court said people have \"a reasonable expectation of privacy in the whole of their physical movements,\" that seven days of records was enough to count, and that because the records are kept on everyone, \"this newfound tracking capacity runs against everyone.\" {{c:scotus-carpenter}}" },
  { d: "2020", e: "<b>Commonwealth v. McCarthy</b> (Massachusetts high court). Four plate cameras at the ends of two bridges were not a search. But \"with enough cameras in enough locations,\" the court said, the location history from a plate reader system \"would constitute a search.\" {{c:mass-mccarthy}}" },
  { d: "Jan 2026", e: "<b>Schmidt v. City of Norfolk</b> (federal court, Virginia). A judge upheld Norfolk's Flock network, finding it did not invade a reasonable expectation of privacy because the cameras do not capture the whole of a person's movements. The residents appealed; the case was pending at the Fourth Circuit as of June 2026. {{c:norfolk-district,norfolk-appeal,ij-2024-10-21}}" },
  { d: "Mar 2026", e: "<b>United States v. Porter</b> (Fifth Circuit). Police used plate reader data to find the car of a man wanted on a warrant. The court held that using the data to locate the vehicle was not a Fourth Amendment search. The Fifth Circuit's rulings govern federal courts in Texas. Porter has asked the Supreme Court to review the case. {{c:ca5-porter-2026,tpr-2027-bills}}" },
  { d: "Jun 2026", e: "<b>Chatrie v. United States.</b> The Supreme Court ruled 6-3 that getting a person's phone location records from Google was a search, even for a short window: \"It does not matter if the time period scrutinized was only two hours.\" The case is about phone data, not cameras, but it rejects the idea that a small slice of a large location database is not a search. {{c:scotus-chatrie}}" },
  { d: "Oct 2026", e: "<b>United States v. Kyle</b> (federal court, Oklahoma). Judge Sara Hill held that a deputy's warrantless search of a driver's plate reader history violated the Fourth Amendment, calling it \"a type of indiscriminate mass surveillance.\" The ruling does not bind other courts, and Flock says it expects an appeal. {{c:404media-2026-10-02}}" },
];

/** SAPD technology contracts in order. */
export const TECH_TIMELINE: TimelineItem[] = [
  { d: "Oct 2019", e: "Axon agreement on the council agenda: $1.68 million over five years. {{c:cc-agenda-2019-10-01}}" },
  { d: "Aug 2024", e: "Axon renewal: $3.74 million over five years, paid from a short-term tax note. It added plate readers to all patrol cars. {{c:cc-packet-2024-08-19}}" },
  { d: "Oct 2025", e: "Flock plate cameras and drones approved 7 to 0, up to $309,050, mostly paid by state grants. {{c:cc-minutes-2025-10-07,cc-packet-2025-10-07}}" },
  { d: "Nov 2026", e: "Eight-year Axon contract approved 6 to 0: $8.8 million, including drones, 20 pole plate cameras, and Draft One. {{c:cc-packet-2026-11-17,sal-2026-11-20-axon}}" },
  { d: "Feb 2027", e: "SAPD's Flock agreement ends. {{c:sal-2026-11-20-axon}}", next: true },
  { d: "Dec 2027", e: "First City payment under the new Axon contract, $1,019,075. {{c:cc-packet-2026-11-17}}", next: true },
  { d: "Dec 2034", e: "The Axon contract ends. {{c:cc-packet-2026-11-17}}", next: true },
];

export const TEXAS_LAW = [
  "<strong>No state law yet.</strong> Texas has no statute on license plate readers. Each agency sets its own rules by policy. {{c:tpr-2027-bills}}",
  "<strong>State limits so far.</strong> Gov. Greg Abbott directed agencies to stop funding new Flock cameras and told TxDOT to stop approving new readers on state right-of-way. Comptroller Don Huffines barred future state grant money from paying for plate reader equipment. {{c:tpr-2027-bills}}",
  "<strong>Bills for the 2027 session.</strong> Lawmakers from both parties have filed bills. HB 847 by Rep. Brian Harrison (R) would allow use only with a warrant or court order, to investigate violent offenses. HB 763 by Rep. Mary Gonz\u00e1lez (D) would limit uses and delete most data within 48 hours. HB 1167 by Rep. Salman Bhojani (D) would keep data 30 days and bar its sale. HB 331 by Rep. John Bucy III (D) would ban government use. {{c:tpr-2027-bills}}",
];

export const CONSTITUTION_NOTE = "General information about court rulings, not legal advice.";

export const STANCE = [
  "<strong>Privacy is a human right.</strong> The Universal Declaration of Human Rights says \"no one shall be subjected to arbitrary interference with his privacy,\" and the Fourth Amendment and the Texas Constitution protect it here. The best systems catch car thieves and find missing children without keeping a searchable record of where everyone else drives. {{c:udhr-12,us-const-4a,tx-const-1-9}}",
  "<strong>Protecting the Fourth Amendment matters most when the technology is new.</strong> The courts are still deciding where plate cameras fall, and the trend favors privacy. San Angelo can lead on this instead of waiting for a ruling. {{c:scotus-carpenter,scotus-chatrie,mass-mccarthy}}",
  "<strong>I support localizing plate cameras.</strong> Keep the cameras, but bring the system home: owned by the City, run on a closed local network, and opened only when there is cause.",
  "<strong>Keep our police local.</strong> I mean local control of the systems: equipment the City owns and data kept here, not cloud contracts on a vendor's national network. When a department's video, plate reads, and reports sit on a company's network that can be shared with agencies across the country, decisions that belong to San Angelo move to the vendor and to that network. In my view that nationalizes, and in time globalizes, the police force without any legislature voting on it.",
];

export const LOCAL_PLAN: Array<{ k: string; v: string }> = [
  { k: "Air-gapped", v: "Cameras report to a local server on a closed network, cut off from the internet and from outside data-sharing networks." },
  { k: "APB or warrant only", v: "The system checks plates against active APBs and warrants. Only an APB or a warrant opens the live feeds or the stored photos to a search." },
  { k: "Kept 30 days", v: "Photos are deleted after 30 days. Outside an APB or a warrant, the record cannot be pulled." },
  { k: "Owned by the City", v: "SAPD owns the hardware, the software, and the data, with no subscription fees and safeguards against abuse built in." },
];

export const STANCE_AFTER = [
  "<span class=\"unv\">A local agency has already demonstrated a working prototype.</span> Building it locally means the police department owns the system outright, stops paying recurring fees, and keeps control of our data. Today the City rents its plate cameras by subscription: from Flock, and from 2027 from Axon. {{c:cc-packet-2025-10-07,cc-packet-2026-11-17}}",
  "I believe San Angelo would be one of the first cities in the world to run plate cameras this way. That is a story worth telling about our city.",
  "Technology should protect and serve our officers. To do that, the City has to own these assets. West Texas was built by self-sufficient people who kept control of what they depended on, and our public safety tools should be no different.",
  "<strong>Timing.</strong> The Flock agreement ends in February 2027, and the Axon contract runs through December 2034. A local system would take about a year to build and test. I hope the City will plan for one now, so it is ready before the next decision on plate cameras. {{c:cc-packet-2026-11-17}}",
];

/** Our proposal: rights the City Council and Commissioners Court would adopt. Opinion, not law. */
export interface RightsGroup {
  id: string;
  title: string;
  lede: string;
  /** k: name, v: the rule, x: what it means in plain words (may cite sources). */
  rights: Array<{ k: string; v: string; x: string }>;
}

/** Preface shown above the rights. Our opinion, labeled as a proposal. */
export const RIGHTS_PREFACE = [
  "Technology can make San Angelo safer. A drone can reach a scene before an officer does. A camera can find a stolen car or a missing child. A robot can go through a door so a person does not have to. Officers and city workers are hard to hire and expensive to keep, and good tools let a small force cover a growing city. I support that.",
  "But a tool that protects an officer must never cost a citizen a right. The Constitution does not shrink because the equipment got better. Every tool the City or County buys should leave residents as free as they were before it arrived.",
  "So the rule is simple. Government may use technology to do what it could already lawfully do, faster and safer. It may not use technology to do what the Constitution forbids it to do by hand. Where a warrant is required, a warrant is still required, whether the search is made by an officer, a camera, a drone, or a computer. With a warrant from a judge, police can use these tools. Without one, they cannot turn them on residents.",
  "A few lines hold no matter what: no robot uses lethal force, no software predicts who will commit a crime, no machine makes decisions about people, and no one sells residents' data. No warrant changes those.",
  "These rights set the limits before the next tool is bought, not after.",
];

/** Callout shown with the Bill of Rights. The author's account of working with SAPD. */
export const SAPD_CALLOUT = {
  title: "Working with SAPD",
  paras: [
    "San Angelo's Police Chief and the department's technology team have heard these concerns and are working with me to find the best solutions. We talk regularly, and they are trying to do right by residents. SAPD has ended its Flock license plate reader service and moved to Axon, cutting the number of plate cameras from 33 to 20, and is revisiting its contracts and agreements.",
    "San Angelo is lucky to have them, and I am eager to work with them to make San Angelo a leader in privacy and security.",
  ],
  note: "Confirmed with SAPD, Nov 30, 2026.",
};

/** The short version, in order of importance. */
export const RIGHTS_TEN: Array<{ k: string; v: string }> = [
  { k: "No robot uses lethal force.", v: "A sworn officer, watching live, decides every less-lethal shot." },
  { k: "No predictive policing.", v: "No software flags a person as likely to commit a crime." },
  { k: "No robot patrols.", v: "Robots and drones go to a call and come back. They do not roam on their own." },
  { k: "No seeing into your home without a warrant.", v: "That covers thermal cameras, radar, and other sensors. Drone cameras record only at the scene, not on the way." },
  { k: "No tracking your phone without a warrant.", v: "That covers Bluetooth, Wi-Fi, and cell signals, and location data bought from marketing companies." },
  { k: "No watching your social media without a warrant.", v: "Lawful posts are not a reason to be watched." },
  { k: "No face or voice recognition without a warrant.", v: "Not on City or County cameras, microphones, or recordings." },
  { k: "Your data stays in San Angelo.", v: "Never sold, and never fed into outside databases without a public vote." },
  { k: "A public vote before any new surveillance tool.", v: "Every approval expires after two years unless leaders vote again." },
  { k: "A real person, cash, and paper, always.", v: "No one is shut out for not owning a smartphone." },
];

export const RIGHTS_INTRO =
  "I propose that the City Council, the Commissioners Court, and the San Angelo ISD board each adopt these 34 rights. Each one comes with a short note on what it means.";

export const RIGHTS: RightsGroup[] = [
  {
    id: "r-charge",
    title: "People stay in charge",
    lede: "Machines can help. People decide, and no machine takes a life.",
    rights: [
      {
        k: "No robot uses lethal force",
        v: "No robot or drone used by the City or County carries or uses lethal force. A less-lethal tool, such as a taser or pepper ball, may be used only when a sworn officer, watching live, decides to fire it each time. Every use is logged and reported to the City Council or Commissioners Court.",
        x: "Police already use robots to look inside buildings and handle bombs. This right says a machine never kills anyone. In 2016, Dallas police used a robot carrying explosives to end a standoff. San Francisco voted in 2022 to allow robots to use deadly force, then reversed itself after the public pushed back. Texas law already says deadly force from a self-driving drone or robot is never justified. This right goes further: no lethal force from any robot, even one a person is steering. {{c:policemag-sf-2022,governing-police-robots,tx-penal-9-54,tx-ccp-2b-0253}}",
      },
      {
        k: "No predictive policing",
        v: "No software that scores or flags individuals as likely to commit a crime.",
        x: "Predictive software looks at past records, such as arrests, addresses, and who a person knows, and labels some people as likely future criminals. Old records carry old mistakes forward, and a person can end up watched for something they have not done. Police can still map where crimes have happened.",
      },
      {
        k: "No robot patrols",
        v: "A robot or drone may fly or drive itself to a call and back. It never patrols, roams, or stands watch in public places on its own.",
        x: "A drone that flies itself to a 911 call can get there in seconds, and that is allowed. What this stops is a machine that wanders public places on its own and watches everyone who passes, such as a robot dog walking downtown by itself.",
      },
      {
        k: "A person makes the call",
        v: "No AI makes the final decision on a resident's fine, permit, benefit, or arrest. A named person decides, and residents can appeal to a person.",
        x: "Software can sort paperwork and suggest an answer. When the decision touches a resident's money, freedom, or benefits, a person with a name signs off, and you can talk to a person if you disagree.",
      },
      {
        k: "Off switch",
        v: "Every robot, drone, and automated system has an off switch and a manual fallback that a person can use if the software fails or is taken over.",
        x: "Software breaks, and it can be hacked. Every machine the City depends on needs a way for a person to stop it and do the job by hand.",
      },
      {
        k: "Real people only",
        v: "No City or County communication uses synthetic or AI-generated people or voices in video, photos, or audio. Only real people speak for the City or County in an official capacity.",
        x: "AI can now make video and audio of people saying things they never said. When the City speaks to residents, it should be a real official, so people can trust what they see and hear.",
      },
      {
        k: "AI is labeled",
        v: "Any chatbot, phone line, or form run by AI says so up front. Records and police reports drafted with AI are labeled and signed by the person responsible.",
        x: "If you are talking to a chatbot, or reading a report that AI helped write, you should know it. Texas law already requires government agencies to tell people when they are dealing with an AI system. This right adds police reports and other records. {{c:tx-traiga}}",
      },
    ],
  },
  {
    id: "r-home",
    title: "Your home stays private",
    lede: "What happens inside your home and yard is yours.",
    rights: [
      {
        k: "No seeing through walls",
        v: "No thermal camera, radar, or other sensor that can see into a home is aimed at one without a warrant. Fires, search and rescue, and threats to life are the exceptions, and each use is logged.",
        x: "A thermal camera sees heat, so it can show people moving inside a house. The Supreme Court ruled in 2001 that aiming one at a home is a search that needs a warrant. This right puts that rule in City policy and applies it to drones and to newer sensors, such as radar that can pick up movement through walls. {{c:scotus-kyllo}}",
      },
      {
        k: "Cameras off on the way",
        v: "Drones and robots record only at the scene of a call. The live view a pilot needs to fly safely is not stored, and no one flies over yards for routine work.",
        x: "A drone flying to a call passes over hundreds of backyards. The pilot needs a live picture to fly safely, but nothing seen on the way is saved. Recording starts at the scene.",
      },
      {
        k: "No listening devices",
        v: "No microphones that record conversations in public places.",
        x: "Some sensors on poles can pick up sound. Listening for gunshots is one thing. Recording what people say on the sidewalk is another.",
      },
    ],
  },
  {
    id: "r-phone",
    title: "Your phone and movements are yours",
    lede: "Where you go is your business unless a judge says otherwise.",
    rights: [
      {
        k: "No phone tracking",
        v: "No tracking phones by their Bluetooth, Wi-Fi, or cell signals without a warrant, including with devices that imitate a cell tower.",
        x: "Your phone sends out signals all day. Bluetooth and Wi-Fi each broadcast an ID number, and sensors can log it to follow where a phone goes. A device often called a Stingray pretends to be a cell tower: every phone nearby connects to it, not just the suspect's, and gives up its location. This right says police need a warrant before tracking a phone any of these ways. {{c:eff-ssd-location,eff-sls-css}}",
      },
      {
        k: "No cameras watching where we walk",
        v: "No City or County camera routinely records people in parks, neighborhoods, sidewalks, trails, bus stops, or transit centers. A camera may guard a specific building, entrance, or piece of equipment, cover the scene of an emergency, or watch a place named in a warrant. Recordings are kept no more than 30 days unless they are tied to an incident.",
        x: "A camera at a park or a bus stop sees the same people day after day: a mother at the playground, a worker waiting for the bus, a man walking his dog. Stored and searched, those recordings become a record of ordinary lives, the same way plate readers do for drivers. People who walk or ride the bus deserve the same privacy as people who drive. This right lets the City protect its property and respond to emergencies without keeping a standing watch over residents.",
      },
      {
        k: "No buying around a warrant",
        v: "The City and County do not buy or rent data about residents, such as phone location or app data, from data brokers or marketing companies.",
        x: "Apps and websites sell your location to marketing companies, which resell it. Police would need a warrant to get the same data from your phone company, so buying it skips the judge. The FBI director confirmed in March 2026 that the bureau buys this kind of data. The Supreme Court ruled in June 2026 that even a short slice of someone's phone location history is protected. {{c:techcrunch-fbi-2026,scotus-chatrie}}",
      },
      {
        k: "No live feed from private cameras",
        v: "Police do not tap into the cameras of residents or businesses live without the owner's consent each time, or a warrant.",
        x: "Many homes and businesses have doorbell and security cameras, and some systems let police watch them live. Your camera is shared only when you agree each time, or when a judge orders it.",
      },
    ],
  },
  {
    id: "r-words",
    title: "Your words stay free",
    lede: "Speaking your mind online is not a reason to be watched.",
    rights: [
      {
        k: "No social media watching",
        v: "No monitoring of residents' lawful posts, keyword sweeps, profiles, or fake accounts without a warrant, or an investigation of a specific crime approved in writing by a supervisor and logged.",
        x: "Software can scan everything residents post for keywords and build files on people, and officers can use fake accounts to watch groups. Lawful speech should not put anyone on a list. Investigating a specific crime is still allowed, with a supervisor's written approval.",
      },
      {
        k: "No pressure on platforms",
        v: "Officials do not ask social media companies to take down residents' lawful speech.",
        x: "When the government asks a company to remove a post, the company has a hard time saying no. If speech is lawful, officials should answer it, not ask to have it removed.",
      },
      {
        k: "Officials can't block you",
        v: "Officials who use social media accounts for City or County business do not block residents for their views.",
        x: "When an official uses a page to do public business, that page works like a public meeting. Blocking a resident for disagreeing shuts them out of it.",
      },
    ],
  },
  {
    id: "r-data",
    title: "Your data stays home",
    lede: "Data collected on residents belongs to the public and stays under local control.",
    rights: [
      {
        k: "Never sold or shared",
        v: "Resident data is never sold, and never shared with vendors or other agencies without a warrant or court order, except where state or federal law requires it. No vendor may use it to train AI.",
        x: "Records the City keeps on you, from utility accounts to camera photos, are held in trust. They are not a product to sell, and vendors may not use them to build their own AI.",
      },
      {
        k: "No outside databases without a vote",
        v: "A public list of every federal, state, and private database or network the City or County sends data to or pulls data from. Joining a new one takes a public vote, and resident data is never sent in bulk without a warrant.",
        x: "Police connect to state and national databases, such as the one used to check for stolen cars and open warrants, and that continues. This right asks for a public list of every outside database, a vote before joining a new one, and no bulk sharing of resident data. Several cities have learned their plate camera data was shared more widely than they knew. {{c:npr-2026-02-17}}",
      },
      {
        k: "Stored in San Angelo",
        v: "Data the City and County collect on residents is stored within the city limits.",
        x: "Data kept on servers in other states or countries falls under other rules and is harder to protect. Keeping it here keeps it under local control.",
      },
      {
        k: "Government owns its data",
        v: "Every technology contract gives the City or County full ownership of its data, the right to export it, and the right to have the vendor delete it. No lock-in.",
        x: "If a vendor holds the data, the City can get stuck with that vendor. Every contract should let the City take its data and leave.",
      },
      {
        k: "Breach notice",
        v: "Residents are told within days when their data is exposed, and told what was exposed.",
        x: "If your information leaks, you need to know quickly so you can protect yourself, such as by freezing your credit.",
      },
      {
        k: "Collect less",
        v: "Collect only what a service needs, publish how long each kind of record is kept, and delete it on schedule.",
        x: "Data that is never collected can never leak or be misused. Every record gets a set lifespan, and then it is deleted.",
      },
    ],
  },
  {
    id: "r-public",
    title: "Surveillance answers to the public",
    lede: "No new way of watching residents without a public vote and public rules.",
    rights: [
      {
        k: "No face or voice recognition",
        v: "No facial, voice, or gait recognition on City or County cameras, microphones, phone lines, or recordings without a warrant. No voiceprints are taken from residents who call or visit the City or County.",
        x: "Face recognition can put a name to almost anyone a camera sees and follow them from place to place. Voice recognition does the same from the sound of your voice, whether it is picked up by a body camera, a microphone, or a recorded phone call, and gait recognition does it from the way you walk. Texas law already limits government use of AI to identify people by their faces and other body features. This right asks the City and County to show they follow it, and to require a warrant. {{c:tx-traiga}}",
      },
      {
        k: "No AI watching for suspicious behavior",
        v: "No software scans live or recorded video or audio to flag people or behavior as suspicious, such as loitering, running, or standing in a group. Automated alerts are limited to a public list of specific events, such as a stolen car's plate, a crash, or a fire. Each kind of alert is approved by a public vote, and a person reviews every alert.",
        x: "Newer cameras come with AI that watches the picture for you. It can flag a person who stands still too long or walks the wrong way, and it can search hours of video for anyone in a red shirt. That turns every camera into a watchman that never blinks, and its guesses fall on ordinary people. This right limits automated alerts to specific, listed events, and keeps a person responsible for each one.",
      },
      {
        k: "Vote before buying",
        v: "Any new surveillance tool needs a public hearing, a published use policy, and a vote of the City Council or Commissioners Court before it is bought.",
        x: "Surveillance tools are often paid for with grants and approved quickly. A public hearing and a written policy before the purchase let residents speak while it still matters.",
      },
      {
        k: "Approvals expire",
        v: "Every approval of a surveillance tool ends after two years unless the City Council or Commissioners Court votes again.",
        x: "Technology changes fast, and a tool approved today may do much more after a software update. A two-year limit makes leaders look at it again.",
      },
      {
        k: "No emotion reading",
        v: "No software that claims to read a person's emotions, intent, or honesty from their face, voice, or body.",
        x: "Some products claim they can tell from a face or voice whether a person is angry, lying, or dangerous. These guesses are unreliable, and a wrong one can send police to someone who did nothing.",
      },
      {
        k: "Public inventory",
        v: "A public list of every surveillance tool: what it collects, what it costs, and how long its data is kept, with an annual audit report.",
        x: "Residents cannot weigh in on tools they do not know exist. One public list, checked every year, shows what the City has and what it costs.",
      },
    ],
  },
  {
    id: "r-hack",
    title: "Built to resist hacking",
    lede: "A system someone else can take over can be turned against us.",
    rights: [
      {
        k: "Manual control",
        v: "Water, wastewater, 911, and traffic signals keep manual controls that work without software, and their control systems stay off the open internet.",
        x: "In 2024, hackers made a water tank overflow in Muleshoe, Texas. Nearby Hale Center protected its system by unplugging it and running it by hand. Systems we cannot live without need a way to run that does not depend on software or the internet. {{c:ap-muleshoe-2024}}",
      },
      {
        k: "No backdoors",
        v: "No robot, drone, camera, or control system that its maker can reach into remotely without the City's permission, or that sends data overseas.",
        x: "Some robots, drones, and cameras let their maker connect to them from afar or send data back to the maker's servers, sometimes in other countries. Equipment the City depends on should answer only to the City.",
      },
      {
        k: "Tested before trusted",
        v: "Every connected system passes an independent security test before it is bought and every year after, with a public summary.",
        x: "An outside tester tries to break into a system before the City relies on it, then checks again every year as new weaknesses turn up.",
      },
    ],
  },
  {
    id: "r-reach",
    title: "Everyone can reach their government",
    lede: "No one is shut out for not owning the latest device.",
    rights: [
      {
        k: "Right to a person",
        v: "Every City and County service can be reached by a real person, by phone or at a counter.",
        x: "Phone menus and chatbots save money, but some problems need a person. Every resident should be able to reach one.",
      },
      {
        k: "Cash and paper",
        v: "Taxes, bills, and fines can be paid in cash or by mail, and no service requires a smartphone or a digital ID.",
        x: "Not everyone has a smartphone, a bank account, or steady internet. No one should lose a public service because of it.",
      },
    ],
  },
];

export const RIGHTS_AFTER =
  "I ask San Angelo ISD to adopt the same rules for student data, school devices, and school cameras.";

export const RIGHTS_NOTE =
  "A proposal, not law. Each right would need a vote of the City Council, the Commissioners Court, or the school board. State law may limit how some can be written, especially rules about artificial intelligence, so a lawyer should word them before a vote.";

/** Where residents take the Bill of Rights. Links checked Nov 30, 2026. */
export const LEADERS = {
  question: "Will you support a Technology Bill of Rights for San Angelo?",
  council: "https://www.sanangelo.gov/council",
  publicComment: "https://www.sanangelo.gov/PublicComment",
  commissioners: "https://www.tomgreencountytx.gov/page/cc.CommissionersHome",
  schoolBoard: "https://meetings.boardbook.org/Public/Organization/899",
};

/** A prefilled email residents can send to any leader; they add the address. */
export function leaderMailto(pageUrl: string): string {
  const body = [
    "Hello,",
    "",
    "I live in San Angelo. Will you support a Technology Bill of Rights for our city? Technology should help our officers and staff, but it should never reduce the rights of residents to do so.",
    "",
    "The ten that matter most to me:",
    ...RIGHTS_TEN.map((r, i) => `${i + 1}. ${r.k}`),
    "",
    `The full proposal: ${pageUrl}`,
    "",
    "Thank you,",
  ].join("\n");
  return `mailto:?subject=${encodeURIComponent("A Technology Bill of Rights for San Angelo")}&body=${encodeURIComponent(body)}`;
}

/** The author's own account of meetings with SAPD; a disclosure, shown inside the opinion section. */
export const SAPD_MEETINGS = [
  "I am Spencer Matthews, and I write this site. Since 2024 I have met multiple times with the San Angelo Police Department about these cameras: with the Police Chief's office, the assistant police chief, and the department's technology team.",
  "They care about privacy as much as I do. Every one of those conversations has been about the same goal: a system that keeps residents safe and protects their rights.",
  "I think highly of them. They are working to put ideas like these into practice and to lead San Angelo toward a human-centered future, while keeping officers safe and the city ready for any emergency it may face.",
];

export const PV_QUESTIONS: OpenQuestion[] = [
  { q: "How many days will plate records be kept under Axon?", why: "Axon's default is 30 days, with no maximum. The department chooses." },
  { q: "Which agencies will be able to search San Angelo's plate records, and under what agreements?" },
  { q: "What happens to the Flock records and cameras when that contract ends in February 2027?" },
  { q: "Will reports drafted with Draft One be labeled, and will the AI's first draft be kept?", why: "Draft One does not save its first draft. The Bill of Rights on this page asks that reports drafted with AI be labeled." },
  { q: "If the expected grants for drones and plate readers do not come through, what will the City pay?", why: "The contract counts on $208,065 a year in grants, and the state has limited grant money for plate readers." },
  { q: "What written policy governs who may search, and for what reasons?" },
  { q: "How are search logs reviewed, and will SAPD publish plate reader results?" },
  { q: "Where are the cameras, and who chose the locations?" },
  { q: "How long is drone video kept, and does the drone record on its way to a call?" },
  { q: "May we see SAPD's drone use-of-force policy?", why: "State law requires every police agency that uses drones, which includes ground robots, to write one and file it with the Texas Commission on Law Enforcement." },
];

export const PV_QUESTIONS_NOTE =
  "Questions residents ask about any plate camera system. SAPD's transparency portal answers some of them. As answers are published, I will post each one here with its source.";

export const PV_TODO = [
  `<strong>Read SAPD's transparency portal</strong> for camera counts, retention, and sharing: ${L(S.flockPortal, "plate reader transparency portal")}.`,
  "<strong>Back a local system.</strong> Tell your council member and county commissioner you support a City-owned plate camera system and the Technology Bill of Rights.",
  `<strong>Speak at City Council</strong> during public comment. Agendas are posted on the City's ${L(S.civicclerk, "CivicClerk portal")}.`,
  `<strong>Ask for records.</strong> Anyone can request City records under the Texas Public Information Act through the ${L(S.records, "City's records portal")}, such as retention settings, sharing agreements, and search logs.`,
  "<strong>Follow the 2027 legislative session.</strong> Bills on plate readers from both parties will be heard starting in January. Tell your state representative and senator what you think.",
  "<strong>Get an alert</strong> when plate cameras or drones come back to council: [[alerts|sign up]].",
];

export const PV_DOCS: DocLink[] = [
  { tag: "Nov 2026", title: "City Council agenda packet, Nov 17, 2026", url: U("cc-packet-2026-11-17"), note: "The Axon agreement, quote, and SAPD's presentation.", kind: "PDF" },
  { tag: "Nov 2026", title: "Council Approves $8.8M Axon Public Safety Technology Contract", url: U("sal-2026-11-20-axon"), note: "San Angelo LIVE", kind: "News" },
  { tag: "Aug 2024", title: "City Council agenda packet, Aug 19, 2024", url: U("cc-packet-2024-08-19"), note: "The 2024 Axon renewal and the tax note that paid for it.", kind: "PDF" },
  { tag: "Oct 2025", title: "City Council minutes, Oct 7, 2025", url: U("cc-minutes-2025-10-07"), note: "Item 5f, the vote.", kind: "PDF" },
  { tag: "Oct 2025", title: "City Council agenda packet, Oct 7, 2025", url: U("cc-packet-2025-10-07"), note: "Item 5f, the police report to council and the grants summary.", kind: "PDF" },
  { tag: "Oct 2025", title: "Council OKs police tech, weather-mod funding", url: U("live-2025-10-07"), note: "San Angelo LIVE!", kind: "News" },
  { tag: "Oct 2025", title: "To crime in 45 seconds: SAPD approved for drones, cameras and license plate readers", url: U("cvh-2025-10-07"), note: "Concho Valley Homepage", kind: "News" },
  { tag: "City", title: "SAPD Transparency and Accountability page", url: U("sapd-transparency"), note: "Links to the plate reader portal and the drone dashboard.", kind: "Web" },
  { tag: "Feb 2026", title: "Why some cities are ditching their Flock license plate readers", url: U("npr-2026-02-17"), note: "NPR", kind: "News" },
  { tag: "2026", title: "Texas Bills Target Flock Cameras Ahead of 2027 Session", url: U("tpr-2027-bills"), note: "Texas Policy Research", kind: "Web" },
];
