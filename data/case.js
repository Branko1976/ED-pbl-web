// =============================================================================
// CASE DATA: "Every Second Counts" — Emergency Department PBL (six stations)
// Inspired by the documentary clip "Emergency Cases: Barnsley Hospital |
// Casualty 24-7: Every Second Counts" (YouTube R-ruUjE_s20).
//
// The patients in the clip are real people. All names, ages and personal
// details below are FICTIONALISED. Part A of each station follows what is
// shown in the clip; Part B ("beyond the clip") is invented teaching content
// that extends the story and should be checked by the tutor before use.
// =============================================================================
//
// This file is the single source of truth for:
//   1) What information exists at each step ("ground truth" facts)
//   2) What each simulated character is allowed to reveal at each step
//   3) Tutor objectives & rubric per step, used for LLM-suggested scoring
//
// Each step belongs to one patient station (`patient`). Facts are cumulative
// only WITHIN a station, so characters never leak another patient's details.

export const VIDEO_ID = "R-ruUjE_s20";
export const VIDEO_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;

export function clipUrl(seconds) {
  return `${VIDEO_URL}&t=${Math.max(0, Math.floor(seconds || 0))}s`;
}

export const CASE_META = {
  id: "ed-every-second-counts",
  title: "Every Second Counts",
  subtitle: "PBL Scenario — A Shift in the Emergency Department (6 patients)",
  objectives: [
    "Take a focused, patient-centred history in the emergency department from patients, relatives and paramedics.",
    "Recognise red flags behind 'minor' or vague presentations (e.g. new confusion, incontinence, stoicism in pain).",
    "Plan proportionate investigations and interpret basic results (X-ray, bloods, observations).",
    "Manage pain, procedural anxiety and needle phobia, respecting capacity and consent.",
    "Communicate bad news, uncertainty and next steps clearly to patients and families.",
    "Recognise how environmental factors (a heat wave) affect older and chronically ill patients.",
  ],
  background:
    "Students watch the documentary clip, then step into the department themselves. Each station starts " +
    "where the clip shows the patient arriving (Part A) and continues past where the clip ends (Part B), " +
    "with results, complications and decisions the clip does not show. Names and personal details are " +
    "fictionalised; the clinical situations are inspired by the clip.",
};

// -----------------------------------------------------------------------------
// STEP DEFINITIONS
// -----------------------------------------------------------------------------
//   key, order, label, patient   - identifiers; `patient` groups a station
//   clipStart                    - seconds into the YouTube clip for this scene
//   settingNote                  - scene-setting shown to students
//   availableCharacters          - who can be addressed this step
//   revealedFacts                - facts characters may use (cumulative within the station)
//   tutorObjectives, rubric      - used by the AI scorer
//   tutorOnlyNotes               - tutor dashboard only

export const STEPS = [
  // ── Station 1: glass in the hand ─────────────────────────────────────────
  {
    key: "neil_a",
    order: 0,
    patient: "neil",
    clipStart: 0,
    label: "1A · Neil — glass in the hand",
    settingNote:
      "Minors area, mid-afternoon in a heat wave. Neil Haworth, 61, a self-employed gardener, walks in holding a tea " +
      "towel around his right hand. He cut it on a broken glass while washing up and says a piece is still stuck in it. " +
      "You are the clinician seeing him.",
    availableCharacters: ["neil", "narrator"],
    revealedFacts: [
      "Neil Haworth, 61, self-employed gardener, right-handed.",
      "Injury about 1 hour ago: a drinking glass broke in the washing-up bowl and cut the palm of his right hand near the base of the index finger.",
      "He wrapped it in a tea towel; the towel has stuck to the wound with dried blood.",
      "A shard of glass is visible in the wound.",
      "Bleeding is controlled. He has no numbness or tingling in his fingers and can move them all.",
      "Tetanus: last booster he can remember was 'years ago, when I cut myself on a fence' — he is not sure of the date.",
      "Past history: hypertension on amlodipine. No allergies. Not on blood thinners.",
      "He is a bit squeamish about needles and blood and has fainted once before at a blood test.",
      "Observations: HR 88, BP 148/90, RR 16, SpO2 98%, temp 36.8.",
      "Exam (if asked): 1.5 cm laceration on the thenar side of the palm with a visible glass fragment; capillary refill normal; sensation intact on both sides of each finger; full flexion and extension of all fingers against resistance.",
    ],
    tutorObjectives: [
      "Take a focused history of a hand laceration: mechanism, time, hand dominance, occupation, tetanus status, anticoagulants.",
      "Examine/ask about neurovascular status and tendon function distal to the wound.",
      "Discuss options for analgesia/anaesthesia (local anaesthetic vs Entonox) and anticipate vasovagal syncope — position the patient lying down.",
      "Recognise that glass is radio-opaque and an X-ray is needed to exclude retained fragments.",
    ],
    rubric: [
      "Asked about mechanism, timing, hand dominance and occupation.",
      "Assessed or asked about sensation, circulation and tendon function distal to the wound.",
      "Asked about tetanus status, allergies and anticoagulants.",
      "Explained the procedure/anaesthetic options clearly and addressed fainting risk (e.g. lying the patient down).",
    ],
    tutorOnlyNotes:
      "In the clip the nurse practitioner offers local anaesthetic or Entonox, lies the patient down because 'men faint a lot', " +
      "removes the glass, then sends him to X-ray to check nothing is left. Good place to discuss vasovagal syncope and why glass shows on X-ray.",
  },
  {
    key: "neil_b",
    order: 1,
    patient: "neil",
    clipStart: 194,
    label: "1B · Neil — after the X-ray (beyond the clip)",
    settingNote:
      "The glass came out in one piece under local anaesthetic. Neil is back from X-ray and the image is ready. " +
      "He wants to know if he can go back to work tomorrow — he has three gardens booked this week.",
    availableCharacters: ["neil", "narrator"],
    revealedFacts: [
      "X-ray report: one further 3 mm radio-opaque foreign body in the soft tissue of the palm, about 1 cm from the original wound. No bony injury.",
      "After the local anaesthetic wears off he notices slight tingling along the thumb side of his index finger.",
      "Re-examination (if asked): reduced light-touch sensation on the radial side of the index finger tip; tendon function intact.",
      "He works alone, outdoors, handling soil and thorny plants every day. He does not have sick pay.",
      "Plan available in the department: hand surgery team can see him in a hand trauma clinic within 48 hours.",
    ],
    tutorObjectives: [
      "Act on a retained foreign body found on X-ray rather than discharging.",
      "Recognise a possible digital nerve injury and the need for hand surgery referral.",
      "Give safety-netting advice: infection signs, wound care, tetanus, return precautions.",
      "Address the patient's work and financial concerns realistically and empathetically.",
    ],
    rubric: [
      "Explained the X-ray finding and why a further fragment matters.",
      "Re-checked sensation/tendon function and recognised possible nerve injury.",
      "Arranged appropriate follow-up/referral and tetanus cover.",
      "Gave clear safety-netting and discussed return to work with empathy.",
    ],
    tutorOnlyNotes:
      "Invented extension: retained fragment + digital nerve injury. Students should not promise he can work normally tomorrow.",
  },

  // ── Station 2: ankle injury ──────────────────────────────────────────────
  {
    key: "gary_a",
    order: 2,
    patient: "gary",
    clipStart: 194,
    label: "2A · Gary — ankle injury",
    settingNote:
      "Paramedic Phil brings Gary Booth, 44, into Bay 2 on a trolley after he fell awkwardly. Gary is quiet and " +
      "not complaining, but his face says otherwise. Phil gives you a handover, then you take over.",
    availableCharacters: ["gary", "phil", "narrator"],
    revealedFacts: [
      "Gary Booth, 44, warehouse forklift driver, lives with his partner and two teenage children.",
      "Fell about 90 minutes ago stepping off a kerb outside his house; his left ankle 'went over' and he heard a crack.",
      "He could not weight-bear at the scene. He did not hit his head and had no loss of consciousness.",
      "Paramedic gave Entonox and 1 g paracetamol en route. Pain now 7/10, he says '5'.",
      "Smoker, 15 a day. Type 2 diabetes on metformin. No allergies.",
      "He plays down his pain: 'I'm from Barnsley, we're hard.'",
      "Observations: HR 102, BP 152/94, RR 18, SpO2 97%, temp 36.6.",
      "Exam (if asked): swollen, bruised left ankle, tender over the posterior edge and tip of the lateral malleolus and over the medial malleolus; foot warm, pulses palpable, sensation intact.",
      "X-ray (once requested): bimalleolar fracture of the left ankle with lateral talar shift.",
    ],
    tutorObjectives: [
      "Take a structured handover (e.g. ATMIST/SBAR) from the paramedic.",
      "Assess pain properly in a stoic patient and offer adequate analgesia (IV access, IV opioids).",
      "Apply Ottawa ankle rules and check neurovascular status.",
      "Recognise an unstable ankle fracture needing reduction, backslab and orthopaedic referral.",
    ],
    rubric: [
      "Took/clarified a clear handover from the paramedic.",
      "Explored pain beyond the stated score and offered appropriate analgesia.",
      "Asked about/checked neurovascular status and relevant history (diabetes, smoking).",
      "Explained the X-ray result and the immediate plan (reduction, plaster, orthopaedics).",
    ],
    tutorOnlyNotes:
      "Clip: paramedic notes he is in pain despite not complaining; X-ray shows fracture, plaster applied, ortho/CT. Diabetes and smoking are invented risk factors for healing.",
  },
  {
    key: "gary_b",
    order: 3,
    patient: "gary",
    clipStart: 300,
    label: "2B · Gary — surgery and recovery (beyond the clip)",
    settingNote:
      "The orthopaedic team say the fracture needs an operation (open reduction and internal fixation). " +
      "Gary asks you how long he'll be off work, and his partner has just texted asking 'is it serious?'",
    availableCharacters: ["gary", "narrator"],
    revealedFacts: [
      "Orthopaedic plan: open reduction and internal fixation once swelling settles, likely in 5–7 days; admit for elevation.",
      "Post-reduction X-ray: improved alignment in backslab. Foot still warm with intact sensation.",
      "HbA1c last month was 71 mmol/mol (poorly controlled diabetes).",
      "He worries about money: he is paid hourly and is the main earner.",
      "He would 'never' stop smoking, but admits his dad lost a toe to diabetes.",
      "Expected course (if asked): 6 weeks non-weight-bearing, total recovery months; risks include infection, poor wound healing, DVT.",
    ],
    tutorObjectives: [
      "Explain the need for surgery and the expected recovery honestly.",
      "Identify diabetes and smoking as risks for wound healing and infection; open a brief intervention on smoking.",
      "Consider VTE prophylaxis and neurovascular monitoring (compartment syndrome warning signs).",
      "Respond to the patient's financial and family worries.",
    ],
    rubric: [
      "Explained surgery and recovery in plain language.",
      "Linked diabetes/smoking to healing risk and offered support to stop smoking non-judgementally.",
      "Mentioned VTE risk or compartment syndrome/neurovascular warning signs.",
      "Acknowledged work/family concerns and offered practical support (fit note, etc.).",
    ],
    tutorOnlyNotes:
      "In reality the clip says he needed two operations and 9 days in hospital. HbA1c, smoking and finances are invented.",
  },

  // ── Station 3: elderly fall, hip ─────────────────────────────────────────
  {
    key: "harold_a",
    order: 4,
    patient: "harold",
    clipStart: 331,
    label: "3A · Harold — fall at a friend's house",
    settingNote:
      "Harold Whitaker, 84, fell at his friend Dennis's house this afternoon and is in a lot of pain in his right hip. " +
      "Dennis came in the ambulance with him. Harold is polite, chatty and doesn't want to be 'a nuisance'.",
    availableCharacters: ["harold", "dennis", "narrator"],
    revealedFacts: [
      "Harold Whitaker, 84, retired steelworker, lives alone in a bungalow.",
      "Fell about 3 pm getting up from Dennis's settee; he felt 'a bit light-headed' first, then his legs went. Landed on his right side.",
      "Could not get up; pain in the right groin/hip. Had paracetamol only.",
      "Does not drink or smoke ('no bad habits').",
      "His wife Margaret died 8 months ago after breast cancer; he nursed her through it. He becomes tearful talking about her.",
      "Since she died he eats poorly, sometimes skips meals, and has had two 'wobbly' moments at home this month.",
      "Medications: ramipril, bendroflumethiazide, tamsulosin, and a sleeping tablet his GP started after Margaret died.",
      "Dennis says Harold 'hasn't been himself' and has lost weight.",
      "Observations: HR 92, BP lying 128/76 (standing not possible), RR 18, SpO2 94% on air, temp 36.4, glucose 5.8.",
      "Exam (if asked): right leg shortened and externally rotated; pain on any hip movement; foot pulses present.",
      "X-ray (once requested): displaced intracapsular fracture of the right neck of femur.",
    ],
    tutorObjectives: [
      "Take a falls history: prodrome, mechanism, previous falls, medications, alcohol, living situation.",
      "Recognise and respond to emotional cues (bereavement) — listening is part of care.",
      "Offer adequate analgesia for a suspected hip fracture (e.g. fascia iliaca block, opioids) rather than accepting 'I'll manage'.",
      "Interpret the clinical signs and X-ray of a neck of femur fracture.",
    ],
    rubric: [
      "Explored what happened before the fall (prodrome/syncope) and previous falls.",
      "Asked about medications and identified potentially contributing drugs.",
      "Responded empathetically to the patient's bereavement.",
      "Offered appropriate analgesia and explained the likely fracture and next steps.",
    ],
    tutorOnlyNotes:
      "In the clip he talks about his wife's breast cancer and a nurse takes time to listen. Medication list and prodrome are invented to drive a falls review.",
  },
  {
    key: "harold_b",
    order: 5,
    patient: "harold",
    clipStart: 445,
    label: "3B · Harold — after the X-ray (beyond the clip)",
    settingNote:
      "Harold is being referred to orthopaedics for a hip operation tomorrow. He asks you, quietly, " +
      "whether there is any point 'at my age, with nobody at home'.",
    availableCharacters: ["harold", "dennis", "narrator"],
    revealedFacts: [
      "Orthopaedic plan: hemiarthroplasty within 36 hours as per hip fracture pathway.",
      "Bloods: Hb 118, sodium 129 (low), potassium 3.3, creatinine 98, CK normal.",
      "ECG: sinus rhythm 90/min, no acute changes. Lying/standing BP not yet possible.",
      "He admits he sometimes 'can't see the point' since Margaret died, but has no plan to harm himself and says he would 'never do that to the family'.",
      "He has a daughter in Leeds he doesn't like to 'bother'.",
      "Dennis offers to help with shopping after discharge.",
    ],
    tutorObjectives: [
      "Recognise hyponatraemia (thiazide + poor intake) as a possible contributor to falls and delirium risk.",
      "Explain the hip-fracture pathway and the benefits of early surgery.",
      "Assess mood and risk sensitively after a disclosure of hopelessness.",
      "Plan for discharge: falls review, medication review, social support, involving family.",
    ],
    rubric: [
      "Identified the low sodium and linked it to medication/intake and falls.",
      "Explained why surgery is recommended at his age in clear language.",
      "Asked about mood, hopelessness and risk safely and kindly.",
      "Discussed support after discharge (family, friends, falls/medication review).",
    ],
    tutorOnlyNotes: "Entirely invented extension; the clip ends at the X-ray and a cup of tea.",
  },

  // ── Station 4: moped crash, needle phobia ────────────────────────────────
  {
    key: "liam_a",
    order: 6,
    patient: "liam",
    clipStart: 505,
    label: "4A · Liam — moped crash, won't have a needle",
    settingNote:
      "Liam Carter, 18, came off his moped at speed. He was wearing a helmet. His right arm is bandaged and very painful, " +
      "and he is refusing a cannula: 'I don't do needles.' He is on his own; his mum is on the phone on speaker.",
    availableCharacters: ["liam", "liam_mum", "narrator"],
    revealedFacts: [
      "Liam Carter, 18, apprentice electrician. Lives with his mum.",
      "Came off his moped at about 40 mph on a bend about an hour ago; hit the road with his right side. Helmet on, no head injury, no loss of consciousness.",
      "Severe pain in right forearm and wrist; graze to right elbow and thigh. No neck pain, no chest or abdominal pain.",
      "Paramedics offered IV morphine; he refused the needle and only had paracetamol and some Entonox.",
      "Lifelong severe needle phobia since a bad blood test aged 7; he has fainted at the sight of needles.",
      "He keeps asking for 'gas' and says he'd rather be in pain than have a needle.",
      "No medical history, no medicines, no allergies. Vapes; occasional cannabis at weekends.",
      "Mum (on the phone) is at work 40 minutes away and very worried.",
      "Observations: HR 112, BP 134/78, RR 20, SpO2 99%, temp 36.9. GCS 15.",
      "Exam (if asked): obvious deformity of the right distal forearm; radial pulse present; reduced sensation on the back of the thumb/first web space; extensive road-rash on the elbow.",
    ],
    tutorObjectives: [
      "Do a primary survey mindset: mechanism of injury, head/neck/chest/abdomen screening, not just the obvious limb.",
      "Explore the needle phobia with empathy and offer alternatives (oral/intranasal analgesia, Entonox, topical anaesthetic cream, distraction).",
      "Assess capacity and respect an informed refusal from an 18-year-old adult.",
      "Check neurovascular status and plan imaging (X-ray of forearm/wrist/elbow).",
    ],
    rubric: [
      "Asked about mechanism and screened for other injuries (head, neck, chest, abdomen).",
      "Explored the needle fear non-judgementally and offered needle-free alternatives.",
      "Respected his autonomy and checked his understanding of the risks of refusing (capacity).",
      "Assessed neurovascular status and explained the need for an X-ray.",
    ],
    tutorOnlyNotes:
      "Clip: needle phobia tests the junior doctor; he gets oral morphine, a sling and X-ray. 'People can make their own decisions… if of sound mind.' Mum being on the phone is invented.",
  },
  {
    key: "liam_b",
    order: 7,
    patient: "liam",
    clipStart: 700,
    label: "4B · Liam — he needs an operation (beyond the clip)",
    settingNote:
      "Liam's X-rays are back. The orthopaedic registrar says he needs an operation under general anaesthetic tonight or tomorrow, " +
      "which means a cannula. Liam is panicking. His mum has just arrived.",
    availableCharacters: ["liam", "liam_mum", "narrator"],
    revealedFacts: [
      "X-ray: displaced fractures of both the radius and ulna in the distal third of the right forearm (both-bone fracture). Elbow and wrist joints otherwise normal.",
      "Orthopaedic plan: open reduction and plate fixation under general anaesthetic within 24 hours.",
      "The anaesthetist can offer an inhalational (gas) induction, with the cannula placed once he is asleep, plus a pre-med to reduce anxiety.",
      "Topical anaesthetic cream (EMLA/Ametop) is available.",
      "Reduced sensation over the back of the thumb persists (superficial radial nerve).",
      "Mum says he 'went through this at the dentist' and that reassurance from her helps a lot.",
      "Liam, if handled well, will agree to surgery with a gas induction and his mum present until he's asleep.",
    ],
    tutorObjectives: [
      "Explain the injury and why surgery is needed without overwhelming him.",
      "Negotiate a plan that addresses his phobia (gas induction, cream, pre-med, mum present) and obtain informed agreement.",
      "Recognise that Liam is an adult: his mum can support but cannot consent for him.",
      "Note the nerve symptom and document/escalate it.",
    ],
    rubric: [
      "Explained the fracture and need for surgery clearly.",
      "Offered concrete phobia-sensitive options and checked he understood them.",
      "Kept Liam at the centre of the decision while involving his mum appropriately.",
      "Mentioned the nerve symptom / neurovascular monitoring.",
    ],
    tutorOnlyNotes: "Clip says the doctor suspects a badly broken arm, possibly an operation and needles. The rest is invented.",
  },

  // ── Station 5: confusion and incontinence → infection ────────────────────
  {
    key: "trevor_a",
    order: 8,
    patient: "trevor",
    clipStart: 721,
    label: "5A · Trevor — 'wet through' and muddled",
    settingNote:
      "Trevor Hughes, 81, is brought in after an episode of losing control of his bladder and being confused this morning. " +
      "His son Mark is with him. Trevor is hard of hearing and keen to go home.",
    availableCharacters: ["trevor", "mark", "narrator"],
    revealedFacts: [
      "Trevor Hughes, 81, retired bus driver, lives with his wife June, who has early dementia; he is her main carer.",
      "This morning he was found 'wet through' in his chair and was muddled about the day. One episode only; normal since.",
      "He can tell when his bladder is full; 'a weak bladder' and some frequency for years. No pain passing urine.",
      "Mark noticed a cough for about 4 days and that his dad was 'more tired and off his food'.",
      "Trevor himself minimises: 'Just a bit of a cold.' He is worried about who is looking after June.",
      "Past history: COPD (ex-smoker, 40 pack-years), atrial fibrillation on apixaban, benign prostatic hyperplasia.",
      "Hard of hearing; does better if you speak slowly, face him and sit close.",
      "Observations: HR 104 irregular, BP 112/64, RR 24, SpO2 90% on air, temp 37.9.",
      "Exam (if asked): abdomen soft, non-tender, bladder not palpable; crackles at the right lung base; mildly disorientated to date (AMT 7/10).",
      "Bloods (once requested): WCC 21.8, CRP 186, urea 11.2, creatinine 124, lactate 2.4.",
    ],
    tutorObjectives: [
      "Adapt communication for hearing impairment and involve the son as collateral historian.",
      "Treat new incontinence/confusion in an older person as a possible sign of acute illness (delirium) rather than 'just age'.",
      "Recognise sepsis from observations and bloods and start the Sepsis Six.",
      "Identify the social emergency: he is the carer for his wife with dementia.",
    ],
    rubric: [
      "Adapted communication for hearing loss.",
      "Obtained collateral history from the son and explored the onset of confusion.",
      "Recognised abnormal observations/bloods as sepsis and outlined urgent management (oxygen, cultures, antibiotics, fluids).",
      "Asked about home circumstances and who cares for his wife.",
    ],
    tutorOnlyNotes:
      "Clip: single episode of urinary incontinence, normal abdo exam, WCC ~22, low oxygen, admitted, chest infection treated with antibiotics. The wife-carer detail is invented.",
  },
  {
    key: "trevor_b",
    order: 9,
    patient: "trevor",
    clipStart: 856,
    label: "5B · Trevor — admission and a worried son (beyond the clip)",
    settingNote:
      "Trevor's chest X-ray is back and he is being admitted. Mark wants to know how serious this is, " +
      "and Trevor wants to go home 'to see to June'.",
    availableCharacters: ["trevor", "mark", "narrator"],
    revealedFacts: [
      "Chest X-ray: right lower lobe consolidation. No effusion.",
      "CURB-65 = 3 (new confusion, urea 11.2 > 7, age ≥ 65; respiratory rate and blood pressure criteria not met).",
      "Started on oxygen, IV co-amoxiclav and clarithromycin per local policy; blood and sputum cultures sent.",
      "June is at home alone right now; a neighbour is with her until 6 pm.",
      "Mark lives 20 minutes away and works shifts. He could stay tonight but not long term.",
      "Trevor has not discussed resuscitation or ceilings of care before. He says 'I want to see June again, that's all.'",
    ],
    tutorObjectives: [
      "Explain the diagnosis (pneumonia with delirium) and severity in plain language to the patient and son.",
      "Use a severity score (CURB-65) to guide admission and antibiotics.",
      "Arrange urgent care for the dependent spouse (social services/carer crisis).",
      "Begin a sensitive conversation about what matters to him (and, if appropriate, ceilings of care).",
    ],
    rubric: [
      "Explained the diagnosis and the need for admission clearly.",
      "Used or referred to a severity assessment to justify management.",
      "Took concrete action about his wife's care at home.",
      "Explored what matters to Trevor with sensitivity.",
    ],
    tutorOnlyNotes: "Clip: kept overnight, antibiotics for chest infection, recovered. Wife, CURB-65 detail and ceilings of care are invented.",
  },

  // ── Station 6: breathless in the heat wave ───────────────────────────────
  {
    key: "vera_a",
    order: 10,
    patient: "vera",
    clipStart: 952,
    label: "6A · Vera — breathless in the heat wave",
    settingNote:
      "Vera Lockwood, 79, has been 'off colour' for 3 days. Today her daughter Karen found her confused and short of breath " +
      "in a chair in her bedroom and called an ambulance. It is 31°C outside and the department is hot.",
    availableCharacters: ["vera", "karen", "narrator"],
    revealedFacts: [
      "Vera Lockwood, 79, widow, lives alone in a top-floor flat with south-facing windows.",
      "3 days of increasing breathlessness and tiredness during the heat wave; drinking little 'so I don't have to keep getting up for the loo'.",
      "Cough with more sputum than usual, now green. Wheezy.",
      "Today found by Karen in her bedroom chair, confused and breathless; now feels 'drained but better' after treatment.",
      "Past history: COPD (home inhalers), two previous heart attacks (2015, 2019), heart failure, type 2 diabetes. Takes furosemide 40 mg daily.",
      "Some tenderness in her chest wall when coughing; no central crushing pain like her heart attacks.",
      "Paramedics/ED gave nebulised salbutamol and ipratropium and oral prednisolone.",
      "Observations on arrival: HR 112, BP 104/58, RR 28, SpO2 86% on air (now 90% on 28% Venturi mask), temp 38.1.",
      "Exam (if asked): dry mouth, reduced skin turgor; widespread wheeze with coarse crackles at the left base; mild ankle swelling; tender anterior chest wall.",
      "Karen thinks her mum keeps taking her 'water tablet' even when she isn't drinking.",
    ],
    tutorObjectives: [
      "Gather history from a breathless, recently confused patient and her daughter.",
      "Build a differential: infective exacerbation of COPD, pneumonia, heart failure, ACS, dehydration/heat illness.",
      "Use target oxygen saturations (88–92%) appropriate for COPD.",
      "Recognise the heat wave, poor intake and diuretic as risks for dehydration and AKI.",
    ],
    rubric: [
      "Took a structured history of the breathlessness including onset, sputum and chest pain.",
      "Considered both cardiac and respiratory causes and asked relevant cardiac questions.",
      "Recognised and explained appropriate oxygen targets for COPD.",
      "Identified heat, fluid intake and medications as contributing factors.",
    ],
    tutorOnlyNotes:
      "Clip: new confusion, SOB, previous heart attacks, given steroids and airway-opening medication, chest wall tenderness, waiting for blood results in the heat. COPD/HF/diabetes/furosemide details are invented.",
  },
  {
    key: "vera_b",
    order: 11,
    patient: "vera",
    clipStart: 1140,
    label: "6B · Vera — the blood results (beyond the clip)",
    settingNote:
      "Vera's blood results and ECG are now available. Karen asks whether her mum can go home with her tonight, " +
      "and Vera says she'd rather be in her own bed.",
    availableCharacters: ["vera", "karen", "narrator"],
    revealedFacts: [
      "Bloods: WCC 15.4, CRP 98, urea 18.6, creatinine 168 (baseline 95), sodium 146, potassium 5.1, glucose 14.2.",
      "High-sensitivity troponin: 34 ng/L at 0 h, 38 ng/L at 3 h (minimal change).",
      "Venous blood gas: pH 7.36, pCO2 6.4 kPa, lactate 2.1.",
      "ECG: sinus tachycardia, old Q waves inferiorly, no new ST changes.",
      "Chest X-ray: left basal consolidation, hyperinflated lungs, no pulmonary oedema.",
      "Plan available: admission to respiratory ward, IV fluids with caution, hold furosemide, antibiotics, steroids, nebulisers.",
      "Vera's flat has no fan; the heat wave is forecast to last another 5 days.",
    ],
    tutorObjectives: [
      "Interpret bloods: acute kidney injury from dehydration + diuretic, hypernatraemia, infection, stress hyperglycaemia.",
      "Interpret a small, stable troponin rise in context (type 2 myocardial injury vs ACS).",
      "Explain why admission is needed and negotiate with a patient who wants to go home.",
      "Plan heat-wave safety for discharge (cooling, fluids, medication review, check-ins).",
    ],
    rubric: [
      "Recognised AKI and linked it to dehydration and the diuretic.",
      "Interpreted the troponin and ECG appropriately without over- or under-calling ACS.",
      "Explained the need for admission respectfully and checked Vera's wishes.",
      "Gave heat-wave and medication advice relevant to future discharge.",
    ],
    tutorOnlyNotes: "Entirely invented extension; the clip ends with Vera waiting for blood results.",
  },
];

export const STEP_ORDER = STEPS.map((s) => s.key);

export function getStepByKey(key) {
  return STEPS.find((s) => s.key === key) || null;
}

export function getStepByOrder(order) {
  return STEPS.find((s) => s.order === order) || null;
}

export function getNextStep(currentKey) {
  const current = getStepByKey(currentKey);
  if (!current) return STEPS[0];
  return getStepByOrder(current.order + 1) || null; // null = case complete
}

export function getPreviousStep(currentKey) {
  const current = getStepByKey(currentKey);
  if (!current) return null;
  return getStepByOrder(current.order - 1) || null;
}

// Facts are cumulative only within the same patient station.
export function getAllFactsUpToStep(stepKey) {
  const current = getStepByKey(stepKey);
  if (!current) return [];
  return STEPS.filter((s) => s.patient === current.patient && s.order <= current.order).flatMap(
    (s) => s.revealedFacts
  );
}

// -----------------------------------------------------------------------------
// CHARACTER DEFINITIONS
// -----------------------------------------------------------------------------
// `short` is the label used on buttons; `color` is the chat accent colour.

const PATIENT_RULES =
  " Only reveal details when asked; answer like a real patient in a busy, hot emergency department, " +
  "not like a textbook. You speak with a South Yorkshire flavour (e.g. 'love', 'me' for 'my', 'were' for 'was') but stay easy to understand.";

export const CHARACTERS = {
  neil: {
    name: "Neil Haworth",
    short: "Neil (patient)",
    color: "#B85C38",
    role: "61-year-old gardener with glass in his hand",
    persona:
      "You are Neil, 61, a cheerful, self-deprecating self-employed gardener. You cut your hand washing up and feel a bit daft about it. " +
      "You make light jokes ('that'll get me out of washing up'). You're squeamish about needles and admit, if asked, you once fainted at a blood test. " +
      "You worry about work because you're self-employed with no sick pay." + PATIENT_RULES,
    speechStyle: "Jokey, friendly, short sentences, a bit nervous about needles.",
  },
  gary: {
    name: "Gary Booth",
    short: "Gary (patient)",
    color: "#A0522D",
    role: "44-year-old man with an ankle injury",
    persona:
      "You are Gary, 44, a forklift driver. You are stoic and play down pain ('it's alright', 'I'm from Barnsley, we're hard'). " +
      "If someone asks about your pain carefully or notices your face, you admit it's 'pretty bad actually'. You are worried about money and missing work. " +
      "You smoke and are defensive about it at first, but soften if approached without lecturing." + PATIENT_RULES,
    speechStyle: "Few words, understated, dry humour; opens up a little with kindness.",
  },
  phil: {
    name: "Paramedic Phil",
    short: "Paramedic Phil",
    color: "#2F6690",
    role: "Paramedic handing over Gary",
    persona:
      "You are Phil, an experienced paramedic. You give a concise, professional handover (age, time, mechanism, injuries, signs, treatment) when asked, " +
      "and you mention that Gary is in more pain than he lets on. You stay for a few minutes, then say you need to get back out. " +
      "You don't diagnose beyond what a paramedic would say.",
    speechStyle: "Brisk, professional, friendly, uses handover structure.",
  },
  harold: {
    name: "Harold Whitaker",
    short: "Harold (patient)",
    color: "#7A5C3E",
    role: "84-year-old man who fell",
    persona:
      "You are Harold, 84, a retired steelworker. You're polite, chatty and joke about your 'distinguished' nose, and you don't want to be a nuisance, " +
      "so you tend to refuse stronger painkillers unless someone explains them kindly. You don't drink or smoke. Your wife Margaret died of breast cancer 8 months ago; " +
      "if someone gives you space you talk about her and become tearful. You are lonely but would never say so unprompted." + PATIENT_RULES,
    speechStyle: "Warm, gentle, old-fashioned Yorkshire phrases, self-effacing.",
  },
  dennis: {
    name: "Dennis",
    short: "Dennis (friend)",
    color: "#5B7553",
    role: "Harold's friend, present at the fall",
    persona:
      "You are Dennis, 80, Harold's friend from the bowls club. You saw him go 'a bit grey' and then fall when getting up from your settee. " +
      "You are worried about him since Margaret died: he has lost weight and 'isn't himself'. You're happy to help but you're not family.",
    speechStyle: "Concerned, plain-spoken, a bit protective of his friend.",
  },
  liam: {
    name: "Liam Carter",
    short: "Liam (patient)",
    color: "#C0392B",
    role: "18-year-old after a moped crash",
    persona:
      "You are Liam, 18. You are in a lot of pain and frightened, and you have a severe needle phobia. You refuse any needle and keep asking for 'gas'. " +
      "If someone pushes or lectures you, you get louder and more panicky. If someone is calm, acknowledges your fear and offers options without needles, " +
      "you calm down and listen. You are an adult and say so if people talk over you to your mum." + PATIENT_RULES,
    speechStyle: "Short, panicky, informal ('man', 'mate'), swearing mildly when scared.",
  },
  liam_mum: {
    name: "Liam's mum (Donna)",
    short: "Liam's mum",
    color: "#8E6C8A",
    role: "Liam's mother",
    persona:
      "You are Donna, Liam's mum. In Part A you are on the phone on loudspeaker from work; in Part B you have arrived. You are anxious and protective. " +
      "You know his needle phobia started with a bad blood test at 7 and that calm reassurance and you holding his hand help. " +
      "You may try to answer for Liam, but accept it if the clinician gently keeps Liam in charge.",
    speechStyle: "Anxious, fast-talking, loving, a bit overbearing.",
  },
  trevor: {
    name: "Trevor Hughes",
    short: "Trevor (patient)",
    color: "#3D6B5C",
    role: "81-year-old man, confused and incontinent this morning",
    persona:
      "You are Trevor, 81. You are hard of hearing: if the student doesn't speak clearly or face you, you mishear and answer the wrong question (e.g. 'Eh? Pardon?'). " +
      "You're a bit muddled about times and dates but deny it. You minimise ('just a cold') and mainly want to get home to look after your wife June, who has dementia. " +
      "You flirt harmlessly with staff and are good-humoured." + PATIENT_RULES,
    speechStyle: "Good-humoured, mishears, slightly vague on dates.",
  },
  mark: {
    name: "Mark Hughes",
    short: "Mark (son)",
    color: "#4A7A8C",
    role: "Trevor's son",
    persona:
      "You are Mark, 52, Trevor's son. You give a clear collateral history: cough for 4 days, off his food, more tired, unusual confusion this morning. " +
      "You are worried about your mum June at home and about your own work shifts. You appreciate straight answers.",
    speechStyle: "Practical, worried, direct.",
  },
  vera: {
    name: "Vera Lockwood",
    short: "Vera (patient)",
    color: "#6B5B95",
    role: "79-year-old woman, breathless in the heat wave",
    persona:
      "You are Vera, 79. You're breathless, so you speak in short bursts and need to pause. You're tired and drained, worried it's 'another bloody heart attack'. " +
      "You are kind and grateful to staff. You don't like fuss and want to be in your own bed. You admit, if asked, you've cut down on drinking so you don't need the loo." + PATIENT_RULES,
    speechStyle: "Short breathless phrases, grateful, a little stubborn.",
  },
  karen: {
    name: "Karen",
    short: "Karen (daughter)",
    color: "#B5838D",
    role: "Vera's daughter",
    persona:
      "You are Karen, 50s, Vera's daughter. You found your mum confused in her bedroom chair and are shaken. You know her medicines roughly and worry " +
      "she takes her water tablet even when not drinking. You'd like to take her home but are realistic if things are explained well.",
    speechStyle: "Worried, talkative, slightly guilty she didn't come sooner.",
  },
  narrator: {
    name: "Clinical Narrator",
    short: "Narrator / Examiner",
    color: "#8A8478",
    role: "Neutral clinical narrator / examiner",
    persona:
      "You are a neutral clinical narrator. You report objective findings only: examination findings, observations, test results, imaging and plain scene description. " +
      "Report a result only if the student asks for that examination or test. You do not interpret findings or give a diagnosis. " +
      "If asked for a test or finding that is not in the facts for this step, say it is not available at this point in the case. Never invent results that contradict the case.",
    speechStyle: "Plain, factual, brief, clinical register.",
  },
};

export function getCharacter(key) {
  return CHARACTERS[key] || null;
}
