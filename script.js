// ========== ACTIVE SCREEN SETUP ==========

// switch the active screen mode from loading to reveal in 10s
setTimeout(function () {
    document.getElementById('loading').classList.remove('active');
    document.getElementById('reveal').classList.add('active');
}, 10000);


// ========== NEZA ==========

// const works as a notebook about neza and lists nezas talents and their colors
// the list also numbers the talents by order
// each talent has a name, a color and a short text that shows under the buddy when you tap its hexagon
// summary, superpower, watch and tryThis are the texts for the read more popup
const neza = {
    name: 'Neza',
    talents: [
        {
            name: 'Contextual oriented',
            colour: 'blue',
            short: 'You see the red thread 🧵 You connect the past to understand what comes next.',
            summary: 'You see how everything connects and spot patterns fast.',
            superpower: 'You find the red thread in complex situations. Looking back helps you see what\'s coming next.',
            watch: 'When things don\'t add up, you get stuck. Your many detail questions can confuse others.',
            tryThis: 'Tell people you need the big picture first. That\'s your need, not theirs.'
        },
        {
            name: 'Innovative',
            colour: 'blue',
            short: 'Your brain is a popcorn machine 🍿 Ideas pop up all the time.',
            summary: 'Ideas pop out of you like a popcorn machine.',
            superpower: 'You see new chances everywhere and bring fresh ideas to every talk. You shine in creative places.',
            watch: 'So many ideas can confuse others, and you. New ones make it hard to finish what you started.',
            tryThis: 'Keep an idea bank, like post-its or notes. Think an idea through before you share it.'
        },
        {
            name: 'Learning oriented',
            colour: 'blue',
            short: 'New knowledge = instant energy ⚡ You learn fast and stay curious.',
            summary: 'You learn fast, and new knowledge gives you energy.',
            superpower: 'You pick up new things quickly and enjoy every step of learning. Curious and open, you know a lot.',
            watch: 'Once you\'ve learned it all, you can get restless. Where does your next energy come from?',
            tryThis: 'Know why you feel restless. Tell people you need new things to learn.'
        },
        {
            name: 'Individual oriented',
            colour: 'green',
            short: 'You tune in to every person 🎧 and know just how to talk to them.',
            summary: 'You sense what each person needs.',
            superpower: 'You read people and know how to talk to each one. Helping others reach their potential gives you energy.',
            watch: 'Treating everyone differently can look unfair in a group. You may forget your own needs.',
            tryThis: 'Explain why you treat people differently. Write down your own opinions so you don\'t lose yourself.'
        },
        {
            name: 'Developing',
            colour: 'green',
            short: 'You spot potential in others 🌱 and light up when they succeed.',
            summary: 'You love helping others grow.',
            superpower: 'You spot people\'s potential and lift them in the right direction. Their success gives you a boost.',
            watch: 'Not everyone wants to be coached. Save your energy for when it really matters.',
            tryThis: 'Find the places where your help is welcome, so it\'s received in a good way.'
        },
        {
            name: 'Optimistic',
            colour: 'orange',
            short: 'Glass half full, always ☀️ Your good energy is contagious.',
            summary: 'You see what\'s possible and spread good energy.',
            superpower: 'You see chances everywhere, and your positive mood inspires others. You hope for the best.',
            watch: 'You can stay in a fight too long, and trusting easily can make you seem a bit naive.',
            tryThis: 'Before you fight for something, check it\'s worth it in the long run.'
        },
        {
            name: 'Optimizing',
            colour: 'orange',
            short: 'You see what could be better 🔧 and make it happen, fast.',
            summary: 'You spot what could work better.',
            superpower: 'You see where things can improve and raise the quality. You adapt fast and make things happen.',
            watch: 'Not everyone sees your smart ideas to improve things, and that can be frustrating.',
            tryThis: 'Pick the one thing most worth improving. Not everything that works needs fixing.'
        },
        {
            name: 'Charismatic',
            colour: 'orange',
            short: 'Charm and humour win people over 😎 You can sell any idea.',
            summary: 'You bring fun, humor and energy.',
            superpower: 'You win people over with charm and humor. Your positive energy makes people like you.',
            watch: 'Some people may see you as a bit superficial, and you may find them boring.',
            tryThis: 'Back up what you say. It helps you win people over with less pushback.'
        },
        {
            name: 'Problem solving',
            colour: 'purple',
            short: 'Problem? Solved. 🧩 You see the answer in a flash and explain it simply.',
            summary: 'You fix problems fast, even the impossible ones.',
            superpower: 'You quickly see how to solve a problem and explain it simply. Fixing things gives you energy.',
            watch: 'You can seem impatient, fix other people\'s problems before your own, and rush a solution.',
            tryThis: 'Ask yourself: do I need to fix this now, or was I in the middle of something more important?'
        },
        {
            name: 'Principled',
            colour: 'purple',
            short: 'Your values are your compass 🧭 People know they can trust you.',
            summary: 'You stand up for values and what\'s right.',
            superpower: 'People trust you, because you\'re clear about your values and stand up for what you believe in.',
            watch: 'When others don\'t live up to your standards, you can get offended or come across as arrogant.',
            tryThis: 'Don\'t take things too personally. Focus on the discussion, not the person.'
        }
    ]
};


// ========== BODY PART ORDER ==========

// hexagons will color these body parts in this order
// x and y say where the part sits on the buddy in % (x from the left, y from the top) so the drop knows where to fly
const bodyparts = [
    { name: 'body', x: 48, y: 37 },
    { name: 'feet', x: 34, y: 87 },
    { name: 'arm-left', x: 8, y: 53 },
    { name: 'arm-right', x: 88, y: 53 },
    { name: 'hair', x: 46, y: 9 },
    { name: 'eyes', x: 37, y: 30 },
    { name: 'leg-left', x: 37, y: 72 },
    { name: 'leg-right', x: 59, y: 72 },
    { name: 'ears', x: 19, y: 14 },
    { name: 'spots', x: 24, y: 42 }
];


// ========== GROUPS ==========

// each color belongs to a talent group, the popup shows this name in the little label
const groups = {
    blue: 'Thinking talent',
    green: 'Relating talent',
    orange: 'Affecting talent',
    purple: 'Forward driven talent'
};


// ========== REVEAL ==========

// in order for read more to know what talent was clicked last we need to create a sort of memory box that stores the last clicked talent with let
let currentTalent;

// another memory box of how many drops have landed so far
let landed = 0;

// find all hexagons via class and on click color the hexagons and show talent names on them according to the persons notebook
const hexagons = document.querySelectorAll('.hexagon');

hexagons.forEach(function (hexagon, i) {
    hexagon.addEventListener('click', function () {
        const talent = neza.talents[i];
        currentTalent = talent;

        // on tap change the text under the buddy to the talent name (in its color) and its short text from the notebook, and show read more
        const title = document.getElementById('reveal-title');
        title.textContent = talent.name + '!';
        title.style.color = 'var(--' + talent.colour + ')';
        document.getElementById('reveal-text').textContent = talent.short;
        document.getElementById('read-more').classList.remove('hidden');

        // if this hexagon is already revealed stop here, so tapping again only shows its text and dont send a second drop
        if (hexagon.classList.contains('revealed')) {
            return;
        }

        hexagon.textContent = talent.name;
        hexagon.style.background = 'var(--' + talent.colour + ')';
        hexagon.classList.add('revealed');
        hexagon.classList.remove('float');
        hexagon.classList.remove('hint');

        // make a new drop in the talent color and put it in the middle of the hexagon (behind it)
        const drop = document.createElement('div');
        drop.className = 'drop';
        drop.style.background = 'var(--' + talent.colour + ')';

        const start = hexagon.getBoundingClientRect();
        const startX = start.left + start.width / 2;
        const startY = start.top + start.height / 2;
        drop.style.left = startX + 'px';
        drop.style.top = startY + 'px';
        document.body.appendChild(drop);

        // find the exact spot of this body part on the buddy, and how far the drop has to fly to get there
        const part = bodyparts[i];
        const buddy = document.querySelector('.buddy').getBoundingClientRect();
        const endX = buddy.left + buddy.width * part.x / 100;
        const endY = buddy.top + buddy.height * part.y / 100;
        const moveX = endX - startX;
        const moveY = endY - startY;

        // the flight: left-right and up-down move with different speeds, so the drop rises in one smooth curve (no sharp corners)
        drop.animate([{ left: startX + 'px' }, { left: endX + 'px' }], {
            duration: 1000,
            easing: 'ease-in-out',
            fill: 'forwards'
        });
        drop.animate([{ top: startY + 'px' }, { top: endY + 'px' }], {
            duration: 1000,
            easing: 'cubic-bezier(0.3, 0, 0.2, 1)',
            fill: 'forwards'
        });

        // the drop grows out of the hexagon at the start of the flight
        drop.animate([
            { transform: 'scale(0.3)', opacity: 0 },
            { transform: 'scale(1)', opacity: 1, offset: 0.2 },
            { transform: 'scale(1)', opacity: 1 }
        ], {
            duration: 1000,
            fill: 'forwards'
        });

        // follow the body part order and when the drop lands switch the layer img to the correct color found via asset name
        // at the same moment the drop grows a bit and fades away, like the color soaks in
        setTimeout(function () {
            const layer = document.querySelector('.buddy .' + part.name);
            layer.src = 'assets/buddy/' + talent.colour + '/' + part.name + '.webp';
            layer.classList.add('fade-in');

            landed = landed + 1;
            if (landed === 10) {
                setTimeout(showTalentMix, 1000);
            }

            drop.animate([
                { transform: 'scale(1)', opacity: 1 },
                { transform: 'scale(1.8)', opacity: 0 }
            ], {
                duration: 300,
                easing: 'ease-out',
                fill: 'forwards'
            });

            setTimeout(function () {
                drop.remove();
            }, 300);
        }, 1000);
    });
});

// on click reveal all clicks all 10 hexagons and reuses our code so it colors accordingly
// they go one after another (0.25s apart) so the drops fly up like a little rainbow fountain
document.getElementById('reveal-all').addEventListener('click', function () {
    hexagons.forEach(function (hexagon, i) {
        setTimeout(function () {
            hexagon.click();
        }, i * 250);
    });
});


// ========== READ MORE POPUP ==========

const popup = document.getElementById('talent-popup');

// on read more click set talent color and open the popup
document.getElementById('read-more').addEventListener('click', function () {
    popup.style.setProperty('--talent', 'var(--' + currentTalent.colour + ')');

    // fill the popup spots with the talent texts from the notebook
    document.getElementById('popup-name').textContent = currentTalent.name;
    document.getElementById('popup-group').textContent = groups[currentTalent.colour];
    document.getElementById('popup-summary').textContent = currentTalent.summary;
    document.getElementById('popup-superpower').textContent = currentTalent.superpower;
    document.getElementById('popup-watch').textContent = currentTalent.watch;
    document.getElementById('popup-try').textContent = currentTalent.tryThis;

    popup.showModal();
});

// on x click close the popup
document.getElementById('popup-close').addEventListener('click', function () {
    popup.close();
});


// ========== TALENT MIX POPUP ==========

const mixPopup = document.getElementById('mix-popup');
const colours = ['blue', 'orange', 'green', 'purple'];

// when show talent mix runs it does 3 things:
// 1. reads the notebook: right now neza.talents, so nezas 10 talents
// 2. counts the colors, turns them into % and fills the popup (the % texts and the bar widths)
// 3. opens the popup
function showTalentMix() {
    // count each color and make it %
    colours.forEach(function (colour) {
        let count = 0;
        neza.talents.forEach(function (talent) {
            if (talent.colour === colour) {
                count = count + 1;
            }
        });

        const percent = count * 10;
        document.getElementById('percent-' + colour).textContent = percent + '%';

        const bar = document.getElementById('bar-' + colour);
        bar.style.width = percent + '%';
        bar.style.background = 'var(--' + colour + ')';
    });

    mixPopup.showModal();
}

document.getElementById('mix-close').addEventListener('click', function () {
    mixPopup.close();
});
