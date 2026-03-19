const copyEng = document.querySelector('.e2t .copy')
const copyThai = document.querySelector('.t2e .copy')
let e2tCopyMessage = document.getElementById('e2t-copy-message')
let t2eCopyMessage = document.getElementById('t2e-copy-message')
// const pasteBtns = document.getElementsByClassName('paste')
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

copyEng.addEventListener('click', () => {
    navigator.clipboard.writeText(engInput.value).then(() => {
        e2tCopyMessage.innerText = "copied: "+engInput.value
    })
})

copyThai.addEventListener('click', () => {
    navigator.clipboard.writeText(thaiInput.value).then(() => {
        t2eCopyMessage.innerText = "copied: "+thaiInput.value
    })
})

// pasteBtns[0].addEventListener('click', () => {
//     navigator.clipboard.readText().then((text) => engInput.value = text)
// })