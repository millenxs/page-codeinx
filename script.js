let translations = {};
let currentLanguage = 'pt';

async function changeLanguage(lang) {
  currentLanguage = lang;
  if (!translations[lang]) {
    const response = await fetch(`languages/${lang}.json`);
    translations[lang] = await response.json();
  }
  updateContent(translations[lang]);
  localStorage.setItem('language', lang);
  document.documentElement.lang = lang;
  // Atualiza o seletor de desktop
  const select = document.getElementById('language-select');
  if (select) {
    select.value = lang;
  }
}

function updateContent(langData) {
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.getAttribute('data-translate');
    if (langData[key]) {
      // Para o botão, atualizamos o texto dentro dele, preservando o SVG
      if (element.tagName === 'BUTTON' && element.firstChild.tagName === 'SVG') {
        const textNode = Array.from(element.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
        if (textNode) {
          textNode.textContent = ' ' + langData[key];
        }
      } else {
        element.textContent = langData[key];
      }
    }
  });
  // Atualiza as palavras do typewriter
  if (langData.typewriter_words) {
    const newWords = langData.typewriter_words.split(',');
    words.length = 0; // Limpa o array original
    Array.prototype.push.apply(words, newWords);
    resetTypewriter();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const lang = localStorage.getItem('language') || navigator.language.split('-')[0];
  const supportedLanguages = ['pt', 'en', 'es'];
  if (supportedLanguages.includes(lang)) {
    changeLanguage(lang);
  } else {
    changeLanguage('pt');
  }

  const languageSelectDesktop = document.getElementById('language-select');
  if(languageSelectDesktop) {
    languageSelectDesktop.addEventListener('change', (event) => {
      changeLanguage(event.target.value);
    });
  }

  const languageLinksMobile = document.querySelectorAll('.dropdown-item[data-lang]');
  languageLinksMobile.forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const lang = link.getAttribute('data-lang');
      changeLanguage(lang);
    });
  });
});

/* 			ROLAGEM			 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
	  e.preventDefault();
  
	  const target = document.querySelector(this.getAttribute('href'));
	  if (target) {
		const offset = target.offsetTop - 70; // Ajuste para distância da navbar, por exemplo, 70px
		window.scrollTo({
		  top: offset,
		  behavior: 'smooth'
		});
	  }
	});
  });


// CONTATO
  document.getElementById('emailButton').addEventListener('click', function() {
    window.location.href = 'mailto:codeinx.work@gmail.com';
  });

  document.getElementById('whatsappButton').addEventListener('click', function() {
    window.location.href = 'https://wa.link/ytownh';
  });

  // typewriter
  const textEl = document.querySelector(".text");
  const wordsEl = document.querySelector(".words");

  const words = []; // Será preenchido pelo JSON

  let wordIndex = 0;
  let charIndex = 0;

  let addingChars = true;
  let shouldWait = false;
  let typewriterTimeout;

  function resetTypewriter() {
    clearTimeout(typewriterTimeout);
    wordsEl.innerHTML = '';
    wordIndex = 0;
    charIndex = 0;
    addingChars = true;
    shouldWait = false;
    runTypewriter();
  }


  const updateCurrWord = () => {
    wordIndex++;
    if (wordIndex >= words.length) {
      wordIndex = 0;
    }
    charIndex = 0;
  };

  const addChar = () => {
    let currentWord = words[wordIndex];
    if (charIndex < currentWord.length) {
        let currChar = currentWord[charIndex];

        const char = document.createElement("span");
        char.innerText = currChar;
        char.classList.add("char");

        wordsEl.appendChild(char);

        charIndex++;
    } else {
        addingChars = false;
        shouldWait = true;
    }
  };

  const removeChar = () => {
    if (wordsEl.lastElementChild) {
        wordsEl.removeChild(wordsEl.lastElementChild);
        charIndex--;
    }

    if (charIndex <= 0) {
      addingChars = true;
      updateCurrWord();
    }
  };

  const runTypewriter = () => {
    if(words.length === 0) return; // Não executa se as palavras não foram carregadas

    const operation = addingChars ? addChar : removeChar;
    operation();

    let timeout = addingChars ? 200 : 100;
    if (shouldWait) {
      timeout = 1000;
      shouldWait = false;
    }

    typewriterTimeout = setTimeout(runTypewriter, timeout);
  };
