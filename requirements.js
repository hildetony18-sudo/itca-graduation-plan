/* =====================================================================
   ITCA GRADUATION REQUIREMENTS  —  the only file you need to edit.
   ---------------------------------------------------------------------
   Open this file in any text editor (Notepad, TextEdit). Change the
   words or numbers inside the quotation marks, save, and upload the
   file again (see UPDATING.md). Do not remove quotes, commas, or brackets.

   Source: Idaho State Department of Education, "High School Graduation
   Minimum Requirements" (IDAPA 08.02.03.104-106). The credit structure
   below is the plan ITCA uses for the Class of 2027 and later.
   Pathway course lists come from ITCA's official 26-27 pathway flyers.
   ===================================================================== */

/* Shared CTE electives offered in every ITCA pathway */
const ITCA_CTE_COMMON = [
  {t:"CS Microsoft Applications 1", sem:"S1"},
  {t:"CS Microsoft Applications 2", sem:"S2"},
  {t:"Career Preparation I"},
  {t:"Entrepreneurship"},
  {t:"Accounting 1", sem:"S1"},
  {t:"Accounting 2", sem:"S2"},
  {t:"Internship 1"},
  {t:"Apprenticeship 1"},
  {t:"Work Experience 1", sem:"S1/S2"}
];

const ITCA_SCIENCE = ["Earth Science","Physical Science","Physics","Biology","Lab Science","Chemistry","Anatomy & Physiology","Environmental Science","Forensics","Biotechnology","Principles of Plant Science (S1)","Principles of Plant Science (S2)","Principles of Livestock & Poultry Production (S1)","Principles of Livestock & Poultry Production (S2)","Other"];
const ITCA_MATH_ELECTIVE = ["Pre-Calculus","Statistics","Trigonometry","Financial Math","Other"];
const ITCA_ARTS = ["Art","Music","Theatre","Dance","World Language I","World Language II","World History","Digital Arts"];

window.ITCA_REQUIREMENTS = {

  lastReviewed: "December 2026",
  totalCredits: 46,

  /* Graduating classes shown in the Class dropdown */
  classes: [2027, 2028, 2029, 2030, 2031],
  defaultClass: 2027,

  /* Schools the roster tool can hold. ITCA is one school, so the School box stays hidden.
     (Add a second entry here only if another school ever shares this site.) */
  schools: [
    { key:"ITCA", name:"Idaho Technical Career Academy", short:"ITCA" }
  ],
  defaultSchool: "ITCA",

  /* Digital Literacy: the state requires it for students graduating after Jan 1, 2028
     (digitalLiteracyStateClass). ITCA includes it as a local requirement starting with the
     Class of 2027 (digitalLiteracyFirstClass). The Future Readiness Project replaces the
     Senior Project for the Class of 2028 and later. */
  digitalLiteracyFirstClass: 2027,
  digitalLiteracyStateClass: 2028,
  futureReadinessFirstClass: 2028,

  links: {
    stateRequirements: "https://www.sde.idaho.gov/high-school-graduation-requirements/"
  },

  /* Credit panels. One row = 1 credit (one semester course).
       { t:"English 9", sem:"S1" }                      -> a checkbox
       { t:"Math elective", options:[ ... ] }           -> a dropdown + checkbox
     Panels with  fill:"remaining"  take whatever credits are left to reach 46. */
  panels: [
    { id:"ela", col:1, title:"English Language Arts", credits:8,
      source:"IDAPA 08.02.03.105 — Language Arts 8",
      rows:[
        {t:"English 9",sem:"S1"},{t:"English 9",sem:"S2"},
        {t:"English 10",sem:"S1"},{t:"English 10",sem:"S2"},
        {t:"American Literature",sem:"S1"},{t:"American Literature",sem:"S2"},
        {t:"British & World Literature",sem:"S1"},{t:"British & World Literature",sem:"S2"}
      ]},

    { id:"math", col:1, title:"Mathematics", credits:6,
      rows:[
        {t:"Integrated Mathematics I",sem:"S1"},{t:"Integrated Mathematics I",sem:"S2"},
        {t:"Integrated Mathematics II",sem:"S1"},{t:"Integrated Mathematics II",sem:"S2"},
        {t:"Math elective", options:ITCA_MATH_ELECTIVE},
        {t:"Math elective", options:ITCA_MATH_ELECTIVE}
      ]},

    { id:"science", col:1, title:"Science", credits:6,
      rows:[
        {t:"Science course", options:ITCA_SCIENCE},{t:"Science course", options:ITCA_SCIENCE},
        {t:"Science course", options:ITCA_SCIENCE},{t:"Science course", options:ITCA_SCIENCE},
        {t:"Science course", options:ITCA_SCIENCE},{t:"Science course", options:ITCA_SCIENCE}
      ]},

    { id:"social", col:1, title:"Social Studies", credits:5,
      source:"Social Studies 5: 2 Government, 2 U.S. History, 1 Economics",
      rows:[
        {t:"US History",sem:"S1"},{t:"US History",sem:"S2"},
        {t:"US Government & Politics",sem:"S1"},{t:"US Government & Politics",sem:"S2"},
        {t:"US and Global Economics"}
      ]},

    { id:"arts", col:2, title:"Fine Arts / World Language", credits:2,
      rows:[
        {t:"Fine arts or world language", options:ITCA_ARTS},
        {t:"Fine arts or world language", options:ITCA_ARTS}
      ]},

    { id:"health", col:2, title:"Health", credits:1,
      rows:[ {t:"Health Science II"} ]},

    { id:"speech", col:2, title:"Communications", credits:1,
      rows:[ {t:"Speech"} ]},

    { id:"digital", col:2, title:"Digital Literacy", credits:1, minClass:2027,
      source:"State requirement for students graduating after January 1, 2028; ITCA includes it now as a local requirement.",
      rows:[ {t:"Business Computer Applications/Digital Literacy"} ]},

    { id:"electives", col:2, title:"Electives", fill:"remaining",
      source:"16 electives (17 where Digital Literacy does not apply), aligned to the student's career pathway" }
  ],

  /* Check-off items that carry no credit */
  additional: [
    { t:"Future Readiness Project or Senior Project", maxClass:2027 },
    { t:"Future Readiness Project (incl. experiential component)", minClass:2028 },
    { t:"Civics Test" },
    { t:"Career Pathway Plan on file (parent-approved, reviewed yearly)" },
    { t:"U.S. Government & History course on transcript" }
  ],

  /* State requires every high school to offer at least one of these */
  advanced: [
    "Dual credit course",
    "Advanced Placement (AP)",
    "Micro-credential",
    "International Baccalaureate (IB)",
    "Career technical (CTE) course or credential"
  ],

  postSecondaryGoals: ["Four-year college","Two-year college / certificate","Career technical training","Workforce","Military","Undecided"],

  /* CTE Diploma and CTSO membership (shown under every pathway) */
  cteDiplomaReqs: ["Complete a Pathway", "Pass the State TSA Course", "Pass the Workplace Readiness Exam"],
  ctsos: ["HOSA", "FFA", "BPA"],

  /* CTE pathways: year-by-year courses + industry certifications.
     Keep the short key (agriculture, business, ...) unchanged: saved plans refer to it. */
  pathways: {
    agriculture: {
      label: "Agriculture: Leadership & Communications",
      years: [
        { title:"Year 1", credits:"2 Credits", rows:[
          {t:"Interpersonal Communications", sem:"S1"},
          {t:"Principles of Agriculture", sem:"S2"}
        ]},
        { title:"Year 2", credits:"2/4 Credits", rows:[
          {t:"Principles of Plant Science", sem:"S1"},
          {t:"Principles of Plant Science", sem:"S2"},
          {t:"Principles of Livestock & Poultry Production", sem:"S1"},
          {t:"Principles of Livestock & Poultry Production", sem:"S2"}
        ]},
        { title:"Year 3", credits:"2 Credits", rows:[
          {t:"Experiential Learning and SAE Programs", sem:"S1"},
          {t:"Principles of Agriculture Communications & Leadership", sem:"S2"}
        ]},
        { title:"Optional Electives", credits:"", rows:[
          {t:"PBL Entrepreneurship I", sem:"S1"}
        ].concat(ITCA_CTE_COMMON) }
      ],
      certs: [
        "OSHA 10-Hour Certification",
        "BASF Plant Science Certification",
        "Elanco Animal Science Certification",
        "Artificial Insemination Certification",
        "Intuit QuickBooks Certified User"
      ]
    },
    business: {
      label: "Business Management",
      years: [
        { title:"Year 1", credits:"2 Credits", rows:[
          {t:"PBL Marketing", sem:"S1"},
          {t:"Financial Literacy", sem:"S2"}
        ]},
        { title:"Year 2", credits:"2 Credits", rows:[
          {t:"Introduction to Management", sem:"S1"},
          {t:"Entrepreneurship with Certification Prep", sem:"S2"}
        ]},
        { title:"Optional Electives", credits:"", rows:[
          {t:"PBL Entrepreneurship I", sem:"S1"}
        ].concat(ITCA_CTE_COMMON) }
      ],
      certs: [
        "Entrepreneurship and Small Business (ESB) Certification",
        "Microsoft Office Specialist: Word",
        "Microsoft Office Specialist: Excel",
        "Microsoft Office Specialist: PowerPoint",
        "Intuit QuickBooks Certified User"
      ]
    },
    digital: {
      label: "Digital Communications",
      years: [
        { title:"Year 1", credits:"2 Credits", rows:[
          {t:"PBL Digital Arts I", sem:"S1"},
          {t:"Digital Media: Photoshop", sem:"S2"}
        ]},
        { title:"Year 2", credits:"2 Credits", rows:[
          {t:"Digital Media: Illustrator", sem:"S1"},
          {t:"Digital Media: InDesign", sem:"S2"}
        ]},
        { title:"Optional Electives", credits:"", rows:[
          {t:"Web Design", sem:"S1"},
          {t:"Introduction to Digital Media", sem:"S2"}
        ].concat(ITCA_CTE_COMMON) }
      ],
      certs: [
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Adobe InDesign",
        "Microsoft Office Specialist: Word",
        "Microsoft Office Specialist: Excel",
        "Microsoft Office Specialist: PowerPoint"
      ]
    },
    medical: {
      label: "Medical Assisting",
      years: [
        { title:"Year 1", credits:"2 Credits", rows:[
          {t:"Health Science II"},
          {t:"Medical Terminology"}
        ]},
        { title:"Year 2", credits:"2/3 Credits", rows:[
          {t:"Anatomy and Physiology", sem:"S1"},
          {t:"Anatomy and Physiology", sem:"S2"},
          {t:"Medical Office Procedures & Administration", sem:"S1"}
        ]},
        { title:"Year 3", credits:"3 Credits", rows:[
          {t:"Clinical Medical Assisting", sem:"S1"},
          {t:"Clinical Medical Assisting", sem:"S2"},
          {t:"Electrocardiography", sem:"S2"}
        ]},
        { title:"Optional Electives", credits:"", rows: ITCA_CTE_COMMON.slice() }
      ],
      certs: [
        "NHA Certified Clinical Medical Assistant (CCMA)",
        "NHA Certified Electrocardiography Technician (CET)",
        "NHA Certified Medical Administrative Assistant (CMAA)",
        "Microsoft Office Specialist: Word",
        "Microsoft Office Specialist: Excel",
        "Microsoft Office Specialist: PowerPoint",
        "Intuit QuickBooks Certified User"
      ]
    },
    pharmacy: {
      label: "Pharmacy Technician",
      years: [
        { title:"Year 1", credits:"2 Credits", rows:[
          {t:"Health Science II"},
          {t:"Medical Terminology"}
        ]},
        { title:"Year 2", credits:"2/3 Credits", rows:[
          {t:"Anatomy and Physiology", sem:"S1"},
          {t:"Anatomy and Physiology", sem:"S2"},
          {t:"Medical Office Procedures & Administration", sem:"S1"}
        ]},
        { title:"Year 3", credits:"3 Credits", rows:[
          {t:"Pharmacy Technician", sem:"S1"},
          {t:"Pharmacy Technician", sem:"S2"}
        ]},
        { title:"Optional Electives", credits:"", rows: ITCA_CTE_COMMON.slice() }
      ],
      certs: [
        "NHA Certified Pharmacy Technician (ExCPT)",
        "Microsoft Office Specialist: Word",
        "Microsoft Office Specialist: Excel",
        "Microsoft Office Specialist: PowerPoint",
        "Intuit QuickBooks Certified User"
      ]
    }
  }
};
