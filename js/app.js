const translations = {
    fa: {
        appTitle: "دستیار پیشرفته شرح حال پزشکی",
        patientID: "مشخصات بیمار",
        namePlaceholder: "نام",
        familyNamePlaceholder: "نام خانوادگی",
        agePlaceholder: "سن",
        genderSelect: "جنسیت",
        genderMale: "مرد",
        genderFemale: "زن",
        maritalSelect: "وضعیت تاهل",
        maritalSingle: "مجرد",
        maritalMarried: "متاهل",
        maritalDivorced: "مطلقه",
        maritalWidowed: "بیوه",
        occupationPlaceholder: "شغل",
        vitalsTitle: "علائم حیاتی",
        bpLabel: "فشار خون (mmHg)",
        bpSysPlaceholder: "سیستول",
        bpDiaPlaceholder: "دیاستول",
        hrLabel: "نبض (bpm)",
        tempLabel: "دما (°C)",
        rrLabel: "تنفس (br/min)",
        spo2Label: "SpO₂ (%)",
        ccTitle: "شکایت اصلی (Chief Complaint)",
        ccPlaceholder: "مثال: سرفه",
        aiQuestionsLabel: "سوالات تکمیلی پیشنهادی",
        hpiTitle: "تاریخچه بیماری فعلی (HPI)",
        hpiPlaceholder: "شرح پاسخ بیمار به سوالات بالا و سایر جزئیات...",
        addOpqrst: "افزودن جزئیات OPQRST",
        removeOpqrst: "حذف جزئیات OPQRST",
        opqrstO: "شروع و مدت (Onset)",
        opqrstP: "عوامل تشدید/تسکین‌دهنده (Palliation/Provocation)",
        opqrstQ: "کیفیت درد (Quality)",
        opqrstR: "محل و انتشار (Radiation)",
        opqrstS: "شدت (Severity)",
        opqrstT: "زمان‌بندی (Timing)",
        historiesTitle: "سوابق پزشکی",
        pmhPlaceholder: "سوابق بیماری‌های قبلی (PMH)",
        fhPlaceholder: "سابقه خانوادگی (FH)",
        dhPlaceholder: "سابقه دارویی (DH)",
        shPlaceholder: "سابقه اجتماعی (SH)",
        ahPlaceholder: "سابقه حساسیت (AH)",
        rosTitle: "مرور سیستم‌ها (ROS)",
        pheTitle: "معاینه فیزیکی (PE)",
        detailsPlaceholder: "توضیحات...",
        selectAll: "انتخاب همه موارد این بخش",
        clearAll: "پاک کردن همه موارد این بخش",
        generateReportBtn: "ایجاد گزارش هوشمند",
        clearBtn: "پاک کردن فرم",
        summaryTitle: "خلاصه بالینی",
        problemListTitle: "لیست مشکلات (Problem List)",
        ddxTitle: "تشخیص‌های افتراقی (DDx)",
        planTitle: "پلن پیشنهادی",
        labsTitle: "آزمایشات",
        imagingTitle: "تصویربرداری",
        consultsTitle: "مشاوره‌ها",
        generating: "در حال ایجاد...",
        error: "خطا",
        requestFailed: "درخواست با خطا مواجه شد."
    },
    en: {
        appTitle: "Advanced Medical History Assistant",
        patientID: "Patient Demographics",
        namePlaceholder: "First Name",
        familyNamePlaceholder: "Last Name",
        agePlaceholder: "Age",
        genderSelect: "Gender",
        genderMale: "Male",
        genderFemale: "Female",
        maritalSelect: "Marital Status",
        maritalSingle: "Single",
        maritalMarried: "Married",
        maritalDivorced: "Divorced",
        maritalWidowed: "Widowed",
        occupationPlaceholder: "Occupation",
        vitalsTitle: "Vital Signs",
        bpLabel: "Blood Pressure (mmHg)",
        bpSysPlaceholder: "Systolic",
        bpDiaPlaceholder: "Diastolic",
        hrLabel: "Heart Rate (bpm)",
        tempLabel: "Temperature (°C)",
        rrLabel: "Resp. Rate (br/min)",
        spo2Label: "SpO₂ (%)",
        ccTitle: "Chief Complaint",
        ccPlaceholder: "e.g., Cough",
        aiQuestionsLabel: "Suggested Follow-up Questions",
        hpiTitle: "History of Present Illness (HPI)",
        hpiPlaceholder: "Narrative of the patient's answers to the questions above and other details...",
        addOpqrst: "Add OPQRST Details",
        removeOpqrst: "Remove OPQRST Details",
        opqrstO: "Onset",
        opqrstP: "Palliation/Provocation",
        opqrstQ: "Quality",
        opqrstR: "Radiation",
        opqrstS: "Severity",
        opqrstT: "Timing",
        historiesTitle: "Medical Histories",
        pmhPlaceholder: "Past Medical History (PMH)...",
        fhPlaceholder: "Family History (FH)...",
        dhPlaceholder: "Drug History (DH)...",
        shPlaceholder: "Social History (SH)...",
        ahPlaceholder: "Allergy History (AH)...",
        rosTitle: "Review of Systems (ROS)",
        pheTitle: "Physical Examination (PE)",
        detailsPlaceholder: "Details...",
        selectAll: "Select all items in this section",
        clearAll: "Clear all items in this section",
        generateReportBtn: "Generate Smart Report",
        clearBtn: "Clear Form",
        summaryTitle: "Clinical Summary",
        problemListTitle: "Problem List",
        ddxTitle: "Differential Diagnosis",
        planTitle: "Recommended Plan",
        labsTitle: "Lab Tests",
        imagingTitle: "Imaging",
        consultsTitle: "Consultations",
        generating: "Generating...",
        error: "Error",
        requestFailed: "Request failed."
    }
};

// START: UPDATED AND EXPANDED CHECKLIST DATA
const checklistData = {
    ros: {
        General: { fa: "عمومی", en: "General", items: { Fever: {fa:"تب", en:"Fever"}, Chills: {fa:"لرز", en:"Chills"}, Sweating: {fa:"تعریق", en:"Sweating"}, Fatigue: {fa:"خستگی", en:"Fatigue"}, WeightLoss: {fa:"کاهش وزن", en:"Weight Loss"}, WeightGain: {fa:"افزایش وزن", en:"Weight Gain"}, SleepPatternChange: {fa:"تغییر الگوی خواب", en:"Sleep Pattern Change"}, RecentTravel: {fa:"مسافرت اخیر", en:"Recent Travel"} }},
        Skin: { fa: "پوست", en: "Skin", items: { Rash: {fa:"راش", en:"Rash"}, Itching: {fa:"خارش", en:"Itching"}, Jaundice: {fa:"زردی", en:"Jaundice"}, Sores: {fa:"زخم", en:"Sores/Ulcers"}, ColorChange: {fa:"تغییر رنگ", en:"Color Change"}, LumpMass: {fa:"توده یا برجستگی", en:"Lump or Mass"}, Ecchymosis: {fa:"اکیموز", en:"Ecchymosis"}, HairLoss: {fa:"ریزش مو", en:"Hair Loss"}, NailChanges: {fa:"تغییرات ناخن", en:"Nail Changes"} }},
        HEENT: { fa: "سر، چشم، گوش و حلق", en: "Head, Eyes, ENT", items: { Headache: {fa:"سردرد", en:"Headache"}, Dizziness: {fa:"سرگیجه", en:"Dizziness"}, Lightheadedness: {fa:"سبکی سر", en:"Lightheadedness"}, Vertigo: {fa:"ورتیگو", en:"Vertigo"}, HeadTrauma: {fa:"تروما به سر", en:"Head Trauma"}, BlurredVision: {fa:"تاری دید", en:"Blurred Vision"}, Diplopia: {fa:"دوبینی", en:"Diplopia"}, Lacrimation: {fa:"اشک ریزش", en:"Lacrimation"}, HearingLoss: {fa:"کاهش شنوایی", en:"Hearing Loss"}, Tinnitus: {fa:"وزوز گوش", en:"Tinnitus"}, EarPain: {fa:"درد گوش", en:"Ear Pain"}, SoreThroat: {fa:"گلودرد", en:"Sore Throat"}, Hoarseness: {fa:"خشونت صدا", en:"Hoarseness"}, NasalCongestion: {fa:"گرفتگی بینی", en:"Nasal Congestion"}, Epistaxis: {fa:"اپیستاکسی", en:"Epistaxis"}, MouthSores: {fa:"زخم دهانی / آفت", en:"Mouth Sores / Aphthae"} }},
        Neck: { fa: "گردن", en: "Neck", items: { LumpInNeck: {fa:"احساس توده در گردن", en:"Lump in Neck"}, SwollenGlands: {fa:"غدد متورم", en:"Swollen Glands"}, Goiter: {fa:"گواتر", en:"Goiter"}, NeckPain: {fa:"درد گردن", en:"Neck Pain"}, NeckStiffness: {fa:"خشکی گردن", en:"Neck Stiffness"} }},
        Breast: { fa: "پستان", en: "Breast", items: { Lump: {fa:"احساس توده", en:"Lump"}, Pain: {fa:"درد یا ناراحتی", en:"Pain or Discomfort"}, NippleDischarge: {fa:"ترشح از نوک پستان", en:"Nipple Discharge"} }},
        Cardiovascular: { fa: "قلب و عروق", en: "Cardiovascular", items: { ChestPain: {fa:"درد قفسه سینه (CP)", en:"Chest Pain (CP)"}, Palpitations: {fa:"تپش قلب", en:"Palpitations"}, DOE: {fa:"تنگی نفس فعالیتی", en:"Dyspnea on Exertion (DOE)"}, Orthopnea: {fa:"ارتوپنه", en:"Orthopnea"}, PND: {fa:"تنگی نفس حمله‌ای شبانه (PND)", en:"Paroxysmal Nocturnal Dyspnea (PND)"}, Edema: {fa:"ادم", en:"Edema"}, Syncope: {fa:"سنکوپ", en:"Syncope"} }},
        Respiratory: { fa: "تنفسی", en: "Respiratory", items: { SOB: {fa:"تنگی نفس", en:"Shortness of Breath (SOB)"}, Cough: {fa:"سرفه", en:"Cough"}, Sputum: {fa:"خلط", en:"Sputum"}, Hemoptysis: {fa:"هموپتزی", en:"Hemoptysis"}, Wheezing: {fa:"خس خس سینه", en:"Wheezing"}, Pleurisy: {fa:"پلورزی", en:"Pleurisy"} }},
        Gastrointestinal: { fa: "گوارش", en: "Gastrointestinal", items: { AppetiteChange: {fa:"تغییر اشتها", en:"Appetite Change"}, Dysphagia: {fa:"دیسفاژی (اشکال در بلع)", en:"Dysphagia"}, Nausea: {fa:"تهوع", en:"Nausea"}, Vomiting: {fa:"استفراغ", en:"Vomiting"}, AbdominalPain: {fa:"درد شکم", en:"Abdominal Pain"}, Reflux: {fa:"رفلاکس", en:"Reflux"}, Diarrhea: {fa:"اسهال", en:"Diarrhea"}, Constipation: {fa:"یبوست", en:"Constipation"}, Melena: {fa:"ملنا", en:"Melena"}, Hematochezia: {fa:"هماتوشزی", en:"Hematochezia"}, Jaundice: {fa:"زردی", en:"Jaundice"} }},
        PeripheralVessels: { fa: "عروق محیطی", en: "Peripheral Vessels", items: { LegEdema: {fa:"ادم اندام تحتانی", en:"Lower Limb Edema"}, LegCramps: {fa:"کرامپ ساق پا", en:"Leg Cramps"}, VaricoseVeins: {fa:"وریدهای واریسی", en:"Varicose Veins"}, Raynauds: {fa:"پدیده رینود", en:"Raynaud's Phenomenon"}, Claudication: {fa:"لنگش متناوب", en:"Intermittent Claudication"} }},
        UrinaryGenital: { fa: "ادراری و تناسلی", en: "Urinary & Genital", items: { Frequency: {fa:"تکرر ادرار", en:"Frequency"}, Nocturia: {fa:"ناکچوری (ادرار شبانه)", en:"Nocturia"}, Polyuria: {fa:"پلی‌اوری (پرادراری)", en:"Polyuria"}, Dysuria: {fa:"دیزوری (سوزش ادرار)", en:"Dysuria"}, Urgency: {fa:"فوریت ادرار", en:"Urgency"}, Hesitancy: {fa:"تعلل در ادرار", en:"Hesitancy"}, Incontinence: {fa:"بی اختیاری ادرار", en:"Incontinence"}, Hematuria: {fa:"هماچوری (خون در ادرار)", en:"Hematuria"}, KidneyStones: {fa:"سابقه سنگ کلیه", en:"History of Kidney Stones"}, PenileDischargeSore: {fa:"ترشح یا زخم آلت (مردان)", en:"Penile Discharge/Sore (Male)"}, TesticularPain: {fa:"درد یا تورم بیضه (مردان)", en:"Testicular Pain/Swelling (Male)"}, VaginalDischarge: {fa:"ترشح واژینال (زنان)", en:"Vaginal Discharge (Female)"}, MenstrualDisorders: {fa:"اختلالات قاعدگی (زنان)", en:"Menstrual Disorders (Female)"} }},
        Musculoskeletal: { fa: "اسکلتی-عضلانی", en: "Musculoskeletal", items: { Arthralgia: {fa:"درد مفصل", en:"Arthralgia / Joint Pain"}, JointSwelling: {fa:"تورم مفاصل", en:"Joint Swelling"}, Myalgia: {fa:"درد عضلانی", en:"Myalgia / Muscle Pain"}, BackPain: {fa:"کمر درد", en:"Back Pain"}, Stiffness: {fa:"خشکی یا محدودیت حرکت", en:"Stiffness / Limited Motion"}, TraumaHistory: {fa:"سابقه تروما", en:"History of Trauma"} }},
        Neurological: { fa: "عصبی", en: "Neurological", items: { Seizure: {fa:"تشنج", en:"Seizure"}, Fainting: {fa:"غش کردن (Faint)", en:"Fainting"}, DizzinessVertigo: {fa:"سرگیجه", en:"Dizziness/Vertigo"}, Weakness: {fa:"ضعف", en:"Weakness"}, NumbnessParesthesia: {fa:"بی حسی یا گزگز", en:"Numbness or Paresthesia"}, Tremor: {fa:"لرزش", en:"Tremor"}, MemoryChange: {fa:"تغییر حافظه", en:"Memory Change"} }},
        Psychiatric: { fa: "روانپزشکی", en: "Psychiatric", items: { Depression: {fa:"افسردگی", en:"Depression"}, Anxiety: {fa:"اضطراب / عصبانیت", en:"Anxiety / Irritability"}, MemoryChange: {fa:"تغییر حافظه", en:"Memory Change"}, Stress: {fa:"استرس", en:"Stress"}, SuicidalIdeation: {fa:"افکار خودکشی", en:"Suicidal Ideation"} }},
        Endocrine: { fa: "غدد", en: "Endocrine", items: { ThyroidProblems: {fa:"مشکلات تیروئید", en:"Thyroid Problems"}, HeatIntolerance: {fa:"عدم تحمل گرما", en:"Heat Intolerance"}, ColdIntolerance: {fa:"عدم تحمل سرما", en:"Cold Intolerance"}, ExcessiveSweating: {fa:"تعریق بیش از حد", en:"Excessive Sweating"}, PolyphagiaPolydipsia: {fa:"گرسنگی یا تشنگی بیش از حد", en:"Polyphagia/Polydipsia"} }},
        Hematologic: { fa: "هماتولوژی", en: "Hematologic", items: { Anemia: {fa:"آنمی", en:"Anemia"}, EasyBruisingBleeding: {fa:"کبودی یا خونریزی آسان", en:"Easy Bruising or Bleeding"}, BloodTransfusionHx: {fa:"سابقه تزریق خون", en:"History of Blood Transfusion"} }}
    },
    phe: {
        Vitals: { fa: "علائم حیاتی", en: "Vital Signs" },
        GeneralAppearance: { fa: "ظاهر کلی", en: "General Appearance", items: { WellAppearing: {fa:"ظاهر عمومی خوب", en:"Well-Appearing"}, IllAppearing: {fa:"بدحال", en:"Ill-Appearing / Toxic"}, InDistress: {fa:"دیسترس (تنفسی، درد)", en:"In Distress (Respiratory, Pain)"} }},
        Skin: { fa: "پوست", en: "Skin", items: { Pallor: {fa:"رنگ‌پریدگی (Pallor)", en:"Pallor"}, Cyanosis: {fa:"سیانوز", en:"Cyanosis"}, Dryness: {fa:"خشکی", en:"Dryness"}, Temperature: {fa:"دمای پوست", en:"Skin Temperature"}, Rash: {fa:"راش", en:"Rash"}, SoresUlcer: {fa:"زخم", en:"Sores / Ulcer"}, HairLoss: {fa:"ریزش مو", en:"Hair Loss"}, Lesions: {fa:"ضایعات", en:"Lesions"}, Clubbing: {fa:"کلابینگ", en:"Clubbing"}, NailChanges: {fa:"تغییرات ناخن", en:"Nail Changes"} }},
        HEENT: { fa: "سر، چشم، گوش، حلق، بینی", en: "HEENT", items: { Sclera: {fa:"صلبیه (ایکتر)", en:"Sclera (Icterus)"}, Conjunctiva: {fa:"ملتحمه (رنگ‌پریدگی)", en:"Conjunctiva (Pallor)"}, PupilsPERRLA: {fa:"مردمک‌ها (PERRLA)", en:"Pupils (PERRLA)"}, LipCyanosis: {fa:"سیانوز لب‌ها", en:"Lip Cyanosis"}, NasalMucosa: {fa:"مخاط بینی", en:"Nasal Mucosa"}, Tonsils: {fa:"لوزه‌ها", en:"Tonsils"}, EarCanal: {fa:"مجرای گوش", en:"Ear Canal"} }},
        Neck: { fa: "گردن", en: "Neck", items: { JVP: {fa:"فشار ورید ژوگولار (JVP)", en:"Jugular Venous Pressure (JVP)"}, CervicalLAD: {fa:"لنفادنوپاتی گردنی", en:"Cervical Lymphadenopathy"}, Thyroid: {fa:"تیروئید", en:"Thyroid"}, TrachealDeviation: {fa:"انحراف نای", en:"Tracheal Deviation"}, NeckMass: {fa:"توده در گردن", en:"Neck Mass"} }},
        Chest: { fa: "قفسه سینه (ریه)", en: "Chest (Lungs)", items: { Inspection: {fa:"مشاهده (تقارن، تلاش تنفسی)", en:"Inspection (Symmetry, Effort)"}, PalpationFremitus: {fa:"لمس (Fremitus)", en:"Palpation (Fremitus)"}, Percussion: {fa:"دق", en:"Percussion"}, Auscultation: {fa:"سمع (صداهای تنفسی)", en:"Auscultation (Breath Sounds)"} }},
        Cardiovascular: { fa: "قلب", en: "Cardiovascular", items: { PMI: {fa:"نقطه حداکثر ضربان (PMI)", en:"PMI (Location, Size)"}, HeartSounds: {fa:"صداهای قلب (S1, S2)", en:"Heart Sounds (S1, S2)"}, Murmurs: {fa:"سوفل‌ها", en:"Murmurs"}, GallopsRubs: {fa:"گالوپ یا راب", en:"Gallops or Rubs"}, Anasarca: {fa:"ادم آنازارک", en:"Anasarca"} }},
        Abdomen: { fa: "شکم", en: "Abdomen", items: { Inspection: {fa:"مشاهده (شکل، اسکار)", en:"Inspection (Shape, Scars)"}, Auscultation: {fa:"سمع (صداهای روده‌ای)", en:"Auscultation (Bowel Sounds)"}, Percussion: {fa:"دق", en:"Percussion"}, Palpation: {fa:"لمس (تندرنس، توده)", en:"Palpation (Tenderness, Masses)"}, LiverSpan: {fa:"بررسی کبد", en:"Liver Span/Palpation"}, Spleen: {fa:"بررسی طحال", en:"Spleen Palpation"}, CVATenderness: {fa:"تندرنس CVA", en:"CVA Tenderness"} }},
        ExtremitiesVessels: { fa: "اندام‌ها و عروق محیطی", en: "Extremities & Vessels", items: { SwellingEdema: {fa:"تورم یا ادم", en:"Swelling or Edema"}, Redness: {fa:"قرمزی", en:"Redness"}, Tenderness: {fa:"تندرنس", en:"Tenderness"}, Pulses: {fa:"نبض‌های محیطی", en:"Peripheral Pulses"}, CapillaryRefill: {fa:"پرشدگی مویرگی", en:"Capillary Refill"}, Cyanosis: {fa:"سیانوز", en:"Cyanosis"}, VaricoseVeins: {fa:"وریدهای واریسی", en:"Varicose Veins"}, Raynauds: {fa:"پدیده رینود", en:"Raynaud's Phenomenon"} }},
        Musculoskeletal: { fa: "اسکلتی-عضلانی", en: "Musculoskeletal", items: { JointExam: {fa:"بررسی مفاصل (تورم، قرمزی)", en:"Joint Exam (Swelling, Redness)"}, ROM: {fa:"دامنه حرکتی (ROM)", en:"Range of Motion (ROM)"} }},
        Neurological: { fa: "نورولوژیک", en: "Neurological", items: { LOC: {fa:"سطح هوشیاری (LOC)", en:"Level of Consciousness"}, GCS: {fa:"مقیاس کمای گلاسکو (GCS)", en:"Glasgow Coma Scale (GCS)"}, Motor: {fa:"قدرت عضلانی (Motor)", en:"Motor Strength"}, Reflexes: {fa:"رفلکس‌ها", en:"Reflexes"}, Sensation: {fa:"حس", en:"Sensation"} }}
    }
};
// END: UPDATED AND EXPANDED CHECKLIST DATA

let currentLang = 'fa';

function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}

function applyTranslations() {
    const t = translations[currentLang];
    if (!t) return;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-translate-key]').forEach(el => {
        const key = el.dataset.translateKey;
        const translation = t[key];
        if (translation !== undefined) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else {
                el.textContent = translation;
            }
        }
    });
    const langToggle = document.getElementById('lang-toggle');
    if(langToggle) langToggle.textContent = currentLang === 'fa' ? 'EN' : 'FA';
    const opqrstBtn = document.getElementById('toggle-opqrst-btn');
    if (opqrstBtn) {
        const isHidden = document.getElementById('opqrst-container').classList.contains('hidden');
        const span = opqrstBtn.querySelector('span');
        if(span) span.textContent = isHidden ? t.addOpqrst : t.removeOpqrst;
    }
}

function updateAccordionHeight(contentElement) {
    if (contentElement && contentElement.style.maxHeight && contentElement.style.maxHeight !== '0px') {
        contentElement.style.maxHeight = `${contentElement.scrollHeight}px`;
    }
}

function createAccordion(containerId, dataObj, type) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    const t = translations[currentLang];
    Object.entries(dataObj).forEach(([category, categoryData]) => {
        const accordionItem = document.createElement('div');
        accordionItem.className = 'border border-gray-200 dark:border-gray-700 rounded-lg mb-2';
        const header = document.createElement('div');
        header.className = 'accordion-header flex items-center justify-between w-full p-3 text-left cursor-pointer';
        const content = document.createElement('div');
        content.className = 'accordion-content overflow-hidden';
        content.style.maxHeight = '0px';

        if (type === 'phe' && category === 'Vitals') {
            header.innerHTML = `<h3 class="font-semibold pointer-events-none">${categoryData[currentLang]}</h3><i class="fas fa-chevron-down accordion-chevron transition-transform pointer-events-none"></i>`;
            const vitalsGrid = document.createElement('div');
            vitalsGrid.className = 'vitals-grid p-4';
            vitalsGrid.innerHTML = `
                <div class="bp-group"><label>${t.bpLabel}</label><div class="bp-inputs"><input id="bp_sys" placeholder="${t.bpSysPlaceholder}" class="input" type="number"><span class="bp-divider">/</span><input id="bp_dia" placeholder="${t.bpDiaPlaceholder}" class="input" type="number"></div></div>
                <div><label>${t.hrLabel}</label><input id="hr" class="input" type="number"></div>
                <div><label>${t.tempLabel}</label><input id="temp" class="input" type="number" step="0.1"></div>
                <div><label>${t.rrLabel}</label><input id="rr" class="input" type="number"></div>
                <div><label>${t.spo2Label}</label><input id="spo2" class="input" type="number"></div>`;
            content.appendChild(vitalsGrid);
        } else {
            header.innerHTML = `<h3 class="font-semibold pointer-events-none">${categoryData[currentLang]}</h3><div class="flex items-center gap-3"><button type="button" class="bulk-action-btn" data-action="select" title="${t.selectAll}"><i class="fas fa-check-double"></i></button><button type="button" class="bulk-action-btn" data-action="clear" title="${t.clearAll}"><i class="fas fa-eraser"></i></button><i class="fas fa-chevron-down accordion-chevron transition-transform pointer-events-none"></i></div>`;
            const list = document.createElement('div');
            list.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-3 p-4';
            Object.entries(categoryData.items || {}).forEach(([itemKey, itemData]) => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'flex flex-col';
                const label = document.createElement('label');
                label.className = 'flex items-center gap-2 cursor-pointer';
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'symptom-check';
                checkbox.dataset.type = type;
                checkbox.dataset.category = category;
                checkbox.dataset.itemKey = itemKey;
                const span = document.createElement('span');
                span.textContent = itemData[currentLang] || itemKey;
                label.appendChild(span);
                label.appendChild(checkbox);
                const detailsContainer = document.createElement('div');
                detailsContainer.className = 'details-container hidden pt-2 pl-6';
                const textarea = document.createElement('textarea');
                textarea.className = 'input text-sm';
                textarea.placeholder = t.detailsPlaceholder;
                textarea.rows = 1;
                detailsContainer.appendChild(textarea);
                itemDiv.append(label, detailsContainer);
                list.appendChild(itemDiv);
            });
            content.appendChild(list);
        }
        accordionItem.append(header, content);
        container.appendChild(accordionItem);

        header.addEventListener('click', (e) => {
            if (e.target.closest('.bulk-action-btn')) return;
            const isOpen = content.style.maxHeight !== '0px';
            content.style.maxHeight = isOpen ? '0px' : `${content.scrollHeight}px`;
            header.querySelector('.accordion-chevron').classList.toggle('rotate-180', !isOpen);
        });
        content.querySelectorAll('.symptom-check').forEach(check => {
            const detailsContainer = check.closest('label').nextElementSibling;
            const textarea = detailsContainer.querySelector('textarea');
            check.addEventListener('change', () => {
                detailsContainer.classList.toggle('hidden', !check.checked);
                updateAccordionHeight(content);
            });
            textarea.addEventListener('input', () => autoGrowTextarea(textarea));
        });
        header.querySelectorAll('.bulk-action-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                const checkboxes = content.querySelectorAll('.symptom-check');
                checkboxes.forEach(check => {
                    if ((action === 'select' && !check.checked) || (action === 'clear' && check.checked)) {
                        check.checked = (action === 'select');
                        check.dispatchEvent(new Event('change'));
                    }
                });
                updateAccordionHeight(content);
            });
        });
    });
}

function gatherFormData() { /* ... function remains the same ... */ }
function displayAIResults(data) { /* ... function remains the same ... */ }
async function fetchAiQuestions() { /* ... function remains the same ... */ }
function setUILoading(isLoading) { /* ... function remains the same ... */ }
async function handleGenerateReport() { /* ... function remains the same ... */ }
function clearForm() { /* ... function remains the same ... */ }
function toggleTheme() { /* ... function remains the same ... */ }
function autoGrowTextarea(element) { /* ... function remains the same ... */ }

function renderUI() {
    applyTranslations();
    createAccordion('ros-accordion', checklistData.ros, 'ros');
    createAccordion('phe-accordion', checklistData.phe, 'phe');
}

function addEventListeners() {
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
        currentLang = currentLang === 'fa' ? 'en' : 'fa';
        localStorage.setItem('appLanguage', currentLang);
        renderUI();
    });
    document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
    document.getElementById('generate-report-btn')?.addEventListener('click', handleGenerateReport);
    document.getElementById('clear-btn')?.addEventListener('click', clearForm);
    const ccInput = document.getElementById('cc');
    if (ccInput) ccInput.addEventListener('input', debounce(fetchAiQuestions, 750));
    ['hpi-narrative'].forEach(id => {
        const textarea = document.getElementById(id);
        if (textarea) textarea.addEventListener('input', () => autoGrowTextarea(textarea));
    });
    document.getElementById('toggle-opqrst-btn')?.addEventListener('click', (e) => {
        const container = document.getElementById('opqrst-container');
        if (!container) return;
        container.classList.toggle('hidden');
        const t = translations?.[currentLang];
        const isHidden = container.classList.contains('hidden');
        const btn = e.currentTarget;
        if (btn && t) {
            btn.querySelector('span').textContent = isHidden ? t.addOpqrst : t.removeOpqrst;
            btn.querySelector('i').className = isHidden ? 'fas fa-plus-circle mr-1' : 'fas fa-minus-circle mr-1';
        }
    });
}

function init() {
    currentLang = localStorage.getItem('appLanguage') || 'fa';
    const storedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
        document.documentElement.classList.add('dark');
        const themeIcon = document.querySelector('#theme-toggle i');
        if (themeIcon) themeIcon.className = 'fas fa-sun';
    }
    renderUI();
    addEventListeners();
}

// Stubs for functions that are not changing to avoid pasting a giant block
const originalGatherFormData = () => {
    const data = { vitals: {} };
    const form = document.getElementById('main-form');
    const inputs = form.querySelectorAll('input:not([id^="opqrst"]):not([id^="bp_"]):not(#hr, #temp, #rr, #spo2), select, textarea:not(#hpi-narrative)');
    inputs.forEach(input => { if (input.id) data[input.id] = input.value; });
    data.vitals = { bp_sys: document.getElementById('bp_sys')?.value, bp_dia: document.getElementById('bp_dia')?.value, hr: document.getElementById('hr')?.value, temp: document.getElementById('temp')?.value, rr: document.getElementById('rr')?.value, spo2: document.getElementById('spo2')?.value };
    const hpiNarrative = document.getElementById('hpi-narrative')?.value;
    const opqrstContainer = document.getElementById('opqrst-container');
    data.hpi = { narrative: hpiNarrative || '', opqrst: opqrstContainer?.classList.contains('hidden') ? {} : { onset: document.getElementById('opqrst_o')?.value || '', palliation_provocation: document.getElementById('opqrst_p')?.value || '', quality: document.getElementById('opqrst_q')?.value || '', radiation: document.getElementById('opqrst_r')?.value || '', severity: document.getElementById('opqrst_s')?.value || '', timing: document.getElementById('opqrst_t')?.value || '' } };
    ['ros', 'phe'].forEach(type => {
        data[type] = {};
        document.querySelectorAll(`.symptom-check[data-type="${type}"]:checked`).forEach(check => {
            const category = check.dataset.category;
            const itemKey = check.dataset.itemKey;
            const details = check.closest('label').nextElementSibling?.querySelector('textarea')?.value;
            if (!data[type][category]) data[type][category] = {};
            const itemName = checklistData[type]?.[category]?.items?.[itemKey]?.[currentLang];
            if (itemName) data[type][category][itemName] = details || "Positive";
        });
    });
    return data;
};
gatherFormData = originalGatherFormData;
const originalDisplayAIResults = (data) => {
    const t = translations?.[currentLang];
    const formatList = items => (!items || items.length === 0) ? `<p>${t?.requestFailed || 'موردی یافت نشد.'}</p>` : `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
    const formatDdx = items => (!items || items.length === 0) ? `<p>${t?.requestFailed || 'موردی یافت نشد.'}</p>` : `<ul>${items.map(item => `<li><strong>${item.diagnosis}:</strong> ${item.reasoning}</li>`).join('')}</ul>`;
    document.getElementById('ai-summary').innerHTML = `<p>${data?.clinical_summary || ''}</p>`;
    document.getElementById('ai-problem-list').innerHTML = formatList(data?.problem_list);
    document.getElementById('ai-ddx').innerHTML = formatDdx(data?.differential_diagnosis);
    if (data?.recommended_plan) document.getElementById('ai-plan').innerHTML = `<h4>${t?.labsTitle || 'آزمایشات'}</h4>${formatList(data.recommended_plan.labs)}<h4>${t?.imagingTitle || 'تصویربرداری'}</h4>${formatList(data.recommended_plan.imaging)}<h4>${t?.consultsTitle || 'مشاوره‌ها'}</h4>${formatList(data.recommended_plan.consults)}`;
};
displayAIResults = originalDisplayAIResults;
const originalFetchAIQuestions = async () => {
    const ccText = document.getElementById('cc')?.value;
    const container = document.getElementById('ai-questions-container');
    const list = document.getElementById('ai-questions-list');
    if (!ccText || ccText.trim().length === 0) { container?.classList.add('hidden'); return; }
    list.innerHTML = `<p class="text-gray-500">${translations[currentLang].generating}...</p>`;
    container.classList.remove('hidden');
    try {
        const response = await fetch('/api/suggest-questions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chiefComplaint: ccText }) });
        const data = await response.json();
        if (!response.ok || !data.questions || data.questions.length === 0) throw new Error(translations[currentLang].requestFailed);
        const listItems = data.questions.map(q => `<li class="mb-1">${q}</li>`).join('');
        list.innerHTML = `<ul class="list-disc list-inside">${listItems}</ul>`;
    } catch (error) { console.error('Error fetching AI questions:', error); list.innerHTML = `<p class="text-red-500">${error.message}</p>`; }
};
fetchAiQuestions = originalFetchAIQuestions;
const originalSetUILoading = (isLoading) => {
    const btn = document.getElementById('generate-report-btn');
    const btnText = document.getElementById('generate-btn-text');
    const spinner = document.getElementById('loading-spinner');
    const t = translations?.[currentLang];
    if (btn) btn.disabled = isLoading;
    if (spinner) spinner.classList.toggle('hidden', !isLoading);
    if (btnText) btnText.textContent = isLoading ? (t?.generating || 'در حال ایجاد...') : (t?.generateReportBtn || 'ایجاد گزارش هوشمند');
};
setUILoading = originalSetUILoading;
const originalHandleGenerateReport = async () => {
    setUILoading(true);
    try {
        const response = await fetch('/api/analyze', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(gatherFormData()) });
        if (!response.ok) throw new Error((await response.json())?.details || 'خطا در ارتباط با سرور.');
        displayAIResults(await response.json());
    } catch (error) { alert(`${translations?.[currentLang]?.error || 'خطا'}: ${error.message}`); } finally { setUILoading(false); }
};
handleGenerateReport = originalHandleGenerateReport;
const originalClearForm = () => {
    document.getElementById('main-form')?.reset();
    document.querySelectorAll('.symptom-check').forEach(c => { if (c.checked) { c.checked = false; c.dispatchEvent(new Event('change')); } });
    ['ai-summary', 'ai-problem-list', 'ai-ddx', 'ai-plan'].forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = ''; });
    document.getElementById('ai-questions-container')?.classList.add('hidden');
    document.getElementById('opqrst-container')?.classList.add('hidden');
    document.querySelectorAll('.accordion-content').forEach(el => el.style.maxHeight = '0px');
    document.querySelectorAll('.accordion-chevron').forEach(el => el.classList.remove('rotate-180'));
    applyTranslations();
};
clearForm = originalClearForm;
const originalToggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    const themeIcon = document.querySelector('#theme-toggle i');
    if (themeIcon) themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
};
toggleTheme = originalToggleTheme;
const originalAutoGrowTextarea = (element) => {
    if (!element) return;
    element.style.height = 'auto';
    element.style.height = (element.scrollHeight) + 'px';
    const parentAccordionContent = element.closest('.accordion-content');
    if (parentAccordionContent) updateAccordionHeight(parentAccordionContent);
};
autoGrowTextarea = originalAutoGrowTextarea;
document.addEventListener('DOMContentLoaded', init);