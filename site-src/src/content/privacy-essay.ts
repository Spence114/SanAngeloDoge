// The argument at the top of the police cameras page (/privacy/).
// Part one is our opinion, labeled as such at the top of the part. Written plain:
// short sentences, everyday words. Founding documents and court opinions are quoted
// directly; commentary is paraphrased and cited. Checked Dec 2, 2026.

export const ESSAY_LEDE =
  "Every car that drives past a plate camera gets photographed, logged, and saved to be searched later. Not just suspects. Everyone. I think that crosses a line the Constitution drew a long time ago. Here is why, followed by where the cameras are in San Angelo, what they cost, and a better way to do it.";

export const PRINCIPLES_TITLE = "Where I stand, in five points";

/** The five ideas the page argues, in order. Each links to its section. */
export const PRINCIPLES: Array<{ k: string; v: string; id: string }> = [
  { k: "Your privacy is yours.", v: "It comes from God, not the government. Government's job is to protect it.", id: "natural-right" },
  { k: "Where you go says who you are.", v: "A few weeks of plate photos can show your home, your church, your doctor, and your friends.", id: "pattern" },
  { k: "Watching everyone is not policing.", v: "The Fourth Amendment was written to stop searching everyone in the hope of catching someone.", id: "general-warrant" },
  { k: "Get a warrant.", v: "Search the records for a real suspect with a judge's approval, or for an active alert. That is all.", id: "constitution" },
  { k: "Keep it local.", v: "If San Angelo uses plate cameras, the City should own them and keep the data here. A search takes a warrant or an APB, and every search is logged.", id: "stand" },
];

export const PART_ONE_TITLE = "Why it matters";
export const PART_ONE_NOTE =
  "This part is my opinion, and I say so up front. It is about how the system works, not about the officers who use it.";

export const NATURAL_RIGHT = [
  "The Declaration of Independence says we are \"endowed by their Creator with certain unalienable Rights,\" and that governments exist \"to secure these rights.\" Your rights come first. Government comes second, and its job is to protect them. {{c:declaration-1776}}",
  "A right the government gives you, the government can take back. A right that comes from God can only be respected or violated. The Ninth Amendment and the Texas Bill of Rights both say the people keep rights beyond the ones written down. {{c:us-const-9a,tx-const-1-29}}",
  "Privacy is one of the oldest. In 1762 the King's men broke into a London writer's home and hauled off his papers. The court ruled that \"every invasion of private property, be it ever so minute, is a trespass.\" The Founders knew that case well. {{c:entick-1765}}",
  "Free-market thinkers in the tradition of Ludwig von Mises start in the same place: you own yourself, so your papers and your comings and goings are yours. Government has no powers of its own. It only has what free people could hand it. {{c:mises-free-market-2000,bastiat-law}}",
  "Here is a simple test. Could your neighbor follow your car everywhere, snap a picture at every corner, and keep a file on you? We would call that stalking. If no citizen has that right, no citizen can hand it to the government. A badge does not create a right nobody has.",
];

export const PATTERN = [
  "A plate camera photographs every car that drives by. It reads the plate, notes the time and place, and saves it. If the plate is on a list, like a stolen car or an Amber Alert, officers get an alert. Every other car is saved too, to be searched later. Flock recommends keeping records 7 days. Axon keeps them 30 days by default, with no limit. {{c:npr-2026-02-17,brennan-alpr,aclu-2026-08-25-axon}}",
  "One photo of your car says little. Hundreds of them show where you sleep, work, and worship, which doctor you see, who you visit, and when you get home. Intelligence agencies call this a pattern of life. In Norfolk, Virginia, the city's cameras photographed one retired Navy veteran's car 475 times in four months. He was not suspected of anything. {{c:courthouse-norfolk-2026}}",
  "Justice Sonia Sotomayor warned that tracking a car can reveal a person's \"familial, political, professional, religious, and sexual associations,\" and that knowing the government may be watching makes people careful about what they say and who they meet. {{c:scotus-jones}}",
  "Imagine the police recorded every phone call in San Angelo and kept the tapes in case a crime came up later. Nobody would call that good police work. Plate cameras do to where we go what a wiretap does to what we say. They record everybody so a few can be flagged later.",
  "And the records get misused, and they travel. A review of more than 12 million Flock searches found police running searches tied to protests. In Texas, deputies searched for a woman who had an abortion, according to 404 Media. Flock says more than 6,000 agencies share data on its network. {{c:eff-2025-11-protests,404media-2025-05-29,investigatetv-2026-11-09}}",
];

export const FOURTH_LEAD = "The Fourth Amendment, word for word:";
export const FOURTH_TEXT =
  "The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated, and no Warrants shall issue, but upon probable cause, supported by Oath or affirmation, and particularly describing the place to be searched, and the persons or things to be seized.";

export const GENERAL_WARRANT = [
  "The Founders wrote it because of the general warrant, which let British officers search anyone, anywhere, without naming a suspect or a crime. In 1761 a Boston lawyer, James Otis, called it \"the worst instrument of arbitrary power.\" A young John Adams was in the room. He later said that was the moment American independence was born. {{c:otis-1761,americanheritage-otis}}",
  "The problem was never that it caught the guilty. It searched everyone, hoping something would turn up. The Fourth Amendment fixed that: suspicion first, sworn before a judge, naming who and what. Then the search.",
  "A plate camera network flips that around. It records everyone first and looks for a reason later. That is a general warrant, just digital. I believe recording and searching everyone's movements without a warrant is spying on innocent Americans, and that the Fourth Amendment, as the Founders meant it, does not allow it. {{c:napolitano-2026-08-18}}",
];

export const COURTS_INTRO = [
  "In 1928 the Supreme Court said tapping a phone line was not a search, because officers never went inside the house. Justice Louis Brandeis disagreed. The Founders, he wrote, gave us \"the right to be let alone.\" {{c:scotus-olmstead}}",
  "In 1967 the Court changed its mind. The Fourth Amendment \"protects people, not places,\" it said, and what you keep private can be protected even in public. It took 39 years to admit that tapping a phone is a search. We should not have to wait that long on plate cameras. {{c:scotus-katz}}",
];

export const COURTS_AFTER = [
  "<strong>Where things stand.</strong> The Supreme Court has not ruled on plate camera networks yet. The federal appeals court over Texas said in March 2026 that using plate reader data to find a car is not a search. A federal judge in Oklahoma ruled the other way in October. I think the Supreme Court's 2018 ruling on cell phone location points the right way. San Angelo does not have to wait for a court to do the right thing. {{c:ca5-porter-2026,404media-2026-10-02,scotus-carpenter}}",
];

export const VOICES = [
  "This is not a left or right issue. Rep. Thomas Massie, a Kentucky Republican, filed a bill in September 2026 to stop federal money from paying for plate camera systems, calling them an invasion of privacy. {{c:burlison-2026-09-03,spectrum-2026-09-03}}",
  "Ron Paul spent years in Congress fighting government spying without warrants, and writers at the Mises Institute warn that these networks make tracking cheap. On the left, the ACLU and the Electronic Frontier Foundation have tracked how the systems are used and want a warrant required too. {{c:ronpaul-2008-fisa,mises-mcmaken-2026-09-01,eff-2025-11-protests}}",
  "The Institute for Justice is suing Norfolk, Virginia, over its cameras. And in Austin, lawmakers from both parties have filed bills for 2027, from requiring a warrant to banning the cameras outright. {{c:ij-2024-10-21,tpr-2027-bills}}",
];

export const OBJECTIONS_TITLE = "Fair questions";
export const OBJECTIONS: Array<{ q: string; a: string }> = [
  { q: "\"It is all out in public.\"", a: "So was the phone booth in 1967, and the Court still protected the call. An officer seeing your car is not a search. A saved, searchable record of every trip you take is. The Supreme Court said as much in 2018 about cell phone location records, because they are kept on everyone. {{c:scotus-katz,scotus-carpenter}}" },
  { q: "\"If you have done nothing wrong, you have nothing to hide.\"", a: "The Fourth Amendment was written to protect innocent people. In a free country you do not have to prove your innocence to be left alone. The government needs a reason to look." },
  { q: "\"It catches car thieves and finds missing kids.\"", a: "The research is mixed: one study found 11% less car theft where Flock was used, and critics say it cannot prove the cameras caused it. {{c:mi-2026-09-22,ij-2026-09-17}} Either way, catching a stolen car does not require saving everyone's trips. A camera can check plates against stolen cars and Amber Alerts and throw away the rest. That is what I propose." },
  { q: "\"Officers need good tools.\"", a: "I agree. Body cameras, Tasers, and a drone sent to a 911 call all help. The line is not old tools versus new ones. It is looking into a suspect versus watching everybody." },
];

export const PART_TWO_TITLE = "The cameras in San Angelo";
export const PART_TWO_NOTE = "The facts here in San Angelo and Tom Green County, from the City's and County's own records.";

export const MAP_INTRO =
  "SAPD's Flock contract ends in February 2027. In its place, the Axon contract the City Council approved on Nov 17, 2026 puts up 20 Axon plate cameras on poles, and patrol cars read plates too. The map shows plate cameras that volunteers have reported around town. Some belong to other agencies or businesses, not SAPD. {{c:cc-packet-2026-11-17,sal-2026-11-20-axon,cc-packet-2024-08-19}}";

export const BUILD_INTRO =
  "If San Angelo is going to use plate cameras, I think the City should build the system here and own it. That way it does what the Constitution allows and nothing more. Here is my proposal.";

export const SPEND_INTRO = [
  "A lot of this money is well spent. Body cameras, Tasers, and drones that get to a call first help officers do a hard job, and the City struggles to hire enough of them. The real question is how the money is spent: what the City owns versus rents, where your data is kept, who can search it, and whether these long contracts get weighed in the budget like everything else.",
  "These are subscriptions. Each year's payment covers the equipment, the software, cloud storage for video and evidence, warranties, and replacing some gear on a schedule. Starting in 2027 the new contract adds drones, 20 plate cameras on poles, and Draft One, software that writes a first draft of police reports from body camera audio. {{c:cc-packet-2026-11-17}}",
];

export const PART_THREE_TITLE = "What I propose";
export const PART_THREE_NOTE = "Rules that let officers use good tools without costing you your rights, and what you can do.";

/** Callout near the top of the page: the people versus the rules. The author's own account. */
export const SAPD_NOTE = {
  title: "A word about SAPD",
  paras: [
    "I have met with the Police Chief, the assistant chief, and the department's technology lead. I believe in them. They have heard these concerns, and they are doing their best to find workable solutions, including a system developed here at home. San Angelo is fortunate to have them.",
    "But good people do not serve forever. We do not know who will hold these jobs next, or what they will do with the tools left behind. That is why limited government matters, and why the line has to be held now, while we trust the people in charge. The rules should protect us no matter who is running the system.",
  ],
};
