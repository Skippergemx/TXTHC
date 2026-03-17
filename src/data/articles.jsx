import React from 'react';
import { Scale, BookOpen, AlertCircle, ShieldAlert, Gavel, Briefcase, Car, FileText, FlaskConical, Beaker, Zap, Users, Globe, HelpCircle, GraduationCap } from 'lucide-react';

export const articles = [
  {
    id: 'delta-8-legality-texas',
    title: "The Delta-8 Loophole: Why It's Still Legal in Texas",
    category: "Legal Framework",
    time: "6 min read",
    icon: <Scale className="text-emerald-500" />,
    summary: "Exploring the ongoing legal battle between hemp businesses and the DSHS over Delta-8 THC.",
    content: `As of late 2024, Delta-8 THC remains legal to purchase and possess in Texas, but the situation is far from settled. This legality exists due to a critical intersection of federal law (the 2018 Farm Bill) and Texas state law (HB 1325).

The core of the issue is that both laws define "hemp" as any part of the cannabis plant with a Delta-9 THC concentration of less than 0.3%. Crucially, neither law explicitly mentioned Delta-8 THC, which is an isomer that can be synthesized from hemp-derived CBD.

In 2021, the Texas Department of State Health Services (DSHS) attempted to clarify that Delta-8 was a controlled substance. However, a group of hemp retailers filed a lawsuit, arguing that the DSHS did not follow proper administrative procedures. A judge granted an injunction, effectively pausing the ban. This injunction was upheld by the Court of Appeals in September 2023, and as of now, the case is pending before the Texas Supreme Court.

For consumers, this means Delta-8 products are currently legal, but the "loophole" could be closed by either a Supreme Court ruling or new legislation in the 2025 session.`
  },
  {
    id: 'hb-1325-explained',
    title: "Understanding HB 1325: The Texas Hemp Act",
    category: "Legislative History",
    time: "5 min read",
    icon: <Gavel className="text-blue-500" />,
    summary: "How the 2019 Texas Hemp Act changed everything for the local industry.",
    content: `Texas House Bill 1325, signed into law in June 2019, was the landmark legislation that officially brought hemp production and consumption to the Lone Star State. Following the federal lead of the 2018 Farm Bill, HB 1325 removed hemp from the state's list of controlled substances.

Key provisions of HB 1325 include:
1. Definition of Hemp: Defined as Cannabis sativa L. and any part of that plant with a Delta-9 THC concentration of not more than 0.3 percent.
2. Licensing: Established a license system for growers through the Texas Department of Agriculture (TDA).
3. Consumable Hemp Products: Created a regulatory framework for products intended for human consumption (like gummies and oils) through the DSHS.
4. Testing Requirements: Mandated that all products be tested by independent labs to ensure they meet the 0.3% THC limit and are free of contaminants.

This bill created the foundation for the multi-billion dollar hemp industry we see today in Texas, though it notably prohibited the "manufacturing" of hemp products for smoking within the state—a ban that was later challenged but remains a point of contention.`
  },
  {
    id: 'coa-lab-safety',
    title: "A Patient's Guide to Reading COAs",
    category: "Safety & Lab",
    time: "7 min read",
    icon: <FlaskConical className="text-purple-500" />,
    summary: "Don't buy until you check the paper: How to verify a Certificate of Analysis (COA).",
    content: `In an unregulated market, the Certificate of Analysis (COA) is your only guarantee of safety. A COA is a lab report that details the chemical makeup of a hemp product.

What to look for on a COA:
1. QR Code & Batch Number: Every legitimate product should have a QR code linking to the specific lab report for that batch.
2. Cannabinoid Profile: Verify that the Delta-9 THC levels are below 0.3%. Check the levels of CBD, CBG, or other cannabinoids to ensure you're getting what you paid for.
3. Safety Screen (The "Big Four"):
   - Heavy Metals: Look for "Pass" or "ND" (Non-Detectable) for lead, arsenic, cadmium, and mercury.
   - Pesticides: Ensure the product is free of harmful agricultural chemicals.
   - Residual Solvents: Check for leftover extraction chemicals like butane or ethanol.
   - Microbials: Verify the absence of mold, yeast, and E. coli.

At TXTHC, we believe that education is the best form of consumer protection. Always ask for a COA before you purchase.`
  },
  {
    id: 'texas-compassionate-use-2024',
    title: "TCUP 2024: Texas's Very Limited Medical Program",
    category: "Medical Access",
    time: "8 min read",
    icon: <GraduationCap className="text-emerald-400" />,
    summary: "Who qualifies for medical cannabis in Texas and how the program works.",
    content: `The Texas Compassionate Use Program (TCUP) is the state's official medical marijuana program. Unlike "Recreational" states, Texas has a very narrow list of qualifying conditions and strict limits on product potency.

Qualifying Conditions (as of 2024):
- Epilepsy and seizure disorders
- Multiple Sclerosis (MS)
- Spasticity
- Amyotrophic Lateral Sclerosis (ALS)
- Autism
- Terminal Cancer
- Incurable neurodegenerative diseases (like Alzheimer's or Parkinson's)
- Post-Traumatic Stress Disorder (PTSD)

The Potency Cap:
Texas medical cannabis is capped at 1% Delta-9 THC by weight. While this is higher than the 0.3% limit for hemp, it is significantly lower than the 15-30% found in other states' programs.

How to get a prescription:
1. Consult a doctor registered with the Compassionate Use Registry of Texas (CURT).
2. If the doctor determines the benefits outweigh the risks, they enter the prescription directly into the state's digital registry.
3. Patients do not receive a "card"; they simply go to a licensed dispensary and provide their ID and date of birth to pick up their medicine.`
  },
  {
    id: 'possession-laws-texas',
    title: "THC Possession: Know Your Rights in Texas",
    category: "Legal Framework",
    time: "6 min read",
    icon: <ShieldAlert className="text-red-500" />,
    summary: "The difference between hemp possession and marijuana possession in the eyes of the law.",
    content: `Confusion between legal hemp and illegal marijuana is a daily occurrence in Texas. Because they look and smell identical, it is crucial to understand how to protect yourself.

The Legal Distinction:
- Hemp (<0.3% D9 THC): Legal at the state and federal level.
- Marijuana (>0.3% D9 THC): Illegal. Possession of less than 2 ounces is a Class B Misdemeanor, punishable by up to 180 days in jail and a $2,000 fine.

Pro-Tips for Texas Residents:
1. Keep the Packaging: Always keep your hemp products in their original packaging with the QR code to the COA visible.
2. Carry the Receipt: A receipt serves as proof of purchase from a retail establishment.
3. Be Mindful of Concentrates: In Texas, possession of "THC Concentrates" (vape pens, wax, edibles) that are determined to be marijuana is often prosecuted as a Felony, regardless of the weight. This is a much harsher penalty than simple flower.
4. Know the "Smell" Law: In many jurisdictions, the smell of burnt cannabis is no longer considered "probable cause" for a search because it is indistinguishable from legal hemp, but this varies by county.`
  },
  {
    id: '2025-legislative-preview',
    title: "The 2025 Legislative Cliff: Upcoming THC Bans",
    category: "Legislative History",
    time: "5 min read",
    icon: <Zap className="text-yellow-500" />,
    summary: "A look at the bills aimed at banning vapes and restricting hemp in 2025.",
    content: `The 2025 legislative session in Austin is expected to be one of the most consequential for the Texas hemp industry. Several high-profile officials, including Lt. Gov. Dan Patrick, have signaled their intent to severely restrict or ban "intoxicating" hemp products.

Expected Challenges:
- SB 2024 (The Vape Ban): This bill aims to ban the retail sale of any e-cigarette or vape product containing cannabinoids. If passed, hemp-derived vapes would disappear from Texas shelves by late 2025.
- Age Restrictions: Gov. Abbott has already moved toward a strict 21+ requirement for all hemp-derived THC products, which is expected to be formalized into law.
- Potency Caps: There is significant discussion about capping the total milligrams of THC allowed per package or per serving in gummies.

The community's response will be vital. Advocacy groups are organizing to push for regulation (better testing, clear labeling) rather than outright prohibition.`
  },
  {
    id: 'dwi-and-thc-texas',
    title: "DWI and THC: The Legal Gray Area",
    category: "Legal Framework",
    time: "6 min read",
    icon: <Car className="text-orange-500" />,
    summary: "Can you get a DWI for legal Delta-8? Yes, and here is what you need to know.",
    content: `It is a common mistake to believe that because a substance is "legal" (like Delta-8 or a prescription), it cannot lead to a DWI. In Texas, a person is considered "intoxicated" if they do not have the normal use of mental or physical faculties by reason of the introduction of alcohol, a controlled substance, a drug, or a combination.

Key considerations for THC and driving:
1. No "Legal Limit": Unlike alcohol (0.08 BAC), there is no scientific agreement on a "legal limit" for THC blood concentration. Officers rely on "Standardized Field Sobriety Tests" and their own observations.
2. Blood Tests: If you are arrested, you will likely be asked to provide a blood sample. THC can stay in your system for days or weeks, meaning a positive test doesn't necessarily prove you were impaired at the time of driving.
3. Refusal: In Texas, refusing a breath or blood test results in an automatic driver's license suspension (Administrative License Revocation).
4. Delta-8 is Intoxicating: The law does not care if the THC was from a legal hemp gummy or an illegal joint; if you are impaired, you can be charged.`
  },
  {
    id: 'workplace-rights-hemp',
    title: "Can I Be Fired for Legal Hemp Use?",
    category: "Legal Framework",
    time: "5 min read",
    icon: <Briefcase className="text-slate-500" />,
    summary: "Your rights (or lack thereof) regarding drug testing and legal cannabinoids in Texas.",
    content: `One of the most frequent questions we receive is: "If Delta-8 is legal, can my boss still fire me for failing a drug test?" The unfortunate answer in Texas is: Yes.

Texas is an "At-Will" employment state, meaning an employer can terminate an employee for almost any reason, as long as it isn't discriminatory (based on race, gender, etc.).

Why this happens:
1. Drug Test Confusion: Most standard workplace drug tests cannot distinguish between legal Delta-8/CBD and illegal Marijuana. They simply look for THC metabolites.
2. Federal Contractors: Companies that receive federal funding or are regulated by the Department of Transportation (DOT) must follow federal drug-free workplace guidelines, which still consider all forms of THC as prohibited.
3. No Medical Protection: Even patients in the Texas Compassionate Use Program are not legally protected from being fired for medical cannabis use in Texas.

Advice: If you are job searching or work for a company with strict drug-testing policies, be extremely cautious with any product containing even trace amounts of THC.`
  },
  {
    id: 'entourage-effect-science',
    title: "The Entourage Effect: The Science of Synergy",
    category: "Science & Lab",
    time: "7 min read",
    icon: <Beaker className="text-pink-500" />,
    summary: "Why whole-plant medicine is often more effective than isolated cannabinoids.",
    content: `In the early days of cannabis research, scientists focused largely on isolating single compounds like THC or CBD. However, modern research suggests that the plant's various components work much better together than they do alone. This is known as the "Entourage Effect."

The components of the entourage:
- Cannabinoids: Over 100 compounds like THC, CBD, CBG, CBN, and THCV.
- Terpenes: Aromatic compounds that give cannabis its smell but also provide therapeutic effects (e.g., Linalool for sleep, Limonene for mood).
- Flavonoids: Compounds found in many plants that have anti-inflammatory and antioxidant properties.

For example, studies have shown that CBD can help mitigate some of the less desirable side effects of THC, such as anxiety or racing heart, while enhancing its pain-relieving properties. This is why "Full-Spectrum" products (which keep the plant's natural profile) are often preferred over "Isolates" for medicinal use.`
  },
  {
    id: 'terpenes-101',
    title: "Terpenes 101: More Than Just the Smell",
    category: "Science & Lab",
    time: "5 min read",
    icon: <Globe className="text-teal-500" />,
    summary: "A deep dive into the aromatic compounds that dictate your experience.",
    content: `Have you ever wondered why one hemp strain makes you feel focused while another makes you feel sleepy, even if they have the same amount of CBD? The answer lies in the Terpenes.

Terpenes are organic compounds found in almost all plants (lavender has Linalool, lemons have Limonene). In cannabis, they are produced in the same glands as cannabinoids.

Common Terpenes and Their Effects:
- Myrcene: Found in mangoes and hops. Known for its earthy aroma and sedative, "couch-lock" effects.
- Limonene: Found in citrus rinds. Known for its uplifting, anti-anxiety, and anti-depressant properties.
- Pinene: Found in pine needles. May help with alertness and memory retention.
- Caryophyllene: Found in black pepper. The only terpene that acts like a cannabinoid, binding to CB2 receptors; excellent for inflammation.

When reading your COA, look for the terpene profile to better predict how a product will make you feel.`
  },
  {
    id: 'microdosing-guide',
    title: "A Beginner's Guide to Microdosing",
    category: "Education",
    time: "6 min read",
    icon: <BookOpen className="text-indigo-500" />,
    summary: "How to find your 'Minimum Effective Dose' for wellness without impairment.",
    content: `Microdosing is the practice of consuming very small amounts of a substance to achieve therapeutic benefits without the "high" or impairment typically associated with it. For many Texans, microdosing Delta-9 or Delta-8 allows them to manage anxiety and pain while remaining productive at work.

The Goal: Finding your "Threshold Dose."

How to Start:
1. Start Low (1-2mg): If you are using gummies, cut them into quarters or even eighths.
2. Go Slow: Wait at least 2 hours before deciding if you need more. Edibles take time to process.
3. Track Your Results: Keep a simple journal of how much you took, what time, and how you felt on a scale of 1-10.
4. Consistency is Key: Microdosing often works best when done regularly to maintain a steady level of cannabinoids in your endocannabinoid system.

Microdosing is particularly popular for those using the "1:1" (THC to CBD) ratio, as the CBD helps keep the mind clear while the THC provides deep relief.`
  },
  {
    id: 'cbd-for-athletes',
    title: "CBD for Athletes: Recovery and Performance",
    category: "Education",
    time: "5 min read",
    icon: <Users className="text-sky-500" />,
    summary: "Why professional athletes are turning to hemp for inflammation and sleep.",
    content: `From marathon runners to MMA fighters, the athletic community has become one of the biggest proponents of hemp-derived CBD. In 2018, the World Anti-Doping Agency (WADA) removed CBD from its list of prohibited substances, paving the way for wider adoption.

Benefits for Athletes:
- Inflammation Management: CBD is a powerful anti-inflammatory that can help reduce the muscle soreness associated with intense training.
- Sleep Quality: Proper recovery happens during sleep. CBD can help athletes fall asleep faster and stay in the deep, restorative stages of sleep longer.
- Pain Relief: Many athletes use CBD topicals (creams/balms) to target specific joint pain or old injuries without the side effects of OTC NSAIDs like Ibuprofen.
- Performance Anxiety: CBD can help calm the "pre-game jitters" without slowing down reaction times or affecting coordination.

If you are a competitive athlete, always use "Broad-Spectrum" or "Isolate" products to ensure there is zero THC in your system for drug testing.`
  },
  {
    id: 'gas-station-vs-lab-tested',
    title: "Gas Station THC vs. Lab-Tested Quality",
    category: "Safety & Lab",
    time: "6 min read",
    icon: <AlertCircle className="text-red-400" />,
    summary: "The hidden dangers of unvetted products and how to spot the red flags.",
    content: `In Texas, you can find Delta-8 and "THC-A" products everywhere, from high-end boutiques to dusty corner gas stations. While the price at the gas station might be tempting, the risk to your health is significantly higher.

Red Flags of Low-Quality Products:
1. No QR Code: If the packaging doesn't link directly to a COA, put it back.
2. "Knock-off" Packaging: Products that mimic famous candy brands (Skittles, Oreos) are a major red flag. These are almost always illicit, untested, and often contain synthetic cannabinoids or heavy metals.
3. Lack of Brand Transparency: Can you find the company's website? Do they list their physical address? If they are hiding, there is usually a reason.
4. Unrealistic Claims: Any product claiming to "cure" cancer or other diseases is violating FDA regulations and should be viewed with extreme skepticism.

Invest in your health. Paying a few extra dollars for a brand that invests in full-panel testing ensures you aren't inhaling pesticides or heavy metals.`
  },
  {
    id: 'community-advocacy-texas',
    title: "Support Reform: How to Get Involved in Texas",
    category: "Legislative History",
    time: "7 min read",
    icon: <Users className="text-emerald-600" />,
    summary: "A guide to the organizations fighting for your rights in Austin.",
    content: `Texas is one of the most difficult states for cannabis reform, but progress is being made thanks to dedicated advocates. If you want to see a more robust medical program or full legalization, your voice matters.

How to make a difference:
- Contact Your Representatives: Legislators care about what their constituents think. Use tools like 'Texas Cannabis Policy Group' to find your rep and send a pre-written letter.
- Support Local Advocacy Groups:
  - Texas NORML: The local chapter of the National Organization for the Reform of Marijuana Laws.
  - Texans for Responsible Marijuana Policy: A coalition focused on sensible reform.
  - Hemp Industries Association (HIA): Supporting the farmers and businesses in the hemp space.
- Vote in Primaries: Many Texas races are decided in the primaries before the general election even happens. Research candidates' stances on hemp and medical access.
- Educate Others: The biggest hurdle to reform is often misinformation. Share what you've learned here at TXTHC with friends and family to help destigmatize the plant.`
  },
  {
    id: 'faq-hemp-legalities',
    title: "Quick FAQ: Texas Hemp Legalities",
    category: "Education",
    time: "4 min read",
    icon: <HelpCircle className="text-gray-500" />,
    summary: "Short answers to the most common legal questions we receive.",
    content: `Q: Is Delta-9 THC legal in Texas?
A: Only if it is hemp-derived and under 0.3% by dry weight, or if you have a prescription via TCUP (up to 1%).

Q: Is Delta-8 legal in Texas?
A: Yes, currently, but keep an eye on the state Supreme Court and the 2025 legislative session.

Q: Can I fly with hemp products from TX?
A: Generally yes, if they are under 0.3% THC, but TSA is a federal agency. It's often better to leave it at home to avoid the headache of a potential field test.

Q: Can I grow my own hemp at home?
A: No. In Texas, you must have a license from the TDA and a registered plot of land. "Home-grow" is currently illegal for both hemp and marijuana.

Q: Do I need a medical card to buy Delta-8?
A: No. Delta-8 is a retail hemp product. You only need to be 21+ (and have a valid ID).`
  }
];
