const rules = [
    {
        id: 1,
        text: "Legalább 5 karakter hosszú",
        validate: (password) => password.length >= 5
    },
    {
        id: 2,
        text: "Tartalmazzon legalább egy számot",
        validate: (password) => /\d/.test(password)
    },
    {
        id: 3,
        text: "Tartalmazzon legalább egy nagybetűt",
        validate: (password) => /[A-ZÁÉÍÓÖŐÚÜŰ]/.test(password)
    },
    {
        id: 4,
        text: "Tartalmazzon legalább egy speciális karaktert (!@#$%^&*)",
        validate: (password) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    },
    {
        id: 5,
        text: "A számjegyek összege legyen pontosan 25",
        validate: (password) => {
            const digits = password.match(/\d/g);
            if (!digits) return false;
            const sum = digits.reduce((acc, digit) => acc + parseInt(digit), 0);
            return sum === 25;
        }
    },
    {
        id: 6,
        text: "Tartalmazzon egy magyar hónap nevét",
        validate: (password) => {
            const months = ['január', 'február', 'március', 'április', 'május', 'június',
                'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
            const lowerPassword = password.toLowerCase();
            return months.some(month => lowerPassword.includes(month));
        }
    },
    {
        id: 7,
        text: "Tartalmazzon római számot (I, V, X, L, C, D, M)",
        validate: (password) => /[IVXLCDM]/.test(password)
    },
    {
        id: 8,
        text: "Tartalmazzon egy magyar város nevét",
        validate: (password) => {
            const cities = ['budapest', 'szeged', 'debrecen', 'miskolc', 'pécs', 'győr',
                'nyíregyháza', 'kecskemét', 'székesfehérvár', 'veszprém', 'eger',
                'szolnok', 'sopron', 'kaposvár', 'érd', 'hódmezővásárhely'];
            const lowerPassword = password.toLowerCase();
            return cities.some(city => lowerPassword.includes(city));
        }
    },
    {
        id: 9,
        text: "A római számok szorzata legyen pontosan 5000 (I, V, X, L, C, D, M)",
        validate: (password) => {
            const romanNumerals = password.match(/[IVXLCDM]/g);
            if (!romanNumerals) return false;

            const romanValues = {
                'I': 1, 'V': 5, 'X': 10, 'L': 50,
                'C': 100, 'D': 500, 'M': 1000
            };

            const product = romanNumerals.reduce((acc, numeral) =>
                acc * romanValues[numeral], 1);

            return product === 5000;
        }
    },
    {
        id: 10,
        text: "Tartalmazzon magyar történelmi évszámot (1456, 1848, 1956, 1989)",
        validate: (password) => {
            const historicalYears = ['1456', '1848', '1956', '1989'];
            return historicalYears.some(year => password.includes(year));
        }
    },
    {
        id: 11,
        text: "A jelszó hossza prímszám legyen",
        validate: (password) => {
            const length = password.length;
            if (length < 2) return false;
            for (let i = 2; i <= Math.sqrt(length); i++) {
                if (length % i === 0) return false;
            }
            return true;
        }
    },
    {
        id: 12,
        text: "Tartalmazzon legalább egy kisbetűt",
        validate: (password) => /[a-záéíóöőúüű]/.test(password)
    },
    {
        id: 13,
        text: "A magánhangzók száma páros legyen",
        validate: (password) => {
            const vowels = password.match(/[aáeéiíoóöőuúüű]/gi);
            if (!vowels) return false;
            return vowels.length % 2 === 0;
        }
    },
    {
        id: 14,
        text: "Tartalmazzon legalább egy magyar ékezetes karaktert (á, é, í, ó, ö, ő, ú, ü, ű)",
        validate: (password) => /[áéíóöőúüű]/i.test(password)
    },
    {
        id: 15,
        text: "Tartalmazzon legalább egy vesszőt",
        validate: (password) => /,/.test(password)
    },
    {
        id: 16,
        text: "Az első karakter legyen nagybetű",
        validate: (password) => /^[A-ZÁÉÍÓÖŐÚÜŰ]/.test(password)
    },
    {
        id: 17,
        text: "Az utolsó karakter legyen szám",
        validate: (password) => /\d$/.test(password)
    },
    {
        id: 18,
        text: "Tartalmazzon magyar folyó vagy tó nevét (Duna, Tisza, Balaton)",
        validate: (password) => {
            const waters = ['duna', 'tisza', 'balaton', 'körös', 'rába', 'dráva'];
            const lowerPassword = password.toLowerCase();
            return waters.some(water => lowerPassword.includes(water));
        }
    },
    {
        id: 19,
        text: "Tartalmazzon legalább 2 különböző speciális karaktert",
        validate: (password) => {
            const specialChars = password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g);
            if (!specialChars) return false;
            const uniqueSpecials = new Set(specialChars);
            return uniqueSpecials.size >= 2;
        }
    },
    {
        id: 20,
        text: "Tartalmazzon egy meme szót ami 2025böl származik",
        validate: (password) => {
            const memes = ['skibidi', 'sixseven', 'tungtungsahur', 'tralalelotralala', 'tizenhárom'];
            const lowerPassword = password.toLowerCase();
            return memes.some(meme => lowerPassword.includes(meme));
        }
    },
    {
        id: 21,
        text: "Tartalmazzon legalább egy zárójelet",
        validate: (password) => /[()]/.test(password)
    },
    {
        id: 22,
        text: "Tartalmazzon egy hexadecimális színkódot (pl. #FFF)",
        validate: (password) => /#[0-9A-Fa-f]{3}([0-9A-Fa-f]{3})?/.test(password)
    },
    {
        id: 23,
        text: "Tartalmazzon legalább 2 nagybetűt",
        validate: (password) => {
            const uppercase = password.match(/[A-ZÁÉÍÓÖŐÚÜŰ]/g);
            return uppercase && uppercase.length >= 2;
        }
    },
    {
        id: 24,
        text: "Tartalmazzon legalább egy pontot (.)",
        validate: (password) => /\./.test(password)
    },
    {
        id: 25,
        text: "Tartalmazzon legalább egy matematikai operátort (+, -, *, /)",
        validate: (password) => /[+\-*\/]/.test(password)
    },
    {
        id: 26,
        text: "Tartalmazzon legalább egy alulvonást (_)",
        validate: (password) => /_/.test(password)
    },
    {
        id: 27,
        text: "A mássalhangzók száma legyen több mint a magánhangzóké",
        validate: (password) => {
            const vowels = password.match(/[aáeéiíoóöőuúüű]/gi);
            const consonants = password.match(/[bcdfghjklmnpqrstvwxyz]/gi);
            const vowelCount = vowels ? vowels.length : 0;
            const consonantCount = consonants ? consonants.length : 0;
            return consonantCount > vowelCount;
        }
    },
    {
        id: 28,
        text: "Tartalmazzon legalább 3 különböző számjegyet",
        validate: (password) => {
            const digits = password.match(/\d/g);
            if (!digits) return false;
            const uniqueDigits = new Set(digits);
            return uniqueDigits.size >= 3;
        }
    },
    {
        id: 29,
        text: "Ne tartalmazzon 3 azonos karaktert egymás után (pl. 'aaa', '111')",
        validate: (password) => !/(.)\1\1/.test(password)
    },
    {
        id: 30,
        text: "Tartalmazzon legalább egy @ jelet",
        validate: (password) => /@/.test(password)
    }
];


let activeRules = [];
let completedRules = new Set();


const passwordInput = document.getElementById('password-input');
const passwordLength = document.getElementById('password-length');
const rulesList = document.getElementById('rules-list');
const rulesCompleted = document.getElementById('rules-completed');
const rulesTotal = document.getElementById('rules-total');
const victoryScreen = document.getElementById('victory-screen');
const finalPassword = document.getElementById('final-password');
const restartBtn = document.getElementById('restart-btn');

function init() {

    activeRules = [rules[0]];
    renderRules();
    updateStats();
    passwordInput.addEventListener('input', handlePasswordChange);
    restartBtn.addEventListener('click', restartGame);

    passwordInput.focus();
}

function handlePasswordChange() {
    const password = passwordInput.value;

    passwordLength.textContent = password.length;
    validateRules(password);

    activateNextRules();

    checkVictory();
}

function validateRules(password) {
    const previousCompleted = new Set(completedRules);
    completedRules.clear();

    activeRules.forEach(rule => {
        if (rule.validate(password)) {
            completedRules.add(rule.id);
        }
    });

    const newlyCompleted = [...completedRules].filter(id => !previousCompleted.has(id));

    renderRules(newlyCompleted);
    updateStats();
}

function activateNextRules() {
    const allPreviousCompleted = activeRules.every(rule => completedRules.has(rule.id));

    if (allPreviousCompleted && activeRules.length < rules.length) {
        const nextRuleIndex = activeRules.length;
        activeRules.push(rules[nextRuleIndex]);
        renderRules();
        updateStats();
    }
}

function renderRules(newlyCompleted = []) {
    rulesList.innerHTML = '';

    activeRules.forEach((rule, index) => {
        const isCompleted = completedRules.has(rule.id);
        const isNew = newlyCompleted.includes(rule.id);

        const ruleItem = document.createElement('div');
        ruleItem.className = `rule-item ${isCompleted ? 'completed' : ''}`;
        ruleItem.style.animationDelay = `${index * 0.05}s`;

        ruleItem.innerHTML = `
            <div class="rule-number">${rule.id}</div>
            <div class="rule-content">
                <div class="rule-text">${rule.text}</div>
            </div>
            <div class="rule-status">
                ${isCompleted ? '✅' : '❌'}
            </div>
        `;

        rulesList.appendChild(ruleItem);

        if (isNew) {
            setTimeout(() => {
                ruleItem.classList.add('completed');
            }, 50);
        }
    });
}


function updateStats() {
    rulesCompleted.textContent = completedRules.size;
    rulesTotal.textContent = activeRules.length;
}


function checkVictory() {
    if (completedRules.size === rules.length && activeRules.length === rules.length) {
        showVictory();
    }
}

function showVictory() {
    finalPassword.textContent = passwordInput.value;
    victoryScreen.classList.remove('hidden');

    celebrateVictory();
}


function celebrateVictory() {
    console.log('Gratulálunk! Sikerült!');

    document.title = 'Győztél!';
}

function restartGame() {
    passwordInput.value = '';
    activeRules = [rules[0]];
    completedRules.clear();

    victoryScreen.classList.add('hidden');
    passwordLength.textContent = '0';
    renderRules();
    updateStats();


    passwordInput.focus();

    document.title = 'A Lehetetlen Jelszó Játék';
}

document.addEventListener('DOMContentLoaded', init);

window.debugShowAllRules = () => {
    activeRules = [...rules];
    renderRules();
    updateStats();
    console.log('Debug: Minden szabály megjelenítve');
};