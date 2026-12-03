// The argument at the top of the police cameras page (/privacy/).
// Part one is our position, labeled as such. Court opinions and founding documents are quoted
// directly; commentary is paraphrased and cited. Checked Dec 2, 2026.

export const ESSAY_LEDE =
  "San Angelo's plate cameras photograph every car that passes, not only the cars of suspects, and keep the records to search later. We believe that is surveillance of innocent people without a warrant, and that the Constitution forbids it. This page makes the case from first principles, then shows where the cameras are, what they cost, and how the City could build a system that respects our rights.";

/** The five ideas the page argues, in order. Each links to its section. */
export const PRINCIPLES: Array<{ k: string; v: string; id: string }> = [
  { k: "Privacy is a natural right.", v: "It comes from God, not from government, and government exists to secure it.", id: "natural-right" },
  { k: "Where you go is who you are.", v: "Weeks of plate records reveal your home, your church, your doctor, your friends, and your politics.", id: "pattern" },
  { k: "Recording everyone is a general warrant.", v: "The Fourth Amendment was written to forbid searching everyone in the hope of finding someone.", id: "general-warrant" },
  { k: "A warrant is the key.", v: "Search the records for a named suspect with a judge's approval, or for an active alert. Not otherwise.", id: "constitution" },
  { k: "Keep it local.", v: "If San Angelo uses plate cameras, the City should own them, keep the data here, and answer to residents for every search.", id: "stand" },
];

export const PART_ONE_NOTE =
  "This part is our argument, and we label it as one. Part two is the record. Our argument is about a system, not about the officers who use it. SAPD has listened to these concerns and is changing course, as part two shows.";

export const NATURAL_RIGHT = [
  "The Declaration of Independence puts things in order. All men \"are endowed by their Creator with certain unalienable Rights,\" and \"to secure these rights, Governments are instituted among Men.\" Rights come first. Government comes second, and it exists to protect them. {{c:declaration-1776}}",
  "That is the natural law tradition the Founders inherited. A right that government grants, government can take away. A natural right belongs to a person because he is a person, made by his Creator. Government can respect it or violate it, but it cannot repeal it. The Ninth Amendment says so: listing some rights \"shall not be construed to deny or disparage others retained by the people.\" The Texas Bill of Rights closes by declaring that everything in it \"is excepted out of the general powers of government.\" {{c:us-const-9a,tx-const-1-29}}",
  "Privacy is one of the oldest of those rights. In 1762 the King's messengers broke into the home of a London writer under a general warrant and carried off his papers. The court that heard his case held that \"every invasion of private property, be it ever so minute, is a trespass.\" The American Founders knew that case well. {{c:entick-1765}}",
  "Economists of the Austrian school, in the tradition of Ludwig von Mises, start from the same place: self-ownership. You own yourself, and so you own your labor, your property, your papers, and the course of your own life. Murray Rothbard held that the right to privacy is the right to protect what is yours from invasion. Frédéric Bastiat, whom that school honors, defined law as \"the collective organization of the individual right to lawful defense.\" Government has no rights of its own. It holds only the powers free people could lawfully hand it. {{c:mises-free-market-2000,bastiat-law}}",
  "<strong>Our view.</strong> No private citizen may follow your car every day, photograph it at every intersection, and keep the log on file. If a neighbor did that, you would call it stalking. Because no person holds that right, no person could delegate it to the government. A badge does not create a right that no citizen has.",
  "Judge Andrew Napolitano puts it plainly: privacy \"is not a privilege granted by government,\" and the burden always falls on the government to justify an intrusion, never on the citizen to justify being left alone. Ron Paul called privacy \"the essence of liberty.\" {{c:napolitano-2026-08-18,ronpaul-1999}}",
];

export const PATTERN = [
  "<strong>How a plate camera works.</strong> It photographs every vehicle that passes, reads the plate, and stores the plate, the time, the place, and the photo. It checks each plate against hotlists, such as stolen cars and Amber Alerts, and alerts officers to a match. It does this for every car, not only the cars of suspects. The records are then kept to be searched later: 7 days is Flock's recommendation, and 30 days is Axon's default, with no maximum. {{c:npr-2026-02-17,brennan-alpr,aclu-2026-08-25-axon}}",
  "One photo of your car tells little. Hundreds of them tell nearly everything: where you sleep, where you work, where you worship, which doctor you see, which friends you visit, which meetings you attend, and what time you came home. Intelligence agencies have a name for this. They call it a pattern of life.",
  "In Norfolk, Virginia, the city's Flock cameras photographed a retired Navy veteran's car 475 times in four months, and another resident's car 325 times. Neither was suspected of anything. {{c:courthouse-norfolk-2026}}",
  "The Supreme Court has seen this coming. In 2012 Justice Sonia Sotomayor wrote that tracking a car creates \"a precise, comprehensive record of a person's public movements\" that reveals \"familial, political, professional, religious, and sexual associations.\" She added: \"Awareness that the Government may be watching chills associational and expressive freedoms.\" {{c:scotus-jones}}",
  "<strong>Our view.</strong> Think of it this way. If the police tapped every telephone in San Angelo, recorded every call, and kept the recordings in case a crime came up later, no one would call it good police work. We would call it spying on innocent people. A plate camera network does to our movements what a wiretap does to our words. It records everyone so that a few can be flagged later.",
  "This is not a fear about the future. When a search needs only a few typed words as its reason, the records get used for other ends. The Electronic Frontier Foundation reviewed more than 12 million searches of Flock's national network and found agencies running searches tied to protests, including the No Kings rallies. In Texas, deputies searched the network for a woman who had an abortion, according to 404 Media. Officers in other states have used these systems to track people for personal reasons. {{c:eff-2025-11-protests,404media-2025-05-29,mises-mcmaken-2026-09-01}}",
  "And the records do not stay home. Flock reports more than 120,000 cameras and more than 6,000 agencies on its sharing network. In one Utah county, ten cameras were searched more than five million times since 2022, nearly all of it by agencies outside the state. {{c:investigatetv-2026-11-09,mises-mcmaken-2026-09-01}}",
];

export const FOURTH_TEXT =
  "The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated, and no Warrants shall issue, but upon probable cause, supported by Oath or affirmation, and particularly describing the place to be searched, and the persons or things to be seized.";

export const GENERAL_WARRANT = [
  "The Founders wrote those words against the general warrant and the writ of assistance: papers that let officers search anyone, anywhere, without naming a suspect or a crime. In 1761 the Boston lawyer James Otis called the writ \"the worst instrument of arbitrary power\" ever found in English law. John Adams sat in that courtroom. Years later he wrote, \"Then and there the child Independence was born.\" {{c:otis-1761,americanheritage-otis}}",
  "What made those warrants evil was not that they reached the guilty. It was that they reached everyone, without suspicion, on the chance that something might turn up. The Fourth Amendment answers with the warrant: probable cause, sworn under oath, naming the place and the person. Suspicion first, then the search.",
  "<strong>Our position.</strong> A plate camera network turns that order upside down. It records first and looks for a reason later. It does not start with a suspect. It starts with everyone. That is a general warrant in digital form. We believe that recording and searching the movements of every driver, without a warrant and without suspicion, is warrantless spying on innocent Americans, and that the Fourth Amendment, read as its authors meant it, forbids it.",
  "A real investigation begins with evidence and follows it to a person. Mass surveillance begins with everyone and hopes to find the evidence later. {{c:napolitano-2026-08-18}}",
];

export const COURTS_INTRO = [
  "The courts have moved slowly, but they have moved in one direction. The story starts with the telephone.",
  "In 1928, in Olmstead v. United States, the Supreme Court held that tapping a phone line was not a search, because officers never set foot in the house. Justice Louis Brandeis dissented. The Founders, he wrote, conferred against the government \"the right to be let alone,\" and he warned that ways may some day be developed to reproduce private papers in court without removing them from secret drawers. {{c:scotus-olmstead}}",
  "In 1967, in Katz v. United States, the Court corrected itself. \"The Fourth Amendment protects people, not places,\" it held, and what a person seeks to keep private, \"even in an area accessible to the public, may be constitutionally protected.\" {{c:scotus-katz}}",
  "<strong>Our view.</strong> It took the Court 39 years to see that tapping a phone is a search. We should not wait that long to see that logging every car is one.",
];

export const COURTS_AFTER = [
  "<strong>Where that leaves us.</strong> The Supreme Court has not ruled on plate camera networks. The Fifth Circuit, whose rulings govern federal courts in Texas, held in March 2026 that using plate reader data to find a car was not a search. A federal judge in Oklahoma held the opposite in October. We believe the reasoning of Carpenter reaches these networks, and that the law will get there. San Angelo does not have to wait for a court to do what the Constitution already asks. {{c:ca5-porter-2026,404media-2026-10-02,scotus-carpenter}}",
];

export const VOICES = [
  "This is not a left or right issue. It is a constitutional one, and the people saying so come from every direction.",
  "<strong>In Congress.</strong> Rep. Thomas Massie of Kentucky filed the Flock-Off Act in September 2026 to cut off federal money for plate reader and biometric camera systems, calling the cameras an invasion of privacy. Earlier in 2026 he and Rep. Lauren Boebert filed the Surveillance Accountability Act, aimed at warrantless government surveillance, including plate readers. {{c:burlison-2026-09-03,spectrum-2026-09-03,spectrum-2026-04-24}}",
  "<strong>In the liberty tradition.</strong> Ron Paul spent years in Congress opposing the warrantless interception of Americans' communications, which he called \"anti-American, deeply disturbing, and completely unacceptable.\" Writers at the Mises Institute argue that plate camera networks make tracking cheap and leave the data open to users across the country. {{c:ronpaul-2008-fisa,mises-mcmaken-2026-09-01,mises-okeeffe-2026-08-19}}",
  "<strong>In the courts.</strong> The Institute for Justice, a public interest law firm, is suing Norfolk, Virginia, over its camera network and argues that tracking people's daily movements without a warrant is a search. {{c:ij-2024-10-21,courthouse-norfolk-2026}}",
  "<strong>On the left, too.</strong> The ACLU and the Electronic Frontier Foundation have documented how these systems are used and shared. EFF and other civil liberties groups argue the law should require a warrant to search the records. {{c:aclu-2026-08-25-axon,eff-2025-11-protests}}",
  "<strong>In Austin.</strong> Texas lawmakers from both parties have filed bills for 2027, from a warrant requirement to an outright ban. They are listed under What Texas law says. {{c:tpr-2027-bills}}",
];

export const OBJECTIONS: Array<{ q: string; a: string }> = [
  {
    q: "\"It is all in public.\"",
    a: "So was the phone booth in Katz, and the Court held the call inside it was protected. A glance at a car on a public road is not a search. A permanent, searchable record of every car on every road is something else. The Supreme Court said so about phone location records in 2018: because those records are kept on everyone, \"this newfound tracking capacity runs against everyone.\" {{c:scotus-katz,scotus-carpenter}}",
  },
  {
    q: "\"If you have done nothing wrong, you have nothing to hide.\"",
    a: "The Fourth Amendment was written for the innocent. In a free country the citizen does not have to prove his innocence to keep the government out of his life. The government has to show cause to come in.",
  },
  {
    q: "\"It catches car thieves and finds missing children.\"",
    a: "That is the strongest argument, and it deserves a straight answer. The research is unsettled. The Manhattan Institute points to a study that found an 11% drop in car theft where Flock was adopted; the Institute for Justice says that study cannot show the cameras caused the drop. {{c:mi-2026-09-22,ij-2026-09-17}} More to the point, catching a stolen car does not require storing everyone's movements. A camera can check each plate against a list of stolen cars and Amber Alerts and keep nothing else. That is the system we propose below.",
  },
  {
    q: "\"Officers need modern tools.\"",
    a: "We agree. Body cameras protect residents and officers alike. A Taser gives an officer a choice short of a gun. A drone sent to a 911 call shows officers what they are driving into. The line we draw is not between old tools and new ones. It is between searching a suspect and recording everyone.",
  },
];

export const PART_TWO_NOTE =
  "The facts in San Angelo and Tom Green County, from the City's and County's own records.";

export const MAP_INTRO =
  "SAPD's Flock agreement ends in February 2027. Under the Axon contract the City Council approved on Nov 17, 2026, 20 pole-mounted Axon plate readers replace the Flock cameras, and patrol cars also read plates. The map shows plate readers that volunteers have reported in and around San Angelo. It includes cameras run by other agencies and businesses, not only SAPD. {{c:cc-packet-2026-11-17,sal-2026-11-20-axon,cc-packet-2024-08-19}}";

export const BUILD_INTRO =
  "If San Angelo is going to use plate cameras, we believe the City should build the system here and own it, so that it does what the Constitution allows and nothing more. This is our proposal.";

export const SPEND_INTRO = [
  "Much of this money is well spent. Body cameras, Tasers, and a drone that reaches a call first help officers do a hard job, and the City has trouble hiring enough of them. The question is where and how the money is spent: what the City owns and what it rents, where residents' data is kept, who can search it, and whether each long contract is weighed in the budget next to everything else.",
  "These are subscription contracts. The yearly payment covers the equipment, the software licenses, cloud storage for video and evidence, warranties, and scheduled replacement of some gear. Under the 2026 contract that includes body cameras on officers and in patrol cars, Tasers, Evidence.com storage for court, and starting in 2027, drones, 20 pole-mounted plate readers, and Draft One, software that drafts police reports from body camera audio. {{c:cc-packet-2026-11-17}}",
];

export const PART_THREE_NOTE =
  "Rules that let officers use good tools without costing residents their rights, and what you can do about it.";
