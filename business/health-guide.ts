export type HealthCategory =
  | "pain-relief"
  | "cold-flu"
  | "vitamins-wellness"
  | "first-aid"
  | "allergy"
  | "digestive"
  | "baby-family"
  | "personal-care";

export interface RecommendedProduct {
  readonly name: string;
  readonly description: string;
  readonly example: string;
}

export interface HealthCondition {
  readonly id: string;
  readonly name: string;
  readonly category: HealthCategory;
  readonly icon: string;
  readonly description: string;
  readonly commonSymptoms: readonly string[];
  readonly recommendedProducts: readonly RecommendedProduct[];
  readonly tips: readonly string[];
  readonly whenToSeeDoctor: string;
}

export interface HealthCategoryInfo {
  readonly id: HealthCategory;
  readonly name: string;
  readonly icon: string;
  readonly description: string;
}

export const HEALTH_CATEGORIES: readonly HealthCategoryInfo[] = [
  { id: "pain-relief",       name: "Pain Relief",         icon: "💊", description: "Headaches, muscle aches, joint pain, and inflammation" },
  { id: "cold-flu",          name: "Cold & Flu",           icon: "🤧", description: "Congestion, sore throat, cough, and fever relief" },
  { id: "vitamins-wellness", name: "Vitamins & Wellness",  icon: "🌿", description: "Daily vitamins, supplements, and immune support" },
  { id: "first-aid",         name: "First Aid",            icon: "🩹", description: "Wound care, antiseptics, and minor injury treatment" },
  { id: "allergy",           name: "Allergy Relief",       icon: "🌸", description: "Seasonal allergies, hay fever, and skin reactions" },
  { id: "digestive",         name: "Digestive Health",     icon: "🫁", description: "Heartburn, nausea, diarrhea, and bloating" },
  { id: "baby-family",       name: "Baby & Family",        icon: "👶", description: "Children's health, infant care, and family wellness" },
  { id: "personal-care",     name: "Personal Care",        icon: "✨", description: "Skin care, eye care, dental hygiene, and more" },
];

export const HEALTH_CONDITIONS: readonly HealthCondition[] = [
  // ─── PAIN RELIEF ────────────────────────────────────────────────────────────
  {
    id: "headaches-migraines",
    name: "Headaches & Migraines",
    category: "pain-relief",
    icon: "🤕",
    description: "Headaches range from mild tension pain to severe migraines. Most respond well to OTC medication when taken early.",
    commonSymptoms: ["Throbbing or dull head pain", "Sensitivity to light or sound", "Nausea with migraines"],
    recommendedProducts: [
      { name: "Ibuprofen (NSAID)", description: "Reduces inflammation and pain", example: "Advil, Motrin" },
      { name: "Acetaminophen", description: "Gentle on stomach, effective for tension headaches", example: "Tylenol" },
      { name: "Aspirin", description: "Anti-inflammatory, also used for migraines", example: "Bayer, Excedrin" },
      { name: "Combination formulas", description: "Acetaminophen + caffeine + aspirin", example: "Excedrin Migraine" },
    ],
    tips: [
      "Take medication at the first sign of a headache",
      "Stay hydrated — dehydration is a common trigger",
      "Rest in a dark, quiet room for migraine relief",
      "Track triggers (foods, stress, sleep changes)",
    ],
    whenToSeeDoctor: "Seek care if your headache is sudden and severe, accompanies fever, stiff neck, vision changes, or confusion, or if headaches are worsening in frequency.",
  },
  {
    id: "muscle-joint-pain",
    name: "Muscle & Joint Pain",
    category: "pain-relief",
    icon: "💪",
    description: "Muscle soreness and joint aches from exercise, overuse, or minor injury are common and treatable with OTC options.",
    commonSymptoms: ["Soreness after physical activity", "Stiffness in joints", "Localized tenderness or swelling"],
    recommendedProducts: [
      { name: "Ibuprofen", description: "Anti-inflammatory for swelling and pain", example: "Advil, Motrin IB" },
      { name: "Naproxen sodium", description: "Longer-lasting NSAID", example: "Aleve" },
      { name: "Topical analgesics", description: "Applied directly to the skin", example: "Bengay, Icy Hot, Voltaren" },
      { name: "Acetaminophen", description: "For pain without inflammation", example: "Tylenol" },
    ],
    tips: [
      "Ice for the first 48 hours, then heat",
      "Rest the affected area when possible",
      "Gentle stretching can speed recovery",
      "Topical gels cause fewer stomach side effects",
    ],
    whenToSeeDoctor: "See a doctor if pain is severe, follows a significant injury, doesn't improve in 1–2 weeks, or comes with significant swelling or inability to bear weight.",
  },
  {
    id: "back-pain",
    name: "Back Pain",
    category: "pain-relief",
    icon: "🦴",
    description: "Lower back pain is one of the most common complaints. Most cases resolve with rest, OTC medication, and gentle movement.",
    commonSymptoms: ["Dull or sharp lower back ache", "Pain that worsens with sitting or standing", "Stiffness in the morning"],
    recommendedProducts: [
      { name: "Naproxen sodium", description: "Long-acting anti-inflammatory", example: "Aleve" },
      { name: "Ibuprofen", description: "Reduces inflammation and pain", example: "Advil" },
      { name: "Muscle relaxant patches", description: "Topical relief for muscle spasms", example: "Salonpas, Icy Hot patches" },
      { name: "Lidocaine patches", description: "Numbing for localized pain", example: "Salonpas Lidocaine" },
    ],
    tips: [
      "Keep moving — bed rest prolongs back pain",
      "Alternate heat and ice packs",
      "Maintain good posture especially when sitting",
      "Core strengthening exercises prevent recurrence",
    ],
    whenToSeeDoctor: "Seek immediate care for back pain with leg numbness, bladder or bowel changes, or pain after a fall or injury.",
  },
  {
    id: "menstrual-cramps",
    name: "Menstrual Cramps",
    category: "pain-relief",
    icon: "🌡️",
    description: "Menstrual cramps are caused by uterine contractions. NSAIDs taken at the onset of symptoms are most effective.",
    commonSymptoms: ["Lower abdominal cramping", "Back or thigh pain", "Nausea or headache"],
    recommendedProducts: [
      { name: "Ibuprofen", description: "NSAID — most effective for cramps", example: "Advil, Midol IB" },
      { name: "Naproxen sodium", description: "Longer-lasting relief", example: "Aleve" },
      { name: "Combination menstrual formulas", description: "Pain + diuretic + caffeine", example: "Midol Complete, Pamprin" },
      { name: "Acetaminophen", description: "For those who can't take NSAIDs", example: "Tylenol" },
    ],
    tips: [
      "Start NSAIDs 1–2 days before expected onset",
      "Heat pads on the lower abdomen provide fast relief",
      "Stay hydrated and limit caffeine and salt",
      "Light exercise can reduce severity",
    ],
    whenToSeeDoctor: "See a doctor if cramps are severe enough to disrupt daily activities, suddenly worsen, or are accompanied by unusual bleeding.",
  },

  // ─── COLD & FLU ─────────────────────────────────────────────────────────────
  {
    id: "common-cold",
    name: "Common Cold",
    category: "cold-flu",
    icon: "🌬️",
    description: "Colds are viral upper respiratory infections. Symptoms typically peak at 2–3 days and resolve within a week.",
    commonSymptoms: ["Runny or stuffy nose", "Sore throat", "Sneezing and mild cough"],
    recommendedProducts: [
      { name: "Decongestant", description: "Relieves nasal congestion", example: "Sudafed (pseudoephedrine)" },
      { name: "Antihistamine/decongestant combo", description: "Runny nose + congestion", example: "Claritin-D, Zyrtec-D" },
      { name: "Saline nasal spray", description: "Moisturizes and clears nasal passages", example: "Simply Saline, NeilMed" },
      { name: "Throat lozenges", description: "Numbs and soothes sore throat", example: "Halls, Cepacol, Chloraseptic" },
    ],
    tips: [
      "Rest and stay hydrated",
      "Honey in warm water soothes sore throats",
      "Use a humidifier to ease congestion",
      "Wash hands frequently to avoid spreading",
    ],
    whenToSeeDoctor: "See a doctor if symptoms worsen after day 3, fever exceeds 103°F, or you develop difficulty breathing, chest pain, or severe headache.",
  },
  {
    id: "flu",
    name: "Influenza (Flu)",
    category: "cold-flu",
    icon: "🤒",
    description: "The flu hits harder and faster than a cold. Fever, body aches, and fatigue are hallmarks. Get your flu shot at our pharmacy.",
    commonSymptoms: ["Sudden high fever (100–104°F)", "Severe muscle aches and fatigue", "Dry cough and chills"],
    recommendedProducts: [
      { name: "Acetaminophen or Ibuprofen", description: "Reduces fever and body aches", example: "Tylenol, Advil" },
      { name: "Multi-symptom cold & flu", description: "Addresses multiple symptoms at once", example: "NyQuil, DayQuil, TheraFlu" },
      { name: "Electrolyte drinks", description: "Replaces fluids lost to fever", example: "Pedialyte, Gatorade" },
      { name: "Cough suppressant", description: "Controls cough for rest", example: "Robitussin DM, Delsym" },
    ],
    tips: [
      "Rest is the most important treatment",
      "Drink plenty of fluids to prevent dehydration",
      "Antiviral prescriptions (Tamiflu) work best within 48 hours — call us",
      "Annual flu vaccine prevents most hospitalizations",
    ],
    whenToSeeDoctor: "Seek immediate care for difficulty breathing, persistent chest pain, confusion, or severe vomiting. High-risk patients (elderly, young children, pregnant) should call early.",
  },
  {
    id: "cough",
    name: "Cough",
    category: "cold-flu",
    icon: "😮‍💨",
    description: "Coughs can be productive (with mucus) or dry. Choosing the right product depends on the type of cough.",
    commonSymptoms: ["Dry, tickling cough", "Wet cough with phlegm", "Cough worsening at night"],
    recommendedProducts: [
      { name: "Dextromethorphan (DM)", description: "Suppresses dry cough", example: "Robitussin DM, Delsym" },
      { name: "Guaifenesin (expectorant)", description: "Loosens mucus in wet cough", example: "Mucinex, Robitussin Chest Congestion" },
      { name: "Honey-based syrups", description: "Natural soothing option", example: "Zarbee's, Vicks Honey" },
      { name: "Menthol throat drops", description: "Opens airways, soothes irritation", example: "Halls Menthol, Ricola" },
    ],
    tips: [
      "Don't mix cough suppressant + expectorant (opposite effects)",
      "Elevate your head at night to reduce coughing",
      "Stay hydrated to thin mucus",
      "Avoid cough suppressants if you have a productive cough",
    ],
    whenToSeeDoctor: "See a doctor if cough lasts more than 3 weeks, produces blood or discolored mucus, or is accompanied by wheezing or difficulty breathing.",
  },
  {
    id: "sore-throat",
    name: "Sore Throat",
    category: "cold-flu",
    icon: "🗣️",
    description: "Most sore throats are viral. Strep throat (bacterial) requires a prescription antibiotic — ask our pharmacist.",
    commonSymptoms: ["Pain or scratchiness in the throat", "Pain when swallowing", "Mild swollen glands"],
    recommendedProducts: [
      { name: "Throat spray", description: "Fast numbing relief", example: "Chloraseptic, Cepacol" },
      { name: "Medicated lozenges", description: "Numbing + soothing", example: "Cepacol, Halls Relief, Strepsils" },
      { name: "Gargle salt water", description: "Simple, effective home remedy", example: "(1/4 tsp salt per 8 oz warm water)" },
      { name: "Ibuprofen or Acetaminophen", description: "Reduces throat inflammation and pain", example: "Advil, Tylenol" },
    ],
    tips: [
      "Warm liquids like tea with honey soothe irritation",
      "Avoid acidic foods that worsen inflammation",
      "Rest your voice",
      "Humidifier prevents drying out at night",
    ],
    whenToSeeDoctor: "Get tested for strep if sore throat is severe, accompanied by high fever, swollen glands, or white patches. Strep requires antibiotics.",
  },
  {
    id: "fever",
    name: "Fever",
    category: "cold-flu",
    icon: "🌡️",
    description: "Fever is the body's response to infection. Most adult fevers respond to OTC medication. Managing comfort is key.",
    commonSymptoms: ["Body temperature above 100.4°F", "Chills and sweating", "Muscle aches and weakness"],
    recommendedProducts: [
      { name: "Acetaminophen", description: "Reduces fever, gentle on stomach", example: "Tylenol Regular Strength, Extra Strength" },
      { name: "Ibuprofen", description: "Fever reducer + anti-inflammatory", example: "Advil, Motrin IB" },
      { name: "Children's fever reducers", description: "Weight-based dosing for kids", example: "Children's Tylenol, Children's Advil" },
      { name: "Electrolyte solutions", description: "Prevents dehydration from sweating", example: "Pedialyte, Liquid I.V." },
    ],
    tips: [
      "Alternate acetaminophen and ibuprofen for persistent fever",
      "Drink plenty of fluids",
      "Lukewarm (not cold) baths can help",
      "Never give aspirin to children under 18",
    ],
    whenToSeeDoctor: "Seek care for fever above 103°F in adults, any fever in infants under 3 months, fever lasting more than 3 days, or accompanied by stiff neck or rash.",
  },

  // ─── VITAMINS & WELLNESS ────────────────────────────────────────────────────
  {
    id: "vitamin-deficiency",
    name: "Vitamin & Supplement Support",
    category: "vitamins-wellness",
    icon: "🌟",
    description: "Daily vitamins and targeted supplements support energy, immunity, bone health, and overall wellness.",
    commonSymptoms: ["Low energy and fatigue", "Weak immune response", "Poor bone density or muscle function"],
    recommendedProducts: [
      { name: "Multivitamin", description: "Covers broad daily nutritional needs", example: "One A Day, Centrum, Ritual" },
      { name: "Vitamin D3", description: "Critical for bone health and immunity", example: "Nature Made, NatureWise" },
      { name: "Vitamin B12", description: "Energy and nerve function support", example: "Nature Made B12, Solgar" },
      { name: "Magnesium", description: "Muscle, sleep, and nerve support", example: "Natural Calm, Doctor's Best" },
    ],
    tips: [
      "Take fat-soluble vitamins (A, D, E, K) with food",
      "B vitamins are best absorbed in the morning",
      "Ask our pharmacist about interactions with your medications",
      "Blood tests can identify specific deficiencies",
    ],
    whenToSeeDoctor: "Consult a doctor if you suspect a serious deficiency (severe fatigue, numbness, hair loss). Blood work confirms deficiencies before high-dose supplementation.",
  },
  {
    id: "immune-support",
    name: "Immune Support",
    category: "vitamins-wellness",
    icon: "🛡️",
    description: "Strengthen your immune system year-round with targeted supplements, especially during cold and flu season.",
    commonSymptoms: ["Frequent colds or infections", "Slow recovery from illness", "General fatigue and low energy"],
    recommendedProducts: [
      { name: "Vitamin C", description: "Classic immune support antioxidant", example: "Emergen-C, Airborne, Ester-C" },
      { name: "Zinc", description: "Reduces cold duration when taken early", example: "Zicam, Zinc lozenges" },
      { name: "Elderberry", description: "Antiviral properties, popular natural option", example: "Sambucol, Nature's Way Elderberry" },
      { name: "Probiotics", description: "Gut health supports immune function", example: "Culturelle, Align, Garden of Life" },
    ],
    tips: [
      "Start zinc or elderberry at first symptoms",
      "Consistent sleep is the best immune booster",
      "Exercise moderately — overtraining suppresses immunity",
      "Eat a rainbow of fruits and vegetables",
    ],
    whenToSeeDoctor: "See a doctor if you have repeated serious infections, slow healing wounds, or other signs of immune deficiency.",
  },
  {
    id: "sleep-support",
    name: "Sleep Support",
    category: "vitamins-wellness",
    icon: "😴",
    description: "Poor sleep affects every aspect of health. OTC sleep aids and supplements can help occasional sleeplessness.",
    commonSymptoms: ["Difficulty falling asleep", "Waking frequently at night", "Daytime fatigue from poor sleep"],
    recommendedProducts: [
      { name: "Melatonin", description: "Hormone that signals sleep onset", example: "Natrol, Nature Made, ZzzQuil Pure Zzzs" },
      { name: "Diphenhydramine", description: "OTC antihistamine with sedating effect", example: "Unisom SleepTabs, ZzzQuil, Benadryl" },
      { name: "Magnesium glycinate", description: "Relaxes muscles and promotes sleep", example: "Natural Calm, Thorne" },
      { name: "Valerian root", description: "Herbal relaxant", example: "Nature's Bounty, Solgar" },
    ],
    tips: [
      "Start with low-dose melatonin (0.5–1mg) before escalating",
      "Avoid screens 1 hour before bed",
      "Keep a consistent sleep schedule, even on weekends",
      "Antihistamine sleep aids lose effectiveness quickly — don't use nightly",
    ],
    whenToSeeDoctor: "Seek care if sleep problems persist beyond a few weeks, you snore loudly, or wake gasping for air (possible sleep apnea).",
  },

  // ─── FIRST AID ──────────────────────────────────────────────────────────────
  {
    id: "cuts-scrapes",
    name: "Cuts & Scrapes",
    category: "first-aid",
    icon: "🩹",
    description: "Minor cuts and abrasions are best treated by cleaning the wound and keeping it moist for optimal healing.",
    commonSymptoms: ["Open skin wound", "Minor bleeding", "Raw or abraded skin surface"],
    recommendedProducts: [
      { name: "Antiseptic cleanser", description: "Cleans wound without damaging tissue", example: "Hibiclens, Betadine Wound Wash" },
      { name: "Antibiotic ointment", description: "Prevents infection", example: "Neosporin, Bacitracin, Polysporin" },
      { name: "Adhesive bandages", description: "Protects while healing", example: "Band-Aid, Nexcare, Curad" },
      { name: "Hydrocolloid bandages", description: "Moist healing — faster and less scarring", example: "Nexcare Hydrocolloid, Band-Aid Advanced Healing" },
    ],
    tips: [
      "Rinse thoroughly with clean water for 5 minutes",
      "Avoid hydrogen peroxide — it damages healing tissue",
      "Keep wound moist with ointment for faster healing",
      "Change dressing daily or when wet",
    ],
    whenToSeeDoctor: "Seek care for deep or gaping wounds needing stitches, wounds that won't stop bleeding, or signs of infection (redness spreading, pus, increasing pain).",
  },
  {
    id: "burns",
    name: "Minor Burns",
    category: "first-aid",
    icon: "🔥",
    description: "Minor burns (redness without blistering) can be treated at home. Cool the burn immediately and keep it covered.",
    commonSymptoms: ["Red, tender skin", "Mild swelling", "Stinging or burning sensation"],
    recommendedProducts: [
      { name: "Aloe vera gel", description: "Cools and soothes burned skin", example: "Fruit of the Earth, Banana Boat Aloe Gel" },
      { name: "Burn relief spray", description: "Lidocaine numbs pain fast", example: "Solarcaine, Dermoplast" },
      { name: "Non-stick gauze pads", description: "Won't stick to burn wound", example: "Telfa, Nexcare Non-Stick" },
      { name: "Ibuprofen or Acetaminophen", description: "Manages pain and inflammation", example: "Advil, Tylenol" },
    ],
    tips: [
      "Cool with cool (not cold) running water for 10–20 minutes",
      "Never apply butter, oil, or ice",
      "Don't pop blisters",
      "Keep covered to prevent infection",
    ],
    whenToSeeDoctor: "Seek immediate care for burns larger than your palm, burns on the face, hands, feet, or genitals, any blistering burns, or burns with charred skin.",
  },
  {
    id: "insect-bites-stings",
    name: "Insect Bites & Stings",
    category: "first-aid",
    icon: "🦟",
    description: "Most insect bites cause temporary itching and swelling. Topical treatments relieve discomfort quickly.",
    commonSymptoms: ["Localized itching or burning", "Small raised welt or redness", "Mild swelling around bite"],
    recommendedProducts: [
      { name: "Hydrocortisone cream", description: "Anti-itch and reduces inflammation", example: "Cortaid, Cortizone-10" },
      { name: "Diphenhydramine cream", description: "Topical antihistamine for itching", example: "Benadryl Itch Stopping Cream" },
      { name: "Calamine lotion", description: "Soothes and dries weeping bites", example: "Caladryl Clear" },
      { name: "Oral antihistamine", description: "For widespread or severe itching", example: "Benadryl, Zyrtec, Claritin" },
    ],
    tips: [
      "Remove stinger immediately by scraping (not squeezing)",
      "Apply ice to reduce swelling in the first hour",
      "Avoid scratching to prevent infection",
      "Oral antihistamine helps if multiple bites",
    ],
    whenToSeeDoctor: "Seek emergency care for signs of allergic reaction: throat tightening, difficulty breathing, widespread hives, or dizziness after a sting.",
  },

  // ─── ALLERGY ────────────────────────────────────────────────────────────────
  {
    id: "seasonal-allergies",
    name: "Seasonal Allergies",
    category: "allergy",
    icon: "🌾",
    description: "Seasonal allergic rhinitis (hay fever) is triggered by pollen from trees, grasses, and weeds. Symptoms peak in spring and fall.",
    commonSymptoms: ["Sneezing and runny nose", "Itchy, watery eyes", "Nasal congestion"],
    recommendedProducts: [
      { name: "Non-drowsy antihistamine", description: "Once-daily, 24-hour relief", example: "Claritin, Zyrtec, Allegra" },
      { name: "Nasal steroid spray", description: "Most effective long-term allergy treatment", example: "Flonase, Nasacort, Rhinocort" },
      { name: "Antihistamine eye drops", description: "Targets itchy, watery eyes", example: "Zaditor, Alaway, Pataday" },
      { name: "Decongestant + antihistamine", description: "Adds congestion relief", example: "Claritin-D, Zyrtec-D, Allegra-D" },
    ],
    tips: [
      "Start nasal steroid sprays 2 weeks before allergy season",
      "Check daily pollen counts and limit outdoor time on high days",
      "Shower after being outdoors to remove pollen",
      "Keep windows closed and use AC on high pollen days",
    ],
    whenToSeeDoctor: "See an allergist if OTC medications don't provide enough relief, symptoms affect your quality of life, or you have frequent sinus infections. Allergy shots may help.",
  },
  {
    id: "skin-allergies",
    name: "Skin Allergies & Hives",
    category: "allergy",
    icon: "🔴",
    description: "Contact dermatitis and hives can result from allergens, irritants, or unknown triggers. Most cases resolve with treatment.",
    commonSymptoms: ["Red, itchy, or swollen skin patches", "Raised welts (hives)", "Burning or stinging sensation"],
    recommendedProducts: [
      { name: "Oral antihistamine", description: "Controls histamine-driven hives", example: "Benadryl (fast), Zyrtec (24hr)" },
      { name: "Hydrocortisone cream 1%", description: "Reduces inflammation and itch", example: "Cortizone-10, Cortaid" },
      { name: "Calamine lotion", description: "Soothing and drying for weeping rashes", example: "Caladryl" },
      { name: "Oatmeal bath", description: "Full-body itch relief", example: "Aveeno Soothing Bath Treatment" },
    ],
    tips: [
      "Identify and avoid the trigger",
      "Cool compresses reduce itch and swelling",
      "Avoid hot showers — they worsen hives",
      "Wear loose, cotton clothing on irritated skin",
    ],
    whenToSeeDoctor: "Seek emergency care for hives with facial swelling, throat tightening, or difficulty breathing. See a doctor for hives lasting more than 6 weeks.",
  },

  // ─── DIGESTIVE HEALTH ───────────────────────────────────────────────────────
  {
    id: "heartburn-acid-reflux",
    name: "Heartburn & Acid Reflux",
    category: "digestive",
    icon: "🔥",
    description: "Heartburn is caused by stomach acid irritating the esophagus. Lifestyle changes combined with OTC treatment are effective.",
    commonSymptoms: ["Burning in the chest or throat", "Sour taste after eating", "Symptoms worse lying down or after meals"],
    recommendedProducts: [
      { name: "Antacid", description: "Fast relief by neutralizing acid", example: "Tums, Rolaids, Maalox" },
      { name: "H2 blocker", description: "Reduces acid production for hours", example: "Pepcid AC, Zantac 360" },
      { name: "Proton pump inhibitor (PPI)", description: "Strongest OTC option for frequent symptoms", example: "Prilosec OTC, Nexium 24HR, Prevacid 24HR" },
      { name: "Alginate antacid", description: "Forms a physical barrier in stomach", example: "Gaviscon" },
    ],
    tips: [
      "Eat smaller meals more frequently",
      "Wait 3 hours after eating before lying down",
      "Elevate the head of your bed",
      "Avoid trigger foods: spicy, fatty, citrus, caffeine, alcohol",
    ],
    whenToSeeDoctor: "See a doctor for heartburn more than twice a week, difficulty swallowing, unexplained weight loss, or if OTC medications don't help after 2 weeks.",
  },
  {
    id: "nausea-vomiting",
    name: "Nausea & Vomiting",
    category: "digestive",
    icon: "🤢",
    description: "Nausea from motion sickness, stomach bugs, or other triggers responds well to targeted OTC remedies.",
    commonSymptoms: ["Queasy stomach feeling", "Vomiting", "Loss of appetite"],
    recommendedProducts: [
      { name: "Bismuth subsalicylate", description: "Stomach coating and nausea relief", example: "Pepto-Bismol" },
      { name: "Dimenhydrinate", description: "Motion sickness prevention", example: "Dramamine Original" },
      { name: "Meclizine", description: "Less drowsy motion sickness option", example: "Dramamine Less Drowsy, Bonine" },
      { name: "Ginger chews/capsules", description: "Natural nausea relief", example: "Gin-Gins, Nature's Way Ginger" },
    ],
    tips: [
      "Sip clear fluids slowly to prevent dehydration",
      "BRAT diet (Bananas, Rice, Applesauce, Toast) after vomiting",
      "Eat crackers before getting out of bed for morning nausea",
      "Take motion sickness medication 30–60 minutes before travel",
    ],
    whenToSeeDoctor: "Seek care for vomiting blood, inability to keep fluids down for 24 hours, severe abdominal pain, signs of dehydration, or nausea with chest pain.",
  },
  {
    id: "diarrhea",
    name: "Diarrhea",
    category: "digestive",
    icon: "🚻",
    description: "Most diarrhea is self-limiting and caused by infection or food. Staying hydrated is critical.",
    commonSymptoms: ["Loose or watery stools", "Abdominal cramps", "Urgency to use the bathroom"],
    recommendedProducts: [
      { name: "Loperamide", description: "Slows bowel movements", example: "Imodium A-D" },
      { name: "Bismuth subsalicylate", description: "Reduces frequency, also anti-nausea", example: "Pepto-Bismol" },
      { name: "Oral rehydration solution", description: "Replaces electrolytes", example: "Pedialyte, Liquid I.V., DripDrop" },
      { name: "Probiotic", description: "Restores gut flora after diarrhea", example: "Culturelle, Florastor" },
    ],
    tips: [
      "Prioritize hydration over stopping diarrhea",
      "Avoid dairy, fatty foods, and caffeine",
      "Wash hands thoroughly to avoid spreading infection",
      "Don't use anti-diarrheals if you have bloody stools",
    ],
    whenToSeeDoctor: "Seek care for diarrhea lasting more than 2 days, bloody stools, severe abdominal pain, signs of dehydration (dark urine, dizziness), or fever above 102°F.",
  },
  {
    id: "constipation",
    name: "Constipation",
    category: "digestive",
    icon: "😣",
    description: "Constipation (fewer than 3 bowel movements per week) responds to lifestyle changes and OTC laxatives.",
    commonSymptoms: ["Infrequent or difficult bowel movements", "Hard, dry stools", "Bloating and discomfort"],
    recommendedProducts: [
      { name: "Fiber supplement (bulk laxative)", description: "Adds bulk and draws water to stool", example: "Metamucil, Citrucel, Benefiber" },
      { name: "Osmotic laxative", description: "Draws water into the colon", example: "MiraLAX, Phillips' Milk of Magnesia" },
      { name: "Stool softener", description: "Moistens stool, gentle for long-term use", example: "Colace, Dulcolax Stool Softener" },
      { name: "Stimulant laxative", description: "Fastest acting — for occasional use only", example: "Dulcolax, Senokot, Ex-Lax" },
    ],
    tips: [
      "Increase water intake to at least 8 glasses daily",
      "Add fiber gradually to avoid gas and bloating",
      "Walk 20–30 minutes daily — movement stimulates bowels",
      "Never use stimulant laxatives more than once a week",
    ],
    whenToSeeDoctor: "See a doctor for constipation lasting more than 3 weeks, blood in stool, significant pain, unexplained weight loss, or alternating constipation and diarrhea.",
  },

  // ─── BABY & FAMILY ──────────────────────────────────────────────────────────
  {
    id: "children-fever-pain",
    name: "Children's Fever & Pain",
    category: "baby-family",
    icon: "🧒",
    description: "Managing children's fever and pain safely requires weight-based dosing. Our pharmacists can help you find the right dose.",
    commonSymptoms: ["Fever above 100.4°F in children", "Irritability and discomfort", "Ear pain, teething pain, or sore throat"],
    recommendedProducts: [
      { name: "Children's acetaminophen", description: "Weight-based fever and pain relief", example: "Children's Tylenol (liquid, chewable)" },
      { name: "Children's ibuprofen", description: "For children 6+ months only", example: "Children's Advil, Children's Motrin" },
      { name: "Infant drops", description: "Concentrated formula for infants", example: "Infants' Tylenol Drops" },
      { name: "Teething gel", description: "Topical relief for teething infants", example: "Camilia teething drops, Baby Orajel Natural" },
    ],
    tips: [
      "Always dose by weight, not age",
      "Never give aspirin to anyone under 18",
      "Ask our pharmacist to confirm the right dose",
      "Alternate acetaminophen and ibuprofen for high or persistent fever",
    ],
    whenToSeeDoctor: "Always call a doctor for fever in infants under 3 months. Seek care for any child with fever above 104°F, difficulty breathing, persistent crying, or rash with fever.",
  },
  {
    id: "diaper-rash",
    name: "Diaper Rash",
    category: "baby-family",
    icon: "👶",
    description: "Diaper rash is caused by prolonged exposure to moisture and irritants. Barrier creams and frequent changes are key.",
    commonSymptoms: ["Red, irritated skin in diaper area", "Crying during diaper changes", "Skin rash with or without bumps"],
    recommendedProducts: [
      { name: "Zinc oxide barrier cream", description: "Creates a protective barrier", example: "Desitin, Boudreaux's Butt Paste, A+D" },
      { name: "Petroleum jelly", description: "Simple moisture barrier", example: "Vaseline" },
      { name: "Fragrance-free baby wipes", description: "Gentle cleansing without irritants", example: "Pampers Pure, Huggies Natural Care" },
      { name: "Antifungal cream (if yeast rash)", description: "Needed if rash has satellite bumps", example: "Clotrimazole, Lotrimin AF" },
    ],
    tips: [
      "Change diapers frequently — don't let baby sit in wet diapers",
      "Allow air-dry time without a diaper when possible",
      "Apply barrier cream with each change as prevention",
      "Red bumps with satellites = yeast infection, needs antifungal",
    ],
    whenToSeeDoctor: "See a doctor if rash doesn't improve in 2–3 days with treatment, spreads beyond the diaper area, or has open sores or blisters.",
  },

  // ─── PERSONAL CARE ──────────────────────────────────────────────────────────
  {
    id: "dry-skin-eczema",
    name: "Dry Skin & Eczema",
    category: "personal-care",
    icon: "🧴",
    description: "Dry skin and eczema (atopic dermatitis) require consistent moisturizing and avoiding irritant triggers.",
    commonSymptoms: ["Itchy, flaky, or cracked skin", "Red or inflamed patches", "Skin tightening after bathing"],
    recommendedProducts: [
      { name: "Thick fragrance-free moisturizer", description: "Daily barrier restoration", example: "CeraVe Moisturizing Cream, Eucerin, Vanicream" },
      { name: "Hydrocortisone 1% cream", description: "Reduces itch and inflammation", example: "Cortizone-10, CeraVe Itch Relief" },
      { name: "Ceramide lotion", description: "Repairs skin barrier from within", example: "CeraVe, Aveeno Eczema Therapy" },
      { name: "Oatmeal bath soak", description: "Relieves widespread itch and dryness", example: "Aveeno Soothing Bath, Target Up & Up" },
    ],
    tips: [
      "Moisturize within 3 minutes of bathing to lock in moisture",
      "Use lukewarm (not hot) water when bathing",
      "Choose fragrance-free detergents and soaps",
      "Wear soft, breathable fabrics (cotton, bamboo)",
    ],
    whenToSeeDoctor: "See a doctor if eczema is severe, widespread, infected (oozing, crusting, warm to touch), or not responding to OTC treatment.",
  },
  {
    id: "eye-care",
    name: "Eye Redness & Dryness",
    category: "personal-care",
    icon: "👁️",
    description: "Red or dry eyes are commonly caused by allergies, screen fatigue, environmental irritants, or mild infection.",
    commonSymptoms: ["Redness, itching, or burning eyes", "Dry, gritty feeling", "Watery discharge"],
    recommendedProducts: [
      { name: "Artificial tears", description: "Lubricates and relieves dry eyes", example: "Refresh Tears, Systane, TheraTears" },
      { name: "Antihistamine eye drops", description: "Allergy-related redness and itch", example: "Zaditor, Alaway, Pataday" },
      { name: "Decongestant eye drops", description: "Whitens red eyes quickly", example: "Visine Original (short-term only)" },
      { name: "Preservative-free drops", description: "For sensitive eyes or frequent use", example: "Refresh Optive, Systane Ultra PF" },
    ],
    tips: [
      "Follow the 20-20-20 rule for screen fatigue: every 20 min, look 20 ft away for 20 sec",
      "Don't use redness-relief drops more than 3 days — rebound redness can occur",
      "Remove contacts before using eye drops",
      "Store preservative-free drops properly after opening",
    ],
    whenToSeeDoctor: "Seek urgent care for sudden vision changes, eye pain, sensitivity to light, or eye redness with discharge and crusting (possible pink eye needing treatment).",
  },
  {
    id: "oral-care",
    name: "Oral Health & Toothache",
    category: "personal-care",
    icon: "🦷",
    description: "Toothaches, gum pain, and canker sores can be managed short-term with OTC products while arranging dental care.",
    commonSymptoms: ["Sharp or throbbing tooth pain", "Gum soreness or inflammation", "Painful canker sores in mouth"],
    recommendedProducts: [
      { name: "Benzocaine gel", description: "Numbs tooth and gum pain fast", example: "Orajel, Anbesol" },
      { name: "Ibuprofen", description: "Anti-inflammatory for dental pain", example: "Advil" },
      { name: "Clove oil", description: "Natural topical numbing agent", example: "Nature's Answer Clove Oil" },
      { name: "Canker sore treatment", description: "Seals and numbs canker sores", example: "Kanka, Orajel Mouth Sore" },
    ],
    tips: [
      "OTC products are temporary — always follow up with a dentist",
      "Rinse with warm salt water to reduce inflammation",
      "Avoid very hot or cold foods on sensitive teeth",
      "Soft-bristle toothbrush prevents gum irritation",
    ],
    whenToSeeDoctor: "See a dentist promptly for persistent tooth pain, jaw swelling, fever with dental pain, or difficulty swallowing — these can indicate serious infection.",
  },
];

export function getConditionsByCategory(category: HealthCategory): HealthCondition[] {
  return HEALTH_CONDITIONS.filter((c) => c.category === category);
}

export function getConditionById(id: string): HealthCondition | undefined {
  return HEALTH_CONDITIONS.find((c) => c.id === id);
}

export function getCategoryById(id: HealthCategory): HealthCategoryInfo | undefined {
  return HEALTH_CATEGORIES.find((c) => c.id === id);
}

export function searchConditions(query: string): HealthCondition[] {
  const q = query.toLowerCase().trim();
  if (!q) return [...HEALTH_CONDITIONS];
  return HEALTH_CONDITIONS.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.commonSymptoms.some((s) => s.toLowerCase().includes(q)) ||
      c.recommendedProducts.some(
        (p) => p.name.toLowerCase().includes(q) || p.example.toLowerCase().includes(q)
      )
  );
}
