const copyEng = document.querySelector('.e2t .copy')
const copyThai = document.querySelector('.t2e .copy')
let e2tCopyMessage = document.getElementById('e2t-copy-message')
let t2eCopyMessage = document.getElementById('t2e-copy-message')

// Map หลักสำหรับการแปลข้ามภาษา
const enToThMap = {
    'q':'ๆ', 'w':'ไ', 'e':'ำ', 'r':'พ', 't':'ะ', 'y':'ั', 'u':'ี', 'i':'ร', 'o':'น', 'p':'ย', '[':'บ', ']':'ล', '\\':'ฃ',
    'a':'ฟ', 's':'ห', 'd':'ก', 'f':'ด', 'g':'เ', 'h':'้', 'j':'่', 'k':'า', 'l':'ส', ';':'ว', "'":'ง',
    'z':'ผ', 'x':'ป', 'c':'แ', 'v':'อ', 'b':'ิ', 'n':'ื', 'm':'ท', ',':'ม', '.':'ใ', '/':'ฝ',
    'Q':'๐', 'W':'"', 'E':'ฎ', 'R':'ฑ', 'T':'ธ', 'Y':'ํ', 'U':'๊', 'I':'ณ', 'O':'ฯ', 'P':'ญ', '{':'ฐ', '}':',', '|':'ฅ',
    'A':'ฤ', 'S':'ฆ', 'D':'ฏ', 'F':'โ', 'G':'ฌ', 'H':'็', 'J':'๋', 'K':'ษ', 'L':'ศ', ':':'ซ', '"':'.',
    'Z':'(', 'X':')', 'C':'ฉ', 'V':'ฮ', 'B':'ฺ', 'N':'์', 'M':'?', '<':'ฒ', '>':'ฬ', '?':'ฦ',
    '1':'ๅ', '2':'/', '3':'-', '4':'ภ', '5':'ถ', '6':'ุ', '7':'ึ', '8':'ค', '9':'ต', '0':'จ', '-':'ข', '=':'ช',
    '!':'+', '@':'๑', '#':'๒', '$':'๓', '%':'๔', '^':'ู', '&':'฿', '*':'๕', '(':'๖', ')':'๗', '_':'๘', '+':'๙',
    ' ': ' '
};

const thToEnMap = {};
for (const [en, th] of Object.entries(enToThMap)) {
    thToEnMap[th] = en;
}

const toggleMap = {};
const lowerEngKeys = "qwertyuiop[]\\asdfghjkl;'zxcvbnm,./1234567890-=".split('');
const upperEngKeys = "QWERTYUIOP{}|ASDFGHJKL:\"ZXCVBNM<>?!@#$%^&*()_+".split('');

for (let i = 0; i < lowerEngKeys.length; i++) {
    const lE = lowerEngKeys[i];
    const uE = upperEngKeys[i];
    const lT = enToThMap[lE]; // ตัวไทยด้านล่าง
    const uT = enToThMap[uE]; // ตัวไทยด้านบน (Shift)

    // จับคู่ภาษาอังกฤษ
    if (lE && uE) {
        toggleMap[lE] = uE;
        toggleMap[uE] = lE;
    }
    // จับคู่ภาษาไทย
    if (lT && uT) {
        toggleMap[lT] = uT;
        toggleMap[uT] = lT;
    }
}

const engInput = document.getElementById('eng2thai'); 
const thaiInput = document.getElementById('thai2eng'); 

if (engInput) {
    engInput.addEventListener('input', (e) => {
        const text = e.target.value;
        const translated = text.split('').map(char => enToThMap[char] || char).join('');
        if (thaiInput) thaiInput.value = translated;
    });
}

if (thaiInput) {
    thaiInput.addEventListener('input', (e) => {
        const text = e.target.value;
        const translated = text.split('').map(char => thToEnMap[char] || char).join('');
        if (engInput) engInput.value = translated;
    });
}

const capsInput1 = document.getElementById('capsInput1');
const capsInput2 = document.getElementById('capsInput2');

function toggleCapsLockString(text) {
    return text.split('').map(char => toggleMap[char] || char).join('');
}

if (capsInput1 && capsInput2) {
    capsInput1.addEventListener('input', (e) => {
        capsInput2.value = toggleCapsLockString(e.target.value);
    });
    capsInput2.addEventListener('input', (e) => {
        capsInput1.value = toggleCapsLockString(e.target.value);
    });
}

copyEng.addEventListener('click', () => {
    navigator.clipboard.writeText(engInput.value).then(() => {
        e2tCopyMessage.innerText = "copied: " + engInput.value;
    });
});

copyThai.addEventListener('click', () => {
    navigator.clipboard.writeText(thaiInput.value).then(() => {
        t2eCopyMessage.innerText = "copied: " + thaiInput.value;
    });
});

const copyCaps1 = document.querySelector('.caps-copy1');
const copyCaps2 = document.querySelector('.caps-copy2');
let caps1CopyMsg = document.getElementById('caps1-copy-message');
let caps2CopyMsg = document.getElementById('caps2-copy-message');

if (copyCaps1) {
    copyCaps1.addEventListener('click', () => {
        navigator.clipboard.writeText(capsInput1.value).then(() => {
            caps1CopyMsg.innerText = "copied: " + capsInput1.value;
        });
    });
}

if (copyCaps2) {
    copyCaps2.addEventListener('click', () => {
        navigator.clipboard.writeText(capsInput2.value).then(() => {
            caps2CopyMsg.innerText = "copied: " + capsInput2.value;
        });
    });
}