const questionnaire = {
    'what_holding': {
        question: 'what are you holding',
        type: 'radio',
        options: [
            { value: 'phone', label: 'phone', next: 'ring-ring' },
            { value: 'heart', label: 'heart', next: 'heart-weight' },
            { value: 'fear', label: 'fear', next: 'where-going' } //PLACEHOLDER
        ]
    },
    'ring-ring': {
        question: '',
        type: 'radio',
        options: [
            { value: 'what_prepared_for', label: 'what are you prepared for', next: 'prepared-for' },
            { value: 'where_you_been', label: 'where have you been', next: 'here-and-here' }
        ]
    },
    'find-what': {
        question: 'and do you dream of something',
        type: 'radio',
        options: [
            { value: 'yes', label: 'yes', next: 'prepared-for' },
            { value: 'dont-know', label: 'i don\'t know', next: 'searching-for' }
        ]
    },
    'prepared-for': {
        question: '',
        type: 'radio',
        options: [
            { value: 'something', label: 'something', next: 'choose-something' },
            { value: 'everything', label: 'everything', next: 'where-going' }
        ]
    },
    'choose-something': {
        question: 'like...',
        type: 'radio',
        options: [
            { value: '⚡︎', label: '⚡︎', next: 'never-a-chance' },
            { value: '❆', label: '❆', next: 'where-going' },
            { value: '☀', label: '☀', next: 'it-will-be-okay' }
        ]
    },
    'it-will-be-okay': {
        question: 'the sun is shining and you are here',
        type: 'radio',
        options: [
            { value: 'i-am', label: 'i am', next: 'poem-nature' }
        ]
    },
    'never-a-chance': {
        question: 'there was never a chance',
        type: 'radio',
        options: [
            { value: 'heart-weight', label: 'is your heart heavy', next: 'heart-weight' }
        ]
    },
    'here-and-here': {
        question: '',
        type: 'radio',
        options: [
            { value: 'here', label: 'here', next: 'same-anyway' },
            { value: 'or-here', label: 'or here', next: 'same-anyway' },
            { value: 'maybe-here', label: 'maybe here', next: 'same-anyway' }
        ]
    },
    'same-anyway': {
        question: 'it\'s the same anyway',
        type: 'text',
        options: []
    },
    'where-going': {
        question: 'where are you going',
        type: 'radio',
        options: [
            { value: 'field_flowers', label: 'a field of flowers', next: 'searching-for' },
            { value: 'endless_dream', label: 'an endless dream', next: 'find-what' },
            { value: 'unknown_void', label: 'an unknown void', next: 'so-much-room' }
        ]
    },
    'searching-for': {
        question: 'are you searching for',
        type: 'radio',
        options: [
            { value: 'love', label: 'love', next: 'poem-love' },
            { value: 'nothing', label: 'nothing', next: 'float-away' },
            { value: 'myself', label: 'myself', next: 'poem-myself' }
        ]
    },
    'heart-weight': {
        question: 'how much does it weigh',
        type: 'range',
        options: [
            { value: '0-20', label: '0-20', next: 'float-away' },
            { value: '20-50', label: '20-50', next: 'what-will-you-do' },
            { value: '50-80', label: '50-80', next: 'keep-some-room' },
            { value: '80-100', label: '80-100', next: 'so-much-room' }
        ]
    },
    'what-will-you-do': {
        question: 'what will you do with it all',
        type: 'radio',
        options: [
            { value: 'holding-out', label: 'i am holding it', next: 'searching-for' },
            { value: 'holding-myself', label: 'i must hold myself', next: 'poem-myself' }
        ]
    },
    'keep-some-room': {
        question: 'remember to keep room for yourself',
        type: 'radio',
        options: [
            { value: 'trying', label: 'trying', next: 'poem-trying-myself' },
            { value: 'i-am', label: 'i am', next: 'poem-myself' }
        ]
    },
    'float-away': {
        question: 'will you float away then',
        type: 'radio',
        options: [
            { value: 'yes', label: 'yes', next: 'poem-trying-myself' },
            { value: 'why', label: 'why', next: 'what_holding' },
            { value: 'where', label: 'where', next: 'here-and-here' },
            { value: 'trying', label: 'trying', next: 'poem-trying-escape' }
        ]
    },
    'so-much-room': {
        question: 'there must be so much room in there',
        type: 'radio',
        options: [
            { value: 'yes', label: 'yes', next: 'poem-love' },
            { value: 'and_yes', label: 'and yes', next: 'poem-love-2' }
        ]
    },
    'poem-love': {
        question: poemLove,
        type: 'text',
        options: []
    },
    'poem-love-2': {
        question: poemLove2,
        type: 'text',
        options: []
    },
    'poem-myself': {
        question: poemMyself,
        type: 'text',
        options: []
    },
    'poem-trying-myself': {
        question: poemTryingMyself,
        type: 'text',
        options: []
    },
    'poem-trying-escape': {
        question: poemTryingEscape,
        type: 'text',
        options: []
    },
    'poem-nature': {
        question: poemNature,
        type: 'text',
        options: []
    },
};

// Current question tracking
let currentQuestion = 'what_holding';
let firstQuestionName = 'what_holding';
let questionHistory = [];
let usedPositions = [];
let interactedQuestions = new Set();


// Initialize when page loads
document.addEventListener('DOMContentLoaded', function () {
    showQuestion(firstQuestionName);
});

function showQuestion(questionKey) {
    if (!questionKey || !questionnaire[questionKey]) return;

    const questionId = `question-${questionKey}`;
    cleanupUntouchedQuestions();

    const existingQuestion = document.getElementById(questionId);
    if (existingQuestion) {
        removeElementFromDOM(existingQuestion);
    }

    currentQuestion = questionKey;
    const isPoem = questionKey.startsWith('poem-');

    // Create new question
    if (!isPoem) {
        const questionBlock = createQuestionBlock(questionKey, questionnaire[questionKey]);

        const container = document.querySelector('.container');
        container.appendChild(questionBlock);

        setTimeout(() => {
            questionBlock.style.opacity = '1';
        }, 10);
    } else {
        showPoem(questionKey);
    }
}

function showPoem(questionKey) {
    const container = document.querySelector('.container');

    container.innerHTML = '';

    const questionData = questionnaire[questionKey];
    if (!questionData) return;

    const poemContainer = document.createElement('div');
    poemContainer.id = `question-${questionKey}`;
    poemContainer.className = 'question-block poem';

    const title = document.createElement('h2');
    title.innerHTML = questionData.question;
    poemContainer.appendChild(title);

    container.appendChild(poemContainer);
}

// Create new a question block dynamically
function createQuestionBlock(questionKey, questionData) {
    const container = document.createElement('div');
    container.id = `question-${questionKey}`;
    container.className = 'question-block';

    const position = getRandomPosition();
    container.style.left = position.x + 'px';
    container.style.top = position.y + 'px';

    const title = document.createElement('h2');
    title.textContent = questionData.question;
    container.appendChild(title);

    if (questionData.type === 'range' && questionData.options && questionData.options.length > 0) {
        const rangeElement = createRangeSlider(questionKey, questionData);
        container.appendChild(rangeElement);

    } else if (questionData.options && questionData.options.length > 0) {
        questionData.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option-item';

            const input = document.createElement('input');
            input.type = questionData.type;
            input.id = `${questionKey}-${option.value}`;
            input.name = questionKey;
            input.value = option.value;
            input.dataset.next = option.next || '';

            const label = document.createElement('label');
            label.setAttribute('for', input.id);
            label.textContent = option.label;

            optionDiv.appendChild(input);
            optionDiv.appendChild(label);
            container.appendChild(optionDiv);

            input.addEventListener('change', function () {
                if (!this.checked) return;

                interactedQuestions.add(questionKey);

                fadeAllExcept(`question-${questionKey}`);

                if (this.dataset.next) {
                    handleQuestionNavigation(this.dataset.next);
                }
            });
        });
    }

    return container;
}

/*********************************** SUPPORT FUNCTIONS ***********************************/

// Clean up any questions that were never interacted with
function cleanupUntouchedQuestions() {
    const existingBlocks = document.querySelectorAll('[id^="question-"]');
    existingBlocks.forEach(block => {
        const questionKey = block.id.replace('question-', '');

        if (!interactedQuestions.has(questionKey)) {
            removeElementFromDOM(block);
        }
    });
}

// Create a range slider element for weight-type questions
function createRangeSlider(questionKey, questionData) {
    const rangeDiv = document.createElement('div');
    rangeDiv.className = 'range-container';

    const rangeInput = document.createElement('input');
    rangeInput.type = 'range';
    rangeInput.id = `${questionKey}-range`;
    rangeInput.name = questionKey;
    rangeInput.min = 0;
    rangeInput.max = 100;
    rangeInput.value = 25;
    rangeInput.step = 1;

    rangeDiv.appendChild(rangeInput);

    let currentOptionIndex = 0;

    // Track the current option index
    rangeInput.addEventListener('input', function () {
        const value = parseInt(this.value);
        currentOptionIndex = Math.floor((value / 100) * (questionData.options.length - 1));
    });

    rangeInput.addEventListener('change', function () {
        interactedQuestions.add(questionKey);
        fadeAllExcept(`question-${questionKey}`);

        const selectedOption = questionData.options[currentOptionIndex];

        if (selectedOption && selectedOption.next) {
            handleQuestionNavigation(selectedOption.next);
        }
    });

    return rangeDiv;
}

function handleQuestionNavigation(nextQuestion) {
    if (nextQuestion) {
        questionHistory.push(currentQuestion);
        showQuestion(nextQuestion);
    }
}

// Generate a random non-overlapping coordinates
function getRandomPosition(elementWidth = 300, elementHeight = 200) {
    const maxAttempts = 50;
    let attempts = 0;

    while (attempts < maxAttempts) {
        const x = Math.random() * (window.innerWidth - elementWidth);
        const y = Math.random() * (window.innerHeight - elementHeight);

        // Check if this position overlaps with existing positions
        const overlaps = usedPositions.some(pos => {
            return !(x > pos.x + pos.width ||
                x + elementWidth < pos.x ||
                y > pos.y + pos.height ||
                y + elementHeight < pos.y);
        });

        if (!overlaps) {
            usedPositions.push({ x, y, width: elementWidth, height: elementHeight });
            return { x, y };
        }
        attempts++;
    }

    // If we can't find a non-overlapping position, just use a random one
    const fallbackPosition = {
        x: Math.random() * (window.innerWidth - elementWidth),
        y: Math.random() * (window.innerHeight - elementHeight)
    };
    usedPositions.push({ ...fallbackPosition, width: elementWidth, height: elementHeight });
    return fallbackPosition;
}

// Fade all questions except the specified one
function fadeAllExcept(protectedQuestionId) {
    const existingBlocks = document.querySelectorAll('[id^="question-"]');
    existingBlocks.forEach(block => {
        if (block.id === protectedQuestionId) {
            block.style.opacity = '1';
            block.style.zIndex = '1001';
            return;
        }

        const currentOpacity = parseFloat(block.style.opacity) || 1;
        const newOpacity = Math.max(0, currentOpacity - 0.33);
        block.style.opacity = newOpacity;

        // Clean up when fully faded
        if (newOpacity <= 0) {
            removeElementFromDOM(block);
        }
    });
}

// Remove faded elements from DOM and clean up their position data
function removeElementFromDOM(element) {
    if (!element) return;

    const elementX = parseFloat(element.style.left);
    const elementY = parseFloat(element.style.top);

    const questionKey = element.id.replace('question-', '');
    interactedQuestions.delete(questionKey);

    if (!isNaN(elementX) && !isNaN(elementY)) {
        usedPositions = usedPositions.filter(pos =>
            Math.abs(pos.x - elementX) >= 10 || Math.abs(pos.y - elementY) >= 10
        );
    }

    element.remove();
}
