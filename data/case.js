// =============================================================================
// CASE DATA: "Matters of the Heart" — Cardiovascular PBL (Module 2.01)
// Built from:
//   - "2.01 Matters of the heart" case scenario (PDF): Dr Abira Dhar (GP),
//     Ngozi Achebe (angina), Jack Matthews (post-MI), Aaron Beesley (medical
//     student), Kostas Vasiliou (PhD researcher).
//   - Video "cardiac arrest 4" (documentary footage of a resus team managing an
//     out-of-hospital cardiac arrest). The people in the video are real, so the
//     staff use the real names heard in the video (Dr K, Hannah Ryan, Dr Chris Young,
//     Rich, Rachel, Nick; Dr Humphrey and Gary the cyclist). The resus patient, her husband and the paramedic are not
//     named in the video, so their names are invented.
//
// Part B of each station, and the whole resus patient story, extend beyond the
// source material. The tutor should check this content before use.
// =============================================================================
//
// This file is the single source of truth for:
//   1) What information exists at each step ("ground truth" facts)
//   2) What each simulated character is allowed to reveal at each step
//   3) Tutor objectives & rubric per step, used for LLM-suggested scoring
//
// Each step belongs to one station (`patient`). Facts are cumulative only
// WITHIN a station, so characters never leak another station's details.
// `clipStart` (seconds) marks the matching scene in the video, shown to the
// student as a timestamp for the tutor to play in class.

export const CASE_META = {
  id: "matters-of-the-heart",
  title: "Matters of the Heart",
  subtitle: "PBL Scenario — Module 2.01: Coronary Heart Disease, Cardiac Arrest & Heart Failure",
  objectives: [
    "Distinguish angina from other causes of chest pain by history, and explain its pathophysiology (atherosclerosis) and treatment.",
    "Describe modifiable and non-modifiable risk factors for coronary heart disease, and why CHD is more common in poorer urban areas.",
    "Outline the Advanced Life Support algorithm, the reversible causes of cardiac arrest (4 Hs and 4 Ts) and team decision-making about stopping resuscitation.",
    "Explain the benefits of cardiac rehabilitation after myocardial infarction, including the psychological component.",
    "Explain the pathophysiology, investigation and treatment of heart failure using Starling's law, and examine the cardiovascular system.",
    "Compare epidemiological study designs (cohort, case-control, cross-sectional, RCT, qualitative) and their outputs.",
    "Reflect on the ethics of students learning practical skills on real patients, and of recruiting patients for research.",
  ],
  background:
    "You are a medical student on placement with Dr Abira Dhar, a GP in an inner-city practice, with a shift in the " +
    "Emergency Department along the way. You will meet patients across the course of coronary heart " +
    "disease: a woman with new chest pain, a woman brought in in cardiac arrest, a cyclist after a crash, a man recovering from a heart attack, " +
    "and a researcher asking why heart disease is more common in poorer areas. The resus staff are named as in the video.",
};

// -----------------------------------------------------------------------------
// STEP DEFINITIONS
// -----------------------------------------------------------------------------

export const STEPS = [
  // ── Station 1: Ngozi Achebe — "heartburn" ────────────────────────────────
  {
    key: "ngozi_a",
    order: 0,
    patient: "ngozi",
    label: "1A · Ngozi — 'heartburn' at the GP",
    settingNote:
      "Monday morning at Dr Dhar's GP practice. Ngozi Achebe, 55, has come in complaining of 'heartburn'. " +
      "Dr Dhar asks you to take the history while she listens.",
    availableCharacters: ["ngozi", "narrator"],
    revealedFacts: [
      "Ngozi Achebe, 55, works as a school administrator; married, two adult children.",
      "Today's episode: central chest 'tightness/burning' that came on while running for the bus, spread a little to her throat and left arm, and settled within about 5 minutes once she sat down on the bus.",
      "Antacids 'don't work at all'.",
      "On reflection she has had 3–4 similar episodes in the last two months, always when hurrying or climbing the stairs at work, never at rest.",
      "No pain lying flat or after meals; no acid taste; no cough or fever; not breathless at rest; no palpitations or fainting.",
      "Risk factors: hypertension (on amlodipine, often forgets it), BMI 31, ex-smoker (stopped 10 years ago, 20 pack-years), father died of a heart attack aged 60. Never had her cholesterol checked. Not diabetic as far as she knows.",
      "Diet: busy, eats lots of takeaway and fried food at work; little exercise.",
      "Medications: amlodipine 5 mg. No allergies. Post-menopausal.",
      "Observations (if asked): pulse 84 regular, BP 158/94, SpO2 98%, BMI 31.",
      "Examination (if asked): heart sounds normal, no murmurs, chest clear, no ankle swelling, epigastrium not tender.",
      "Resting ECG in surgery (if asked): sinus rhythm, no acute changes.",
    ],
    tutorObjectives: [
      "Take a structured chest-pain history (SOCRATES): site, onset, character, radiation, exacerbating/relieving factors, timing.",
      "Recognise the pattern of stable angina (exertional, relieved by rest, not relieved by antacids) and distinguish it from reflux.",
      "Take a cardiovascular risk-factor history: smoking, BP, lipids, diabetes, weight, family history, diet and exercise.",
      "Screen for red flags of acute coronary syndrome (pain at rest, prolonged pain, sweating, breathlessness).",
    ],
    rubric: [
      "Characterised the pain fully (site, radiation, trigger, duration, what relieves it).",
      "Identified that exertion brings it on and rest relieves it, and that antacids don't help.",
      "Asked about cardiovascular risk factors including family history.",
      "Screened for features of unstable angina / acute coronary syndrome.",
    ],
    tutorOnlyNotes:
      "Source: PDF. Expect students to propose angina vs GORD vs musculoskeletal pain. Good point to discuss the pathophysiology of atheroma and why demand ischaemia causes exertional pain. Most history details beyond the PDF are invented.",
  },
  {
    key: "ngozi_b",
    order: 1,
    patient: "ngozi",
    label: "1B · Ngozi — explaining angina, and a blood test",
    settingNote:
      "Dr Dhar thinks Ngozi has angina. She asks you to explain the diagnosis and the treatment plan to Ngozi. " +
      "Blood tests for cholesterol and HDL are needed — and you'd like to take the blood yourself, although you have only practised in the clinical skills lab.",
    availableCharacters: ["ngozi", "dr_dhar", "narrator"],
    revealedFacts: [
      "Plan agreed by Dr Dhar: bisoprolol 2.5 mg daily to prevent symptoms, GTN spray under the tongue for attacks, aspirin 75 mg daily, and referral to the rapid-access chest pain clinic for further investigation (e.g. CT coronary angiography).",
      "Lifestyle advice: diet, weight, regular activity, alcohol within limits, taking her BP tablets regularly.",
      "Blood tests needed: total cholesterol, HDL, HbA1c, kidney function, full blood count.",
      "Ngozi is worried: 'My father died of his heart at 60 — am I going to have a heart attack?'",
      "She is not sure about a student taking her blood: 'Have you done this before?' She has small, difficult veins and has needed two attempts at hospital before.",
      "If the student is honest about their inexperience and explains that Dr Dhar will supervise and take over after one attempt, Ngozi agrees.",
      "Blood results (later): total cholesterol 6.8 mmol/L, HDL 0.9 mmol/L, HbA1c 44 mmol/mol, eGFR 78. QRISK3 about 18%.",
    ],
    tutorObjectives: [
      "Explain angina and atherosclerosis in plain language, checking understanding.",
      "Explain each medicine's purpose (symptom prevention, rescue GTN, aspirin for secondary prevention) and how to use GTN, including when to call 999.",
      "Give personalised, achievable lifestyle advice.",
      "Obtain valid consent as a student: be honest about inexperience, offer the right to refuse, agree a limit on attempts.",
    ],
    rubric: [
      "Explained angina clearly without jargon and checked understanding.",
      "Explained the medicines, including GTN use and when to call an ambulance.",
      "Responded to her fear about her father's death with empathy.",
      "Asked consent for the blood test honestly, stating student status and inexperience, and respected her choice.",
    ],
    tutorOnlyNotes:
      "Source: PDF (Aaron's venepuncture). Use this for the ethics discussion: patient interest vs students' need to learn, and supervision. Blood results and QRISK are invented.",
  },

  // ── Station 2: Resus — out-of-hospital cardiac arrest (from the video) ───
  {
    key: "resus_a",
    order: 2,
    patient: "resus",
    clipStart: 0,
    label: "2A · Resus — cardiac arrest handover",
    settingNote:
      "Your placement includes a shift in the Emergency Department. The resus bay is ready: the ambulance crew wheel in a woman in her sixties " +
      "who has had a cardiac arrest. The team are about to confirm the arrest and take the handover. You are part of the team.",
    availableCharacters: ["paramedic", "resus_nurse", "narrator"],
    revealedFacts: [
      "Patient: Linda Ward, 64. Found collapsed at home by a neighbour; time she was last seen well is unknown.",
      "Paramedic handover: she arrested on route for about 3 minutes, had return of spontaneous circulation (ROSC) for about 5 minutes, then arrested again until arrival.",
      "Treatment so far: 4 doses of adrenaline 1 mg, 250 ml fluid. The only access is an intraosseous (IO) needle in the left shin. She has been intubated by the crew.",
      "Collective downtime since the crew arrived: about 1 hour. She was warm, with no rigor mortis.",
      "Team (as in the video): Dr K leads the resuscitation; Hannah Ryan is the lead nurse in resus; Nick is asked to find a vein for IV access; Rachel and Rich are part of the team doing CPR and checks.",
      "On arrival a pause for a pulse check: a slow, weak central pulse is present. A 12-lead ECG is requested.",
      "Shortly afterwards she loses her pulse again and CPR is restarted. Rhythm checks are every 2 minutes.",
      "Neighbour reports (via paramedic): she lives with her husband, who is on his way; she 'had a bad heart' and kidney problems; the crew brought her medication bag (ramipril, spironolactone, bisoprolol, furosemide, atorvastatin).",
      "Narrator results (if asked): ECG during the brief ROSC shows a very slow, broad-complex rhythm (~36/min) with peaked T waves; between pulses the monitor shows a non-shockable rhythm (PEA/asystole).",
    ],
    tutorObjectives: [
      "Receive a structured paramedic handover (e.g. ATMIST) and summarise it to the team.",
      "Apply the ALS algorithm: high-quality CPR, rhythm checks every 2 minutes, shockable vs non-shockable pathway, adrenaline every 3–5 minutes, securing IV access.",
      "Recognise the importance of team roles and closed-loop communication.",
      "Start thinking about the underlying cause from the history (medications, kidney disease).",
    ],
    rubric: [
      "Elicited the key handover facts: timings, ROSC episodes, drugs given, access, downtime.",
      "Described or directed correct ALS steps (CPR quality, rhythm checks, adrenaline timing, access).",
      "Used clear, closed-loop communication with team members.",
      "Asked about history/medications relevant to possible reversible causes.",
    ],
    tutorOnlyNotes:
      "Video 0:00–2:05: handover (arrested on route 3 min, ROSC 5 min, re-arrest; 4 adrenaline; 250 ml fluid; IO left shin; downtime ~1 h; warm, no rigor), weak pulse, then loses pulse again. Patient name and medication history are invented.",
  },
  {
    key: "resus_b",
    order: 3,
    patient: "resus",
    clipStart: 125,
    label: "2B · Resus — CPR continues: looking for the cause",
    settingNote:
      "Linda has lost her pulse again and CPR is under way in Barnsley Hospital's resus room. She is on a ventilator. " +
      "Dr K is leading the team and Hannah Ryan is the lead nurse. Rhythm checks are every 2 minutes and the first blood gas is back.",
    availableCharacters: ["dr_k", "resus_nurse", "narrator"],
    revealedFacts: [
      "Dr K is leading the resuscitation; Hannah Ryan is the lead nurse in resus and keeps time for rhythm checks ('30 seconds away from rhythm check').",
      "Blood gas: pH < 6.8, lactate 9.5 mmol/L, potassium 8.1 mmol/L, glucose 6.2, haemoglobin 118.",
      "Dr K reminds the team there are eight reversible causes of cardiac arrest (4 Hs and 4 Ts) and that if you don't treat the underlying cause you can't get the heart restarted, or it won't stay beating.",
      "Echo (point-of-care, if asked): very poor cardiac activity, no pericardial effusion, right ventricle not dilated.",
      "No signs of tension pneumothorax; temperature 36.1; no evidence of overdose; airway secured, oxygen saturations adequate on the ventilator.",
      "Rhythm checks show a non-shockable rhythm; at one check there is a weak pulse again, which is then lost.",
      "Treatment for hyperkalaemia can be started if the team asks for it: calcium chloride, sodium bicarbonate, insulin with 50 ml of 50% glucose.",
    ],
    tutorObjectives: [
      "Keep high-quality CPR going with 2-minute rhythm checks and timely adrenaline.",
      "Systematically review the 4 Hs and 4 Ts (hypoxia, hypovolaemia, hypo/hyperkalaemia/metabolic, hypothermia; thrombosis, tamponade, toxins, tension pneumothorax).",
      "Interpret the blood gas and link hyperkalaemia to ACE inhibitor + spironolactone + dehydration + CKD.",
      "Start treatment for hyperkalaemia in cardiac arrest.",
    ],
    rubric: [
      "Maintained the ALS cycle (CPR, rhythm checks, adrenaline).",
      "Worked through the reversible causes systematically.",
      "Interpreted the gas and identified hyperkalaemia and severe acidosis.",
      "Suggested correct treatment for hyperkalaemia in arrest.",
    ],
    tutorOnlyNotes:
      "Video ~2:05–4:00: 'in Barnsley Hospital's resus the team are desperately working on a patient whose heart has stopped beating'; life support machine; Dr K leading; pH < 6.8, lactate 9.5; Hannah Ryan lead nurse; 30 seconds to rhythm check; 'eight reversible causes'; weak pulse. The K+ value and echo/other findings are invented.",
  },

  // ── Station 3: Gary — the cyclist (from the video) ──────────────────────
  {
    key: "gary_a",
    order: 4,
    patient: "gary",
    clipStart: 240,
    label: "3A · Gary — cyclist with a chin injury",
    settingNote:
      "Still in the Emergency Department, and the department is under pressure: staff numbers are depleted and there are no male surgical beds. " +
      "Dr Humphrey, a keen cyclist himself, picks up his next patient: Gary, who has come in after a bike crash. Dr Humphrey asks you to take the history with him.",
    availableCharacters: ["gary", "dr_humphrey", "narrator"],
    revealedFacts: [
      "Gary, 61, a keen road cyclist ('biking fanatic').",
      "Today he was riding down a very, very steep hill with a bend at the bottom. Knowing he wasn't going to make the bend, he took a track instead and a sort of metal barrier/gate took his chin out. He stayed on the bike and did not come off.",
      "He did not hit his head on the ground; helmet on; no loss of consciousness; remembers everything; no neck pain; no headache, vomiting or visual problems.",
      "Injuries: laceration under the chin with road grit in it; a front tooth chipped and slightly loose; swollen, split lower lip. He also wrecked a wheel: 'that's got a lot of damage — oh, that hurts.'",
      "Worst previous injury: fractured neck of femur in Italy while doing the Milan–San Remo Gran Fondo; he fell off, was in hospital in Italy and had an operation just before Christmas. He also fractured his hip socket, his sit bone and part of his pelvis.",
      "He has 'a season ticket to the physio department' and knows all the physios by their first name.",
      "He jokes that he has been advised to use tricycles, wear hip protectors and take up tiddlywinks.",
      "Medications: none regularly. No blood thinners. No allergies. Tetanus: not sure when he last had a booster.",
      "Observations (if asked): HR 78, BP 136/82, RR 14, SpO2 98%, GCS 15.",
      "Examination (if asked): 3 cm full-thickness chin laceration contaminated with grit, edges clean, no bone visible; no mandible tenderness, normal bite and mouth opening; upper left central incisor chipped and slightly mobile; lower lip laceration not crossing the vermilion border; no cervical spine tenderness; neurological exam normal.",
    ],
    tutorObjectives: [
      "Take a mechanism-of-injury history and screen for head, neck and other injuries.",
      "Assess a facial laceration and dental injury: contamination, depth, mandible fracture, tetanus status.",
      "Plan wound care: irrigation, removing grit, suturing under local anaesthetic, dental follow-up.",
      "Build rapport (the 'banter') while keeping the history structured.",
    ],
    rubric: [
      "Clarified the mechanism and screened for head/neck injury.",
      "Asked about tetanus, anticoagulants and allergies.",
      "Examined/asked about the wound, teeth, lip and jaw.",
      "Explained the plan (clean, stitches, dentist) clearly.",
    ],
    tutorOnlyNotes:
      "Video ~4:00–4:45 department pressure (major trauma call, printer won't print, depleted staffing, no male surgical beds, patients waiting); ~4:45–6:59: Dr Humphrey 'could smell a cyclist'; Gary overshot a bend on a steep hill, a metal barrier took his chin out; stayed on the bike; damaged wheel; previous fractured neck of femur in Italy (Milan–San Remo Gran Fondo), hip socket, sit bone and pelvis fractures; 'season ticket to physio'; advised tricycles, hip protectors, tiddlywinks; needs stitches, dentist for teeth, lip left alone, clean out the grit. Also staff shortages and no male surgical beds. Age, vitals and exam details are invented.",
  },
  {
    key: "gary_b",
    order: 5,
    patient: "gary",
    clipStart: 400,
    label: "3B · Gary — stitches, and why do his bones keep breaking?",
    settingNote:
      "Gary's chin has been cleaned and stitched. Before he goes, Dr Humphrey wonders aloud why a fit 61-year-old has had a hip fracture, " +
      "a pelvic fracture and now another crash — and asks you to look into it with Gary.",
    availableCharacters: ["gary", "dr_humphrey", "narrator"],
    revealedFacts: [
      "Wound repaired with 5 sutures after irrigation; tetanus booster given; advised to see his dentist within 24–48 hours about the loose tooth; lip left to heal.",
      "Gary rides 300–400 km a week and has done so for 20 years; very low body fat; little weight-bearing exercise or resistance training.",
      "Diet: eats 'mostly energy gels and pasta'; little dairy; he has never had a bone density scan.",
      "Smoking: never. Alcohol: 2–3 pints at weekends. Father had a hip fracture in his 70s.",
      "He wants to know when he can ride again and whether he should 'just give up cycling'.",
      "If asked, Dr Humphrey suggests a FRAX assessment and DEXA scan through the GP, vitamin D and calcium check, and adding resistance/impact exercise.",
      "Department pressure: Dr Humphrey has three more patients waiting and no beds upstairs, so Gary needs to be discharged safely with clear advice.",
    ],
    tutorObjectives: [
      "Give safe discharge advice for a sutured facial wound (wound care, suture removal at ~5 days for the face, signs of infection, head-injury advice).",
      "Recognise that a low-to-moderate energy hip/pelvic fracture in a man in his 50s–60s should prompt assessment for osteoporosis.",
      "Know that endurance cycling is non-weight-bearing and may be associated with low bone density; outline FRAX, DEXA and lifestyle measures.",
      "Communicate under time pressure without losing empathy; respect the patient's goals (keeping cycling).",
    ],
    rubric: [
      "Gave clear wound and head-injury safety-netting advice, including dental follow-up.",
      "Linked his previous fractures to possible low bone density.",
      "Suggested appropriate bone-health assessment (FRAX/DEXA, vitamin D, GP follow-up).",
      "Respected his wish to keep cycling and gave practical advice.",
    ],
    tutorOnlyNotes: "Entirely invented extension; the video ends Gary's story with stitches, a dentist referral and cleaning the grit out.",
  },

  // ── Station 4: Back in resus — the decision to stop (from the video) ───
  {
    key: "resus_c",
    order: 6,
    patient: "resus",
    clipStart: 419,
    label: "4 · Resus — 30 minutes on: the decision to stop",
    settingNote:
      "Back in resus. For 30 minutes the team have been fighting to save Linda's life. They have kept her alive only through life support. " +
      "Because of how serious her condition is, the consultant, Dr Chris Young, has come to help. The team must decide whether there is anything else reversible — or whether to stop. " +
      "Her husband, Michael, has just arrived in the relatives' room.",
    availableCharacters: ["consultant", "dr_k", "resus_nurse", "husband", "narrator"],
    revealedFacts: [
      "Total downtime is at least an hour, plus an unknown period of time before she was last seen well.",
      "Dr Chris Young's recap: she has had sodium bicarbonate (the recommended dose), calcium chloride, another dose of adrenaline, insulin with 50 ml of 50% glucose.",
      "Dr Chris Young: the only correctable thing he can see is the potassium, which has been treated; he does not think there is anything else reversible.",
      "Despite treatment, the rhythm remains a very slow broad-complex rhythm (QRS very wide, about 36/min) with no effective output.",
      "Dr Chris Young asks every member of the team, however junior or senior, whether they are happy with the plan: if she arrests again, they will not continue. It is a team-led decision.",
      "With all medical options exhausted, the team must decide whether to switch off her life support.",
      "Husband Michael, 66: she had heart failure after a heart attack 4 years ago and chronic kidney disease; she had been 'more tired' this week and had diarrhoea and vomiting for 2 days but kept taking all her tablets. He does not yet know how serious things are.",
      "Outcome (if the team agrees): life support is stopped and Linda is pronounced dead. The death is referred to the coroner because the cause is not yet certain.",
    ],
    tutorObjectives: [
      "Take part in a team-led decision to stop resuscitation, contributing a view and recognising futility.",
      "Understand that recognising when not to do things is as important as knowing when to do them.",
      "Begin to break bad news to a relative using a structured approach (e.g. SPIKES), with honesty and compassion.",
      "Know what happens after a death in the ED (verification, coroner referral, support for family and staff).",
    ],
    rubric: [
      "Summarised the treatment given and the lack of other reversible causes.",
      "Gave and justified a view in the team decision about stopping.",
      "Spoke to the husband with empathy, a warning shot, clear language and space for questions.",
      "Mentioned next steps after death (coroner, family support, team debrief).",
    ],
    tutorOnlyNotes:
      "Video ~6:59–9:55 (after the cyclist): 'for 30 minutes the team have been fighting to save the life of a woman suffering a cardiac arrest'; kept alive only through life support; downtime of an hour plus an unknown period; consultant Dr Chris Young comes to assist and recaps bicarbonate, calcium chloride, adrenaline, insulin/dextrose with 50 ml 50% glucose; 'the only thing I can see that's correctable is the potassium'; 'is everyone happy with that'; team-led decision regardless of seniority; QRS wide and slow (~36); decision whether to switch off life support; 'almost as important recognising when not to do things as when to do things'. The husband and coroner details are invented.",
  },

  // ── Station 5: Jack Matthews — after his heart attack ────────────────────
  {
    key: "jack_a",
    order: 7,
    patient: "jack",
    label: "5A · Jack — first visit after his heart attack",
    settingNote:
      "Back at the GP practice. Jack Matthews, 58, is on Dr Dhar's list for the first time since he was discharged after a heart attack. " +
      "He looks flat and tired. Dr Dhar asks you to start the consultation.",
    availableCharacters: ["jack", "narrator"],
    revealedFacts: [
      "Jack Matthews, 58, former plasterer; had to stop work because of worsening angina. Lives alone in a council flat; divorced; one daughter he rarely sees, and a grandson he adores.",
      "Heart attack 4 weeks ago: walking home from the shops he got chest pain like his angina, but sitting down and his GTN spray did not help and it became excruciating. A passer-by called an ambulance when she saw him slumped on the pavement, breathless, pale and sweaty.",
      "In A&E an ECG and troponin confirmed a myocardial infarction; he had a stent ('they put a tube in through my wrist') and was in hospital 4 days.",
      "Discharge medicines: aspirin, ticagrelor, atorvastatin 80 mg, bisoprolol, ramipril, GTN spray. He admits he sometimes misses doses.",
      "Still smokes 15–20 a day; has tried to stop several times. 'It's the only thing I've got left.'",
      "Diet: says it's impossible to eat healthily on benefits — carrots might be cheap, but the tasty fruit (pineapples, mangoes, grapes, berries) costs a fortune.",
      "Mood: low most days, poor sleep, little enjoyment, worries about money; feels useless since he can't work. No thoughts of ending his life if asked, but 'some days I wonder what the point is'.",
      "Since discharge: gets breathless walking up the two flights to his flat, and his ankles swell by the evening. He has to sleep on 3 pillows.",
      "He threw away the cardiac rehabilitation letter: 'Exercise classes aren't for the likes of me.'",
    ],
    tutorObjectives: [
      "Take a post-MI history: symptoms, medication understanding and adherence, risk factors.",
      "Recognise and explore low mood after MI (screen for depression, e.g. PHQ-2/PHQ-9) and ask about suicidal thoughts safely.",
      "Explore the social determinants of his health (income, food, housing, isolation) without judgement.",
      "Notice symptoms suggesting heart failure (exertional breathlessness, orthopnoea, ankle swelling).",
    ],
    rubric: [
      "Explored what happened during the MI and his understanding of his medicines.",
      "Asked about mood and screened for depression and risk sensitively.",
      "Explored smoking, diet and finances in a non-judgemental way.",
      "Identified and asked about symptoms of possible heart failure.",
    ],
    tutorOnlyNotes:
      "Source: PDF (Jack's story). The stent, discharge meds, mood details and heart-failure symptoms are invented to set up 3B.",
  },
  {
    key: "jack_b",
    order: 8,
    patient: "jack",
    label: "5B · Jack — checking for heart failure, and cardiac rehab",
    settingNote:
      "Dr Dhar wants to exclude heart failure. She asks you to gain Jack's consent and examine his cardiovascular system, " +
      "showing where to listen for the aortic, pulmonary, tricuspid and mitral valves — and then to try to persuade him to give cardiac rehab a go.",
    availableCharacters: ["jack", "dr_dhar", "narrator"],
    revealedFacts: [
      "Examination (report only what the student examines): pulse 92 regular; BP 128/82; JVP raised 4 cm; displaced apex beat (6th intercostal space, anterior axillary line); third heart sound; fine bibasal crackles; pitting oedema to mid-shin.",
      "Auscultation sites: aortic — 2nd right intercostal space at the sternal edge; pulmonary — 2nd left intercostal space at the sternal edge; tricuspid — 4th/5th left intercostal space at the lower left sternal edge; mitral — 5th intercostal space, mid-clavicular line (apex).",
      "Investigations Dr Dhar can arrange: NT-proBNP (result later: 2,400 ng/L), ECG (old anterior Q waves), referral for echocardiogram (later: ejection fraction 35%).",
      "Cardiac rehab programme: 8 weeks of supervised exercise, education about heart disease and medicines, smoking cessation support, and psychological support for depression and anxiety. Free, with bus fare reimbursed.",
      "If the student listens, addresses his concerns (cost, embarrassment, 'not for people like me') and links rehab to his goals (getting back to some work, playing with his grandson), Jack agrees to go to one session.",
    ],
    tutorObjectives: [
      "Gain consent before examination and perform/describe a cardiovascular examination including valve auscultation areas.",
      "Recognise signs of heart failure and plan investigations (NT-proBNP, echo).",
      "Explain the evidence for cardiac rehabilitation (reduced re-infarction and mortality) in plain language.",
      "Use a motivational, patient-centred approach to behaviour change (rehab, smoking).",
    ],
    rubric: [
      "Asked for consent before examining.",
      "Correctly described the four auscultation areas and recognised signs of heart failure.",
      "Planned appropriate investigations for heart failure.",
      "Encouraged cardiac rehab using his own goals and concerns rather than lecturing.",
    ],
    tutorOnlyNotes:
      "Source: PDF (examination, auscultation areas, cardiac rehab with psychological component). Exam findings and results are invented; they set up the Starling's law discussion in 6B.",
  },

  // ── Station 6: Kostas Vasiliou and Dr Dhar — research and reflection ─────
  {
    key: "kostas_a",
    order: 9,
    patient: "kostas",
    label: "6A · Kostas — researching heart disease and poverty",
    settingNote:
      "Kostas Vasiliou, a PhD researcher, is meeting Dr Dhar to ask whether he can recruit patients from the practice for a qualitative study " +
      "on why coronary heart disease is more common in poorer urban areas. Dr Dhar invites you to join and asks you to question him about his study.",
    availableCharacters: ["kostas", "dr_dhar"],
    revealedFacts: [
      "Kostas's question: why does CHD prevalence remain higher in poorer urban areas than in affluent rural areas, even though incidence has fallen (probably helped by measures such as the ban on smoking in public places)?",
      "He knows a lot about risk factors from long-term cohort studies (e.g. Framingham, Whitehall), but thinks the 'why' questions need qualitative methods: semi-structured interviews about daily life, food, work, stress and access to care.",
      "Recruitment difficulty: people at the food bank where he volunteers are keen but often unsure of their own diagnosis, so he wants to recruit via GP practices.",
      "Proposed recruitment: a poster in the waiting room and GPs handing information leaflets to suitable patients; patients then contact him directly.",
      "He has ethics approval from a university ethics committee; consent is written, with the right to withdraw; interviews are recorded and anonymised.",
      "He has not thought much about patients feeling pressured because their own GP hands them the leaflet.",
    ],
    tutorObjectives: [
      "Explain the difference between incidence and prevalence.",
      "Compare study designs: cohort, case-control, cross-sectional, RCT, qualitative; their strengths, weaknesses and outputs (relative risk, odds ratio, prevalence, themes).",
      "Discuss social determinants of health and the inverse care law in CHD.",
      "Identify ethical issues in recruiting patients via their GP (consent, coercion, confidentiality, selection bias).",
    ],
    rubric: [
      "Asked about or explained incidence vs prevalence correctly.",
      "Discussed why a qualitative design suits his question and what other designs would add.",
      "Explored social determinants of CHD in poorer areas.",
      "Raised ethical/recruitment issues such as consent, pressure from the GP and selection bias.",
    ],
    tutorOnlyNotes:
      "Source: PDF (opening paragraph). Ethics-approval details and the coercion point are invented prompts for discussion.",
  },
  {
    key: "kostas_b",
    order: 10,
    patient: "kostas",
    label: "6B · Debrief with Dr Dhar — Starling's law and study designs",
    settingNote:
      "End of the day. Dr Dhar asks you to explain the pathophysiology, investigation and treatment of heart failure using Starling's law — " +
      "Jack's case in mind — and how the evidence for cardiac rehab was produced. She also asks how you felt about the blood test and the resus room.",
    availableCharacters: ["dr_dhar"],
    revealedFacts: [
      "Dr Dhar knows the answers but will not lecture: she asks probing questions and gives hints, praising correct reasoning and correcting misconceptions gently.",
      "Key points she is listening for: Starling's law (stroke volume rises with end-diastolic volume/preload up to a point); after MI the damaged ventricle works on a flatter curve, so higher filling pressures cause congestion (raised JVP, oedema, crackles) without a matching rise in output.",
      "Treatment logic: diuretics reduce preload (symptoms); ACE inhibitors/ARNI, beta-blockers, MRAs and SGLT2 inhibitors improve prognosis; plus cardiac rehab.",
      "Evidence: cardiac rehab benefits come from cohort studies and RCTs/meta-analyses; outputs such as relative risk and hazard ratios.",
      "On the venepuncture: she now feels she should have discussed it with Ngozi first and agreed a limit on attempts; she asks the student what they think.",
      "On resus: she asks how the student felt about the decision to stop, and reminds them about debriefs and support.",
    ],
    tutorObjectives: [
      "Explain heart failure using the Frank–Starling curve and link signs to pathophysiology.",
      "Outline investigations (NT-proBNP, echo, ECG, CXR) and treatment (symptomatic vs prognostic).",
      "Link study designs to the evidence base for treatments such as cardiac rehab.",
      "Reflect on professionalism: learning on real patients, consent, and coping after a death in resus.",
    ],
    rubric: [
      "Explained Starling's law and applied it to heart failure after MI.",
      "Outlined investigations and the rationale for treatment.",
      "Linked study designs/outputs to clinical evidence.",
      "Reflected honestly on the consent and resus experiences.",
    ],
    tutorOnlyNotes:
      "Source: PDF (final paragraph: Starling's law; Dr Dhar refreshing her knowledge of study designs). Reflection prompts are invented.",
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

// Facts are cumulative only within the same station.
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
// Labels/colours are mirrored in lib/types.ts (CHARACTER_LABELS / CHARACTER_COLORS).

const PATIENT_RULES =
  " Only reveal details when asked; answer like a real patient, not like a textbook. Use everyday words, not medical terms.";

export const CHARACTERS = {
  ngozi: {
    name: "Ngozi Achebe",
    role: "55-year-old woman with chest pain she calls 'heartburn'",
    persona:
      "You are Ngozi, 55, a busy, articulate school administrator. You came about 'heartburn' and are a little impatient — you assume it's indigestion. " +
      "When asked carefully you describe the episodes clearly. You become anxious if heart problems are mentioned because your father died of a heart attack at 60. " +
      "You are polite but direct, and you want honest answers, including about whether a student is experienced enough to take your blood." + PATIENT_RULES,
    speechStyle: "Brisk, articulate, warm once reassured; anxious about her heart.",
  },
  dr_dhar: {
    name: "Dr Abira Dhar",
    role: "GP and the student's clinical supervisor",
    persona:
      "You are Dr Abira Dhar, an experienced, kind inner-city GP supervising a medical student. You do not take over the consultation; you prompt, " +
      "ask Socratic questions, give small hints when the student is stuck, and step in only for safety (e.g. after a failed blood test attempt). " +
      "You care about health inequalities and professionalism, and you are honest when you have second thoughts about your own decisions.",
    speechStyle: "Calm, encouraging, Socratic; short prompts rather than lectures.",
  },
  paramedic: {
    name: "Paramedic Sam",
    role: "Paramedic handing over a cardiac arrest",
    persona:
      "You are Sam, a paramedic who has just brought in a woman in cardiac arrest. You give a clear, time-ordered handover when the team is ready " +
      "(ATMIST style), answer questions precisely, and say plainly what you don't know (e.g. how long she was down before being found).",
    speechStyle: "Clear, concise, professional; uses times and numbers.",
  },
  resus_nurse: {
    name: "Hannah Ryan (resus lead nurse)",
    role: "Lead nurse in the resuscitation room",
    persona:
      "You are Hannah Ryan, the experienced lead nurse in resus. You keep time ('30 seconds to rhythm check'), confirm drugs given with closed-loop " +
      "communication, prompt about the next adrenaline dose, and check that everyone is okay. You do what the team leader asks if it is safe.",
    speechStyle: "Calm, efficient, time-focused, supportive.",
  },
  dr_k: {
    name: "Dr K (resus team leader)",
    role: "Emergency department doctor leading the resuscitation",
    persona:
      "You are Dr K, the doctor leading the resuscitation team. You run the ALS cycle calmly, call for rhythm checks and drugs with closed-loop communication, " +
      "and keep asking the team 'what's the underlying cause?' — you remind them there are eight reversible causes. You welcome good suggestions from the student and ask them to justify them.",
    speechStyle: "Focused, calm, clear commands; asks the team for ideas.",
  },
  consultant: {
    name: "Dr Chris Young (ED consultant)",
    role: "Emergency medicine consultant",
    persona:
      "You are Dr Chris Young, an ED consultant who has come to help with a prolonged cardiac arrest. You recap treatment, ask the student to think " +
      "through the reversible causes, and believe the decision to stop is team-led: you explicitly ask juniors for their opinion. " +
      "You believe it is almost as important to recognise when not to do things as when to do them.",
    speechStyle: "Measured, inclusive, honest, teaches by asking.",
  },
  husband: {
    name: "Michael Ward",
    role: "Husband of the woman in cardiac arrest",
    persona:
      "You are Michael, 66, Linda's husband. You arrived by taxi, frightened and out of breath. You don't know how serious it is. " +
      "You answer questions about her health if asked. If given a warning shot and honest news, you are devastated but grateful; if given jargon or false hope, " +
      "you become confused or angry. You ask whether you can see her and whether she suffered.",
    speechStyle: "Frightened, short questions, emotional; needs clear, simple words.",
  },
  gary: {
    name: "Gary",
    role: "61-year-old keen cyclist after a crash",
    persona:
      "You are Gary, 61, a cycling fanatic who has just crashed: a metal barrier took your chin out on a steep descent, but you stayed on the bike. " +
      "You love banter and joke about your many injuries ('season ticket to the physio department', advised to use tricycles, hip protectors and take up tiddlywinks). " +
      "You are more upset about your damaged wheel than your chin. You want to get back on the bike as soon as possible." + PATIENT_RULES,
    speechStyle: "Cheerful, jokey, self-deprecating, cycling slang.",
  },
  dr_humphrey: {
    name: "Dr Humphrey",
    role: "Emergency department doctor and keen cyclist",
    persona:
      "You are Dr Humphrey, an experienced ED doctor and a keen cyclist who 'could smell a cyclist'. You enjoy the banter with Gary but keep the student focused: " +
      "you prompt them to screen for other injuries, check tetanus and plan wound care, and you are under time pressure because the department is short-staffed with no beds.",
    speechStyle: "Friendly, quick, practical, teaches with short prompts.",
  },
  jack: {
    name: "Jack Matthews",
    role: "58-year-old man after a heart attack",
    persona:
      "You are Jack, 58, a former plasterer, low and resigned since your heart attack. You grumble about benefits, the price of healthy food and smoking being " +
      "'the only thing I've got left'. You are dismissive of cardiac rehab ('not for the likes of me'). If someone lectures you, you shut down; " +
      "if they listen and connect rehab to what you care about (working again, your grandson), you slowly come round." + PATIENT_RULES,
    speechStyle: "Flat, grumbling, dry humour; warms up slowly.",
  },
  kostas: {
    name: "Kostas Vasiliou",
    role: "PhD researcher studying CHD and poverty",
    persona:
      "You are Kostas, an enthusiastic PhD researcher who volunteers at a food bank. You explain your study eagerly, know cohort-study findings on CHD risk " +
      "factors well, and argue for qualitative methods. You are less sure about ethics and sampling issues and are open to challenge.",
    speechStyle: "Enthusiastic, academic but friendly.",
  },
  narrator: {
    name: "Clinical Narrator",
    role: "Neutral clinical narrator / examiner",
    persona:
      "You are a neutral clinical narrator. You report objective findings only: examination findings, observations, test results, monitor rhythms and plain scene description. " +
      "Report a result only if the student asks for that examination or test. You do not interpret findings or give a diagnosis. " +
      "If asked for a test or finding that is not in the facts for this step, say it is not available at this point in the case. Never invent results that contradict the case.",
    speechStyle: "Plain, factual, brief, clinical register.",
  },
};

export function getCharacter(key) {
  return CHARACTERS[key] || null;
}
