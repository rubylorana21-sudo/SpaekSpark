// Relational dictionary matrix containing custom segment maps across vocabulary branches
const vocabularyMatrix = {
    cat: {
        germanic: { target: "The clever cat", speak: "The clever cat", translation: "The smart cat" },
        romance: { target: "El gato inteligente", speak: "El gato inteligente", translation: "The cat clever" },
        eastasian: { target: "かしこい猫は", speak: "Kashikoi neko wa", translation: "The clever cat [Topic]" },
        semitic: { target: "الْقِطُّ الذَّكِيُّ", speak: "al-qattu al-dhakiyyu", translation: "the clever cat" },
        slavic: { target: "Умный кот", speak: "Umniy kot", translation: "The clever cat [Nominative]" },
        scandinavian: { target: "Den smarta katten", speak: "Den smarta katten", translation: "The smart cat-the" },
        polynesian: { target: "ka pōpoki akamai", speak: "ka popoki akamai", translation: "the clever cat" },
        celtic: { target: "an cat cliste", speak: "an cat cliste", translation: "the cat clever" },
        finno_ugric: { target: "Viisas kissa", speak: "Viisas kissa", translation: "Clever cat" }
    },
    warrior: {
        germanic: { target: "The strong warrior", speak: "The strong warrior", translation: "The powerful fighter" },
        romance: { target: "El guerrero fuerte", speak: "El guerrero fuerte", translation: "The warrior strong" },
        eastasian: { target: "強い戦士は", speak: "Tsuyoi senshi wa", translation: "The strong warrior [Topic]" },
        semitic: { target: "الْمُحَارِبُ الْقَوِيُّ", speak: "al-muhāribu al-qawiyyu", translation: "the strong warrior" },
        slavic: { target: "Сильный воин", speak: "Silniy voin", translation: "Strong warrior [Nominative]" },
        scandinavian: { target: "Den starka krigaren", speak: "Den starka krigaren", translation: "The strong warrior-the" },
        polynesian: { target: "ka koa ikaika", speak: "ka koa ikaika", translation: "the warrior strong" },
        celtic: { target: "an laoch láidir", speak: "an laoch láidir", translation: "the warrior strong" },
        finno_ugric: { target: "Voimakas soturi", speak: "Voimakas soturi", translation: "Powerful warrior" }
    },
    teacher: {
        germanic: { target: "The wise teacher", speak: "The wise teacher", translation: "The educated tutor" },
        romance: { target: "El maestro sabio", speak: "El maestro sabio", translation: "The teacher wise" },
        eastasian: { target: "賢い先生は", speak: "Kashikoi sensei wa", translation: "The wise teacher [Topic]" },
        semitic: { target: "الْمُعَلِّمُ الْحَكِيمُ", speak: "al-mu'allimu al-hakīmu", translation: "the wise teacher" },
        slavic: { target: "Мудрый учитель", speak: "Mudryi uchitel", translation: "Wise teacher [Nominative]" },
        scandinavian: { target: "Den kloka läraren", speak: "Den kloka läraren", translation: "The wise teacher-the" },
        polynesian: { target: "ka kumu aʻo akamai", speak: "ka kumu ao akamai", translation: "the teacher wise" },
        celtic: { target: "an múinteoir críonna", speak: "an múinteoir críonna", translation: "the teacher wise" },
        finno_ugric: { target: "Viisas opettaja", speak: "Viisas opettaja", translation: "Wise teacher" }
    },
    // VERBS MODIFIED WITH TENSE MATRIX VARIATIONS (Present, Past, Future)
    catches: {
        germanic: {
            present: { target: "catches", speak: "catches", translation: "snatches right now" },
            past: { target: "caught", speak: "caught", translation: "captured yesterday" },
            future: { target: "will catch", speak: "will catch", translation: "is going to catch tomorrow" }
        },
        romance: {
            present: { target: "atrapa", speak: "atrapa", translation: "captures actively" },
            past: { target: "atrapó", speak: "atrapó", translation: "captured in past" },
            future: { target: "atrapará", speak: "atrapará", translation: "will capture later" }
        },
        eastasian: {
            present: { target: "捕まえます", speak: "Tsukamaemasu", translation: "catches [Present]" },
            past: { target: "捕まえました", speak: "Tsukamaemashita", translation: "caught [Past Form]" },
            future: { target: "捕まえるつもりです", speak: "Tsukamaeru tsumori desu", translation: "intends to catch [Future]" }
        },
        semitic: {
            present: { target: "يُمْسِكُ", speak: "Yamsiku", translation: "Grabs hold of" },
            past: { target: "أَمْسَكَ", speak: "Amsaka", translation: "Grabbed completely" },
            future: { target: "سَيُمْسِكُ", speak: "Sayamsiku", translation: "Will grab shortly" }
        },
        slavic: {
            present: { target: "ловит", speak: "lovit", translation: "actively catching" },
            past: { target: "поймал", speak: "poymal", translation: "caught/hunted" },
            future: { target: "будет ловить", speak: "budet lovit", translation: "will hunt/catch" }
        },
        scandinavian: {
            present: { target: "fångar", speak: "fångar", translation: "captures" },
            past: { target: "fångade", speak: "fångade", translation: "captured then" },
            future: { target: "ska fånga", speak: "ska fanga", translation: "shall capture" }
        },
        polynesian: {
            present: { target: "Ke hopu nei", speak: "Ke hopu nei", translation: "[Present] Catching" },
            past: { target: "Ua hopu nō", speak: "Ua hopu no", translation: "[Past] Completed Catch" },
            future: { target: "E hopu ana", speak: "E hopu ana", translation: "[Future] Coming to Catch" }
        },
        celtic: {
            present: { target: "Beireann", speak: "Beireann", translation: "Seizes upon" },
            past: { target: "Rug", speak: "Rug", translation: "Caught yesterday" },
            future: { target: "Béarfaidh", speak: "Bearfaidh", translation: "Will seize shortly" }
        },
        finno_ugric: {
            present: { target: "pyydystää", speak: "pyydystää", translation: "seizes" },
            past: { target: "pyydysti", speak: "pyydysti", translation: "seized in history" },
            future: { target: "pyydystää tulevaisuudessa", speak: "pyydystaa tulevaisuudessa", translation: "will hunt in future" }
        }
    },
    protects: {
        germanic: {
            present: { target: "protects", speak: "protects", translation: "guards over" },
            past: { target: "protected", speak: "protected", translation: "shielded yesterday" },
            future: { target: "will protect", speak: "will protect", translation: "will stand guard tomorrow" }
        },
        romance: {
            present: { target: "protege", speak: "protege", translation: "shields actively" },
            past: { target: "protegió", speak: "protegio", translation: "guarded previously" },
            future: { target: "protegerá", speak: "protegera", translation: "will defend later" }
        },
        eastasian: {
            present: { target: "守ります", speak: "Mamorimasu", translation: "protects [Present]" },
            past: { target: "守りました", speak: "Mamorimashita", translation: "protected [Past]" },
            future: { target: "守るつもりです", speak: "Mamoru tsumori desu", translation: "will guard over [Future]" }
        },
        semitic: {
            present: { target: "يَحْمِي", speak: "Yahmee", translation: "Defends safely" },
            past: { target: "حَمَى", speak: "Hama", translation: "Defended before" },
            future: { target: "سَيَحْمِي", speak: "Sayahmee", translation: "Will shield later" }
        },
        slavic: {
            present: { target: "защищает", speak: "zashishchaet", translation: "shields" },
            past: { target: "защитил", speak: "zashishit", translation: "guarded safely" },
            future: { target: "будет защищать", speak: "budet zashishat", translation: "will protect text" }
        },
        scandinavian: {
            present: { target: "skyddar", speak: "skyddar", translation: "guards" },
            past: { target: "skyddade", speak: "skyddade", translation: "guarded then" },
            future: { target: "ska skydda", speak: "ska skydda", translation: "will protect" }
        },
        polynesian: {
            present: { target: "Ke pale nei", speak: "Ke pale nei", translation: "[Present] Shielding" },
            past: { target: "Ua pale nō", speak: "Ua pale no", translation: "[Past] Guarded" },
            future: { target: "E pale ana", speak: "E pale ana", translation: "[Future] Coming to protect" }
        },
        celtic: {
            present: { target: "Cosnaíonn", speak: "Cosnaíonn", translation: "Shields safely" },
            past: { target: "Chosain", speak: "Chosain", translation: "Protected in past" },
            future: { target: "Cosnóidh", speak: "Cosnoidh", translation: "Will shield safely" }
        },
        finno_ugric: {
            present: { target: "suojelee", speak: "suojelee", translation: "guards" },
            past: { target: "suojeli", speak: "suojeli", translation: "shielded then" },
            future: { target: "suojelee jatkossa", speak: "suojelee jatkossa", translation: "will guard tomorrow" }
        }
    },
    reads: {
        germanic: {
            present: { target: "reads", speak: "reads", translation: "interprets text" },
            past: { target: "read", speak: "red", translation: "finished reading" },
            future: { target: "will read", speak: "will read", translation: "will open page tomorrow" }
        },
        romance: {
            present: { target: "lee", speak: "lee", translation: "scans literature" },
            past: { target: "leyó", speak: "leyo", translation: "read in past" },
            future: { target: "leerá", speak: "leera", translation: "will study text later" }
        },
        eastasian: {
            present: { target: "読みます", speak: "Yomimasu", translation: "reads [Present]" },
            past: { target: "読みました", speak: "Yomimashita", translation: "read [Past]" },
            future: { target: "読むつもりです", speak: "Yomu tsumori desu", translation: "will read [Future]" }
        },
        semitic: {
            present: { target: "يَقْرَأُ", speak: "Yaqra'u", translation: "Recites/Reads" },
            past: { target: "قَرَأَ", speak: "Qara'a", translation: "Read clearly" },
            future: { target: "سَيَقْرَأُ", speak: "Sayaqra'u", translation: "Will read shortly" }
        },
        slavic: {
            present: { target: "читает", speak: "chitaet", translation: "studies text" },
            past: { target: "читал", speak: "chital", translation: "reviewed pages previously" },
            future: { target: "будет читать", speak: "budet chitat", translation: "will check document" }
        },
        scandinavian: {
            present: { target: "läser", speak: "läser", translation: "reads language" },
            past: { target: "läste", speak: "laste", translation: "read book then" },
            future: { target: "ska läsa", speak: "ska lasa", translation: "will analyze text" }
        },
        polynesian: {
            present: { target: "Ke lestu nei", speak: "Ke lestu nei", translation: "[Present] Reading" },
            past: { target: "Ua lestu nō", speak: "Ua lestu no", translation: "[Past] Handled study" },
            future: { target: "E lestu ana", speak: "E lestu ana", translation: "[Future] Coming to study" }
        },
        celtic: {
            present: { target: "Léann", speak: "Léann", translation: "Deciphers text" },
            past: { target: "Léigh", speak: "Leigh", translation: "Read text yesterday" },
            future: { target: "Léifidh", speak: "Leifidh", translation: "Will process text" }
        },
        finno_ugric: {
            present: { target: "lukee", speak: "lukee", translation: "interprets books" },
            past: { target: "luki", speak: "luki", translation: "read pages then" },
            future: { target: "lukee pian", speak: "lukee pian", translation: "will read very soon" }
        }
    },
    fish: {
        germanic: { target: "a fast fish", speak: "a fast fish", translation: "speedy aquatic life" },
        romance: { target: "un pez rápido", speak: "un pez rápido", translation: "a fish fast" },
        eastasian: { target: "速い魚を", speak: "Hayai sakana o", translation: "a fast fish [Target]" },
        semitic: { target: "سَمَكَةً سَرِيعَةً", speak: "samakatan sarī'atan", translation: "a fish fast" },
        slavic: { target: "быструю рыбу", speak: "bystruyu rybu", translation: "a fast fish [Accusative]" },
        scandinavian: { target: "en snabb fisk", speak: "en snabb fisk", translation: "a fast fish" },
        polynesian: { target: "i ka iʻa wikiwiki", speak: "i ka ia wikiwiki", translation: "at the fish fast" },
        celtic: { target: "ar iasc gasta", speak: "ar iasc gasta", translation: "upon a fish fast" },
        finno_ugric: { target: "nopean kalan", speak: "nopean kalan", translation: "fast fish [Target Form]" }
    },
    village: {
        germanic: { target: "the old village", speak: "the old village", translation: "historic settlement" },
        romance: { target: "el pueblo viejo", speak: "el pueblo viejo", translation: "the village old" },
        eastasian: { target: "古い村を", speak: "Furui mura o", translation: "the old village [Target]" },
        semitic: { target: "الْقَرْيَةَ الْقَدِيمَةَ", speak: "al-qaryata al-qadīmata", translation: "the village old" },
        slavic: { target: "старую деревню", speak: "staruyu derevnyu", translation: "the old village [Accusative]" },
        scandinavian: { target: "den gamla byn", speak: "den gamla byn", translation: "the old village-the" },
        polynesian: { target: "i ke kauhale kahiko", speak: "i ke kauhale kahiko", translation: "at the village ancient" },
        celtic: { target: "ar an sráidbhaile aosta", speak: "ar an sráidbhaile aosta", translation: "upon the village old" },
        finno_ugric: { target: "vanhaa kylää", speak: "vanhaa kylää", translation: "old village [Object state]" }
    },
    book: {
        germanic: { target: "a heavy book", speak: "a heavy book", translation: "thick reading volume" },
        romance: { target: "un libro pesado", speak: "un libro pesado", translation: "a book heavy" },
        eastasian: { target: "重い本を", speak: "Omoi hon o", translation: "a heavy book [Target]" },
        semitic: { target: "كِتَابًا ثَقِيلًا", speak: "kitāban thaqīlan", translation: "a book heavy" },
        slavic: { target: "тяжёлую книгу", speak: "tyazhyoluyu knigu", translation: "a heavy book [Accusative]" },
        scandinavian: { target: "en tung bok", speak: "en tung bok", translation: "a heavy book" },
        polynesian: { target: "i ka puke kaumaha", speak: "i ka puke kaumaha", translation: "at the book heavy" },
        celtic: { target: "ar leabhar trom", speak: "ar leabhar trom", translation: "upon a book heavy" },
        finno_ugric: { target: "painavaa kirjaa", speak: "painavaa kirjaa", translation: "heavy book [Object state]" }
    }
};

// Structural Rules Matrix Blueprint Configurations
const structuralMeta = {
    germanic: { order: "Subject + Verb + Object (SVO)", direction: "LTR", orderMap: ["Subject", "Verb", "Object"], desc: "English/German family alignment rules. Direct linear progression vectors." },
    romance: { order: "Subject + Verb + Object (SVO)", direction: "LTR", orderMap: ["Subject", "Verb", "Object"], desc: "Spanish/French system properties. Modifiers follow base noun categories." },
    eastasian: { order: "Subject + Object + Verb (SOV)", direction: "LTR", orderMap: ["Subject", "Object", "Verb"], desc: "Japanese sentence framework anchors. Actions drop into sentence tails." },
    semitic: { order: "Verb + Subject + Object (VSO)", direction: "RTL", orderMap: ["Verb", "Subject", "Object"], desc: "Arabic structural array tracks. Actions process instantly before actors." },
    slavic: { order: "Flexible Structure (Cases Active)", direction: "LTR", orderMap: ["Subject", "Verb", "Object"], desc: "Russian case tracking. Word position changes for style expression." },
    scandinavian: { order: "Subject + Verb + Object (V2 Track)", direction: "LTR", orderMap: ["Subject", "Verb", "Object"], desc: "Swedish parameters. Post-nominal endings remove explicit floating markers." },
    polynesian: { order: "Verb + Subject + Object (VSO Map)", direction: "LTR", orderMap: ["Verb", "Subject", "Object"], desc: "Hawaiian grammar tracking rules. Actions split with structural anchors." },
    celtic: { order: "Verb + Subject + Object (VSO Map)", direction: "LTR", orderMap: ["Verb", "Subject", "Object"], desc: "Irish structural arrays. Relies on internal directional targets." },
    finno_ugric: { order: "Flexible Suffix Arrays", direction: "LTR", orderMap: ["Subject", "Verb", "Object"], desc: "Finnish noun case arrays. Absorbs independent connectors into core words." }
};

// UI DOM Targets
const familySelect = document.getElementById('family-select');
const wordOrderBadge = document.getElementById('word-order-badge');
const syntaxDesc = document.getElementById('syntax-desc');
const sandboxOutput = document.getElementById('sandbox-output');
const scriptDirection = document.getElementById('script-direction');
const ttsBtn = document.getElementById('tts-btn');

// Selector Node Hooks
const selectSubject = document.getElementById('concept-subject');
const selectVerb = document.getElementById('concept-verb');
const selectObject = document.getElementById('concept-object');

// NEW: Grammar Modifier Dropdown Hooks
const honorificToggle = document.getElementById('honorific-toggle');
const tenseSelect = document.getElementById('tense-select');
const moodSelect = document.getElementById('mood-select');
const speedSlider = document.getElementById('speed-slider');
const speedVal = document.getElementById('speed-val');

// Universal Speech Engine Configuration
function speakText(text, branch, singleWordMode = false) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        
        // Apply Mood Adjustments to punctuation markers to force browser voice inflection changes
        let adjustedText = text;
        const mood = moodSelect.value;
        if (mood === 'exclamatory') adjustedText += '!!!';
        else if (mood === 'interrogative') adjustedText += '???';

        const utterance = new SpeechSynthesisUtterance(adjustedText);
        
        // Base Language Speed Accent Calibration Settings
        if (branch === 'romance') { utterance.pitch = 1.1; }
        else if (branch === 'eastasian') { utterance.pitch = 1.0; }
        else if (branch === 'semitic') { utterance.pitch = 0.9; }
        else { utterance.pitch = 1.0; }

        // Read directly from user's Speed Slider Value
        let baselineSpeed = parseFloat(speedSlider.value);
        if (singleWordMode) baselineSpeed -= 0.15; // Slow down individual clicks even more
        
        utterance.rate = Math.max(0.4, baselineSpeed); 
        window.speechSynthesis.speak(utterance);
    }
}

// Master Sandbox Generation Process
function buildDynamicSandbox() {
    const activeBranch = familySelect.value;
    const meta = structuralMeta[activeBranch];
    
    // Read selector keys
    const currentSubjectKey = selectSubject.value;
    const currentVerbKey = selectVerb.value;
    const currentObjectKey = selectObject.value;

    // Pull selected time state configurations
    const activeTense = tenseSelect.value;
    const rawVerbObj = vocabularyMatrix[currentVerbKey][activeBranch];
    
    // Fallback protection check for verb configurations
    const processedVerbToken = rawVerbObj[activeTense] ? rawVerbObj[activeTense] : rawVerbObj;

    // Apply Honorific Prefix mutations dynamically if box is checked
    let subjectToken = {...vocabularyMatrix[currentSubjectKey][activeBranch]};
    if (honorificToggle.checked) {
        subjectToken.target = "✨ " + subjectToken.target + " (Honored)";
    }

    // Combine into full data block map
    const activeDataTokens = {
        Subject: subjectToken,
        Verb: processedVerbToken,
        Object: vocabularyMatrix[currentObjectKey][activeBranch]
    };

    // Update Formatter Interface values
    wordOrderBadge.innerText = meta.order;
    syntaxDesc.innerText = meta.desc;
    scriptDirection.innerText = `Direction: ${meta.direction === 'RTL' ? 'Right-to-Left (RTL)' : 'Left-to-Right (LTR)'}`;

    if (meta.direction === 'RTL') {
        sandboxOutput.classList.add('direction-rtl');
    } else {
        sandboxOutput.classList.remove('direction-rtl');
    }

    sandboxOutput.innerHTML = '';

    // Loop through layout directions using structural blueprints
    meta.orderMap.forEach((segmentName, index) => {
        const token = activeDataTokens[segmentName];
        
        const block = document.createElement('div');
        block.className = `word-block bg-slate-800 border-2 border-slate-700/70 hover:border-amber-400 p-4 rounded-xl flex flex-col items-center gap-1 shadow-lg cursor-pointer transition-all hover:-translate-y-1 group`;
        block.style.animationDelay = `${index * 50}ms`;
        
        block.innerHTML = `
            <span class="text-[10px] text-orange-400 font-mono tracking-widest uppercase font-bold">${segmentName}</span>
            <span class="text-xl font-bold tracking-wide text-white group-hover:text-amber-300 transition-colors">${token.target}</span>
            <span class="text-xs text-slate-400 italic font-mono mt-1">${token.speak}</span>
            <div class="mt-2 text-[11px] bg-slate-900/80 px-2 py-0.5 rounded text-teal-400 font-medium border border-teal-500/20">
                🇺🇸 ${token.translation}
            </div>
        `;

        // Click Event: Play isolated block vocal sound tracks
        block.addEventListener('click', (e) => {
            e.stopPropagation();
            speakText(token.speak, activeBranch, true);
            block.classList.add('scale-95');
            setTimeout(() => block.classList.remove('scale-95'), 120);
        });

        sandboxOutput.appendChild(block);
    });
}

// Full Phrase Master Execution Engine
function runFullPhraseAudio() {
    const activeBranch = familySelect.value;
    const meta = structuralMeta[activeBranch];
    const activeTense = tenseSelect.value;

    const rawVerbObj = vocabularyMatrix[selectVerb.value][activeBranch];
    const processedVerbToken = rawVerbObj[activeTense] ? rawVerbObj[activeTense] : rawVerbObj;

    const activeDataTokens = {
        Subject: vocabularyMatrix[selectSubject.value][activeBranch],
        Verb: processedVerbToken,
        Object: vocabularyMatrix[selectObject.value][activeBranch]
    };

    const finalPhraseString = meta.orderMap.map(segment => activeDataTokens[segment].speak).join(' ');
    speakText(finalPhraseString, activeBranch, false);
}

// Monitor and hook custom inputs to refresh the workspace instantly on changes
familySelect.addEventListener('change', buildDynamicSandbox);
selectSubject.addEventListener('change', buildDynamicSandbox);
selectVerb.addEventListener('change', buildDynamicSandbox);
selectObject.addEventListener('change', buildDynamicSandbox);

// Custom Filters Event Observers
honorificToggle.addEventListener('change', buildDynamicSandbox);
tenseSelect.addEventListener('change', buildDynamicSandbox);
moodSelect.addEventListener('change', buildDynamicSandbox);
speedSlider.addEventListener('input', () => {
    speedVal.innerText = `${parseFloat(speedSlider.value).toFixed(1)}x`;
});

ttsBtn.addEventListener('click', runFullPhraseAudio);

// Initial application bootstrap launch trigger
buildDynamicSandbox();