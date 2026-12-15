// ========== FIT TO SCREEN ==========

// how much the app is shrunk to fit the window (1 = normal size)
let appScale = 1;

// shrink the whole app so it fits the window without scrolling, like zoom to fit in figma
function fitToScreen() {
    if (window.innerWidth < 600) {
        // phone: shrink to fit the height, then make the app exactly as wide and tall as the phone, so there are no empty strips
        appScale = Math.min(1, window.innerHeight / 852);
        document.body.style.width = window.innerWidth / appScale + 'px';
        document.body.style.height = window.innerHeight / appScale + 'px';
    } else {
        // computer: the phone frame keeps its figma size and shrinks to fit, with 40px space around it
        document.body.style.width = '';
        document.body.style.height = '';
        appScale = Math.min(1, (window.innerHeight - 40) / document.body.offsetHeight);
    }
    document.body.style.transform = 'scale(' + appScale + ')';
    document.documentElement.style.setProperty('--app-scale', appScale);
}

fitToScreen();
window.addEventListener('resize', fitToScreen);

// turns a spot on the screen into a spot inside the shrunk app, so the drops still land on the right body part
function spotInApp(x, y) {
    const app = document.body.getBoundingClientRect();
    return {
        x: (x - app.left) / appScale - document.body.clientLeft,
        y: (y - app.top) / appScale - document.body.clientTop
    };
}


// ========== ACTIVE SCREEN SETUP ==========

// switch the active screen mode from loading to reveal in 10s
setTimeout(function () {
    document.getElementById('loading').classList.remove('active');
    document.getElementById('reveal').classList.add('active');
    // navbar now shows
    document.getElementById('navbar').classList.remove('hidden');
}, 10000);

// a recipe that switches screens: hide the screen that is active now and show the one we ask for
function showScreen(id) {
    document.querySelector('.screen.active').classList.remove('active');
    document.getElementById(id).classList.add('active');

    // light up profile or goals in the navbar only when that screen opens
    document.getElementById('nav-profile').classList.remove('nav-active');
    document.getElementById('nav-goals').classList.remove('nav-active');
    if (id === 'profile') {
        document.getElementById('nav-profile').classList.add('nav-active');
    }
    if (id === 'goals' || id === 'idea-bank' || id === 'praise-diary') {
        document.getElementById('nav-goals').classList.add('nav-active');
    }
}


// ========== NEZA ==========

// const works as a notebook about neza and lists nezas talents and their colors
// the list also numbers the talents by order
// each talent has a name, a color and a short text that shows under the buddy when you tap its hexagon
// summary, superpower, watch and tryThis are the texts for the read more popup
const neza = {
    name: 'Neza',
    // the flat buddy pictures in this person's colors (profile, talent mix popup, hibernate, goals and the rewards)
    pictures: {
        arms: 'assets/buddy-arms.webp',
        sleeping: 'assets/buddy-sleeping.webp',
        training: 'assets/buddy-training.webp',
        balloon: 'assets/buddy-balloon.webp',
        bulb: 'assets/looks/neza-bulb.webp',
        cap: 'assets/looks/neza-cap.webp',
        glasses: 'assets/looks/neza-glasses.webp'
    },
    // the sentence under the name on the profile card
    about: 'A curious idea machine who sees how everything connects, lifts others up and keeps the good vibes going ✨',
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
    ],
    // nezas energy drainers for the hibernate screen, same system as the talents
    drainers: [
        {
            name: 'Considerating',
            colour: 'blue',
            short: 'Waiting for slow answers drains you 🐢 You like to keep things moving.',
            why: 'You like quick answers. People with the considerating talent need to take their time and think things through, often on their own, before they answer or say something. Waiting for that can feel really frustrating.',
            who: 'They consider things carefully and need space to think alone before they can give an answer.',
            tires: 'You don\'t need long to think, and you get tired when others can\'t answer right away. Long, heavy rounds of thinking drain you.',
            along: 'Give them space: send an agenda in good time and ask later what they\'ve thought about. And it\'s okay to stay out of the heaviest thinking rounds yourself.'
        },
        {
            name: 'Holistic oriented',
            colour: 'blue',
            short: 'Talk that gets too abstract loses you 🌌 You like things said concretely.',
            why: 'People with the holistic talent talk about fate and believe that everything happens for a reason. You don\'t always share that point of view, so meeting them can feel a bit strange.',
            who: 'They think very abstractly and see lots of connections that aren\'t visible right away, like whole "ecosystems".',
            tires: 'When a talk gets too abstract and is all about "large ecosystems", you lose concentration.',
            along: 'Use their gift for seeing how actions affect each other. When it gets too abstract, ask them to say it more concretely.'
        },
        {
            name: 'Competing',
            colour: 'orange',
            short: 'Winning isn\'t your thing 🏆 You play for fun, not to beat others.',
            why: 'You join a game to be social and have a nice time. You don\'t really get why winning matters so much to others, or why they get angry when they lose. And your relaxed vibe can really annoy them.',
            who: 'They have a strong will and a fighting spirit. They always want to win and be the best, and competitions and goals motivate them.',
            tires: 'Competitions and very competitive people tire you out. You mostly join for fun, because winning isn\'t what drives you.',
            along: 'Let them have their goals and competitions in everyday life, but nobody should force you into competing.'
        },
        {
            name: 'Starting',
            colour: 'purple',
            short: 'Jumping in without a plan drains you 🏃 You like to think it through first.',
            why: 'For you, a task should be looked into and planned properly before you begin. So people who just start working without thinking it through can annoy you.',
            who: 'They are driven by getting things started and taking action.',
            tires: 'You want to reach the goal too, but you like to think things through first. Having to act without time to plan how to do it drains you.',
            along: 'Give them room for action and notice how many tasks they get done in a day. Ask for a little time to plan your part.'
        },
        {
            name: 'Detail focused',
            colour: 'purple',
            short: 'Too many tiny details tire you 🔍 You\'d rather see the big picture.',
            why: 'You don\'t think much about details and you\'re not a fan of routines. Thinking every detail through tires you. You\'d rather look at the bigger picture, depending on your talents.',
            who: 'They thrive with details and routines, and like things structured, in order and complete.',
            tires: 'Too many details make you tired and drain your energy.',
            along: 'Give them tasks where structure and every detail matter. With you, skip the small stuff and talk directly about the result.'
        }
    ]
};

// current person memory box
let person = neza;


// ========== FREYA AND THOR ==========

// 2 made up demo people, so the shuffle can show how every person gets their own colors
// talents they share with neza are taken straight from nezas notebook (neza.talents[1] = innovative), the new ones are written here once

const empathic = {
    name: 'Empathic',
    colour: 'green',
    short: 'You feel what others feel 💗 People open up to you.',
    summary: 'You sense how others feel, often before they say it.',
    superpower: 'You notice feelings fast and make people feel seen and safe. Friends come to you when life gets heavy.',
    watch: 'You can carry other people\'s feelings like your own, and forget to look after yourself.',
    tryThis: 'Help, but set a limit. Ask yourself: is this my feeling or theirs?'
};

const teamOriented = {
    name: 'Team oriented',
    colour: 'green',
    short: 'Together is your superpower 🤝 You make groups work.',
    summary: 'You love working with others and make the team feel like one.',
    superpower: 'You bring people together, share the work fairly and lift the mood of the whole group.',
    watch: 'Working alone can drain you, and you may agree just to keep the peace.',
    tryThis: 'Say your own opinion out loud, even when the group thinks differently.'
};

const communicative = {
    name: 'Communicative',
    colour: 'orange',
    short: 'Words are your thing 🗣️ You explain so everyone gets it.',
    summary: 'You talk, write and explain in a way people understand.',
    superpower: 'You find the right words, keep conversations going and make hard things easy to get.',
    watch: 'You can talk more than you listen, and others may struggle to get a word in.',
    tryThis: 'After you speak, ask one question and really listen to the answer.'
};

const goalOriented = {
    name: 'Goal oriented',
    colour: 'purple',
    short: 'Eyes on the prize 🎯 You know where you\'re going.',
    summary: 'You set clear goals and keep going until you reach them.',
    superpower: 'You make plans, keep the end goal in sight and push through when things get hard.',
    watch: 'You can get impatient with people who wander, and forget to enjoy the way there.',
    tryThis: 'Celebrate small wins on the way, not only the finish line.'
};

const disciplined = {
    name: 'Disciplined',
    colour: 'purple',
    short: 'Routines are your rocket fuel 🚀 You keep going when others stop.',
    summary: 'You stick to plans and routines, even when it\'s boring.',
    superpower: 'You show up, do the work and finish it. People can count on you.',
    watch: 'Sudden changes can stress you, and you may be too hard on yourself.',
    tryThis: 'Plan a little free time in your week, and keep it free.'
};

const analytical = {
    name: 'Analytical',
    colour: 'blue',
    short: 'You love facts and figuring things out 🔍 Logic first.',
    summary: 'You look at the facts and find out how things really work.',
    superpower: 'You break problems into pieces, check the facts and make smart, calm choices.',
    watch: 'Too much thinking can slow you down, and feelings may seem less important to you.',
    tryThis: 'Set a time limit for thinking, then decide and go.'
};

const competing = {
    name: 'Competing',
    colour: 'orange',
    short: 'Game on! 🏆 Winning gives you energy.',
    summary: 'You love a challenge and want to be the best.',
    superpower: 'Goals and competitions push you to do your best, and your fighting spirit pulls others along.',
    watch: 'Losing can hit you hard, and not everyone likes turning everything into a race.',
    tryThis: 'Compete with your own last result, not only with others.'
};

const individualDrainer = {
    name: 'Individual oriented',
    colour: 'green',
    short: 'Treating everyone differently confuses you 🤔 You like fair, clear rules.',
    why: 'You like the same rules for everyone. People with the individual oriented talent adjust to each person, and to you that can look unfair or messy.',
    who: 'They sense what each person needs and talk to everyone in their own way.',
    tires: 'Long talks about feelings and special deals for each person drain your energy.',
    along: 'Ask them why they treat someone differently, there is often a good reason. Tell them you need clear, shared rules.'
};

const developingDrainer = {
    name: 'Developing',
    colour: 'green',
    short: 'Being coached when you didn\'t ask drains you 🙅 You like to find your own way.',
    why: 'You like to figure things out yourself. People with the developing talent love to help others grow, and their tips can feel like too much.',
    who: 'They spot potential in others and love to lift them up.',
    tires: 'Getting advice you didn\'t ask for, and long talks about how you can grow.',
    along: 'Say thanks for the tip, and tell them when you want help and when you want to try alone.'
};

const charismaticDrainer = {
    name: 'Charismatic',
    colour: 'orange',
    short: 'Lots of jokes and show can tire you 😅 You\'d rather get to the point.',
    why: 'You like facts and getting things done. People with the charismatic talent bring fun and show, which can feel like it slows things down.',
    who: 'They win people over with charm, humor and lots of energy.',
    tires: 'Too much small talk and joking when you just want to finish the task.',
    along: 'Enjoy the good mood they bring, and ask to save the fun for after the work.'
};

// freya: mostly green (40% relating), the order is the hexagon order again
const freya = {
    name: 'Freya',
    pictures: {
        arms: 'assets/buddy-arms-freya.webp',
        sleeping: 'assets/buddy-sleeping-freya.webp',
        training: 'assets/buddy-training-freya.webp',
        balloon: 'assets/buddy-balloon-freya.webp',
        bulb: 'assets/looks/freya-bulb.webp',
        cap: 'assets/looks/freya-cap.webp',
        glasses: 'assets/looks/freya-glasses.webp'
    },
    about: 'A warm team player who feels what others need and makes every group feel like home 💚',
    talents: [empathic, teamOriented, neza.talents[3], neza.talents[4], neza.talents[7], communicative, neza.talents[5], neza.talents[1], neza.talents[2], neza.talents[9]],
    drainers: [neza.drainers[4], neza.drainers[3], neza.drainers[2], neza.drainers[0], neza.drainers[1]]
};

// thor: mostly purple (40% forward driven)
const thor = {
    name: 'Thor',
    pictures: {
        arms: 'assets/buddy-arms-thor.webp',
        sleeping: 'assets/buddy-sleeping-thor.webp',
        training: 'assets/buddy-training-thor.webp',
        balloon: 'assets/buddy-balloon-thor.webp',
        bulb: 'assets/looks/thor-bulb.webp',
        cap: 'assets/looks/thor-cap.webp',
        glasses: 'assets/looks/thor-glasses.webp'
    },
    about: 'A focused go-getter who sets big goals, loves a challenge and never gives up 🎯',
    talents: [goalOriented, disciplined, neza.talents[8], neza.talents[9], analytical, neza.talents[0], neza.talents[1], neza.talents[6], competing, teamOriented],
    drainers: [neza.drainers[1], neza.drainers[0], individualDrainer, developingDrainer, charismaticDrainer]
};

// all 3 people in shuffle order, and a memory box with the number of the person you see now (0 = neza)
const people = [neza, freya, thor];
let personNumber = 0;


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

// show the name (in its color), the short text and read more in one of the text spots: reveal, hibernate or profile
function showShort(spot, item) {
    const title = document.getElementById(spot + '-title');
    // only change the title if this spot has one (the profile has no title)
    if (title) {
        title.textContent = item.name + '!';
        title.style.color = 'var(--' + item.colour + ')';
    }
    document.getElementById(spot + '-short').textContent = item.short;
    document.getElementById(spot + '-read-more').classList.remove('hidden');
}

// in order for read more to know what talent was clicked last we need to create a sort of memory box that stores the last clicked talent with let
let currentTalent;

// another memory box of how many drops have landed so far
let landed = 0;

// find all hexagons on the reveal screen via class and on click color the hexagons and show talent names on them according to the persons notebook
const hexagons = document.querySelectorAll('#reveal .hexagon');

hexagons.forEach(function (hexagon, i) {
    hexagon.addEventListener('click', function () {
        const talent = person.talents[i];
        currentTalent = talent;

        // on tap change the text under the buddy to the talent name (in its color) and its short text from the notebook, and show read more
        showShort('reveal', talent);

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
        const startSpot = spotInApp(start.left + start.width / 2, start.top + start.height / 2);
        const startX = startSpot.x;
        const startY = startSpot.y;
        drop.style.left = startX + 'px';
        drop.style.top = startY + 'px';
        document.body.appendChild(drop);

        // find the exact spot of this body part on the buddy, and how far the drop has to fly to get there
        const part = bodyparts[i];
        const buddy = document.querySelector('.buddy').getBoundingClientRect();
        const endSpot = spotInApp(buddy.left + buddy.width * part.x / 100, buddy.top + buddy.height * part.y / 100);
        const endX = endSpot.x;
        const endY = endSpot.y;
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
            // color this body part on every buddy (reveal screen and profile) at the same time
            const layers = document.querySelectorAll('.buddy .' + part.name);
            layers.forEach(function (layer) {
                layer.src = 'assets/buddy/' + talent.colour + '/' + part.name + '.webp';
                layer.classList.add('fade-in');
            });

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


// ========== SUPERPOWER POPUP ==========

const popup = document.getElementById('superpower-popup');

// on read more click set talent color and open the popup
// it is a recipe with a name (openSuperpowerPopup) so the read more on the profile can use the same popup
function openSuperpowerPopup() {
    popup.style.setProperty('--talent', 'var(--' + currentTalent.colour + ')');

    // fill the popup spots with the talent texts from the notebook
    document.getElementById('popup-name').textContent = currentTalent.name;
    document.getElementById('popup-group').textContent = groups[currentTalent.colour];
    document.getElementById('popup-summary').textContent = currentTalent.summary;
    document.getElementById('popup-superpower').textContent = currentTalent.superpower;
    document.getElementById('popup-watch').textContent = currentTalent.watch;
    document.getElementById('popup-try').textContent = currentTalent.tryThis;

    popup.showModal();
}

document.getElementById('reveal-read-more').addEventListener('click', openSuperpowerPopup);

// on x click close the popup
document.getElementById('popup-close').addEventListener('click', function () {
    popup.close();
});


// ========== TALENT MIX POPUP ==========

const mixPopup = document.getElementById('mix-popup');
const colours = ['blue', 'orange', 'green', 'purple'];

// count talent mix does 2 things, behind the scenes (you dont see it happen):
// 1. reads the notebook of the current person: person.talents
// 2. counts the colors, turns them into % and fills all the % spots (popup, profile line and share card, texts and bar widths)
function countTalentMix() {
    // count each color and make it %
    colours.forEach(function (colour) {
        let count = 0;
        person.talents.forEach(function (talent) {
            if (talent.colour === colour) {
                count = count + 1;
            }
        });

        const percent = count * 10;
        document.getElementById('percent-' + colour).textContent = percent + '%';
        document.getElementById('line-' + colour).textContent = percent + '%';

        // the share card bar: same width as the popup bar, but with the % written inside
        const sharePart = document.getElementById('share-' + colour);
        sharePart.style.width = percent + '%';
        sharePart.style.background = 'var(--' + colour + ')';
        sharePart.textContent = percent + '%';

        const bar = document.getElementById('bar-' + colour);
        bar.style.width = percent + '%';
        bar.style.background = 'var(--' + colour + ')';
    });
}

// count right away when the page loads, so the % are ready everywhere from the start
countTalentMix();

// opens the talent mix popup, it gets called when the last drop has landed and the whole buddy is colored
function showTalentMix() {
    mixPopup.showModal();
}

// on x click close the talent mix popup, hide reveal all and show the hibernate button instead
document.getElementById('mix-close').addEventListener('click', function () {
    mixPopup.close();
    document.getElementById('reveal-all').classList.add('hidden');
    document.getElementById('hibernate-btn').classList.remove('hidden');
});


// ========== HIBERNATE ==========

document.getElementById('hibernate-btn').addEventListener('click', function () {
    showScreen('hibernate');
});

document.getElementById('hibernate-back').addEventListener('click', function () {
    showScreen('reveal');
});

// another memory box, this time for the last tapped drainer so its read more knows what to show
let currentDrainer;

// same system as the superpowers: the drainer hexagons are already colored (no ? and no drops), fillPerson writes their names and colors
const drainerHexagons = document.querySelectorAll('.drainer');

drainerHexagons.forEach(function (hexagon, i) {
    // on tap show the drainer name (in its color) and its short text under the buddy, and show read more
    hexagon.addEventListener('click', function () {
        const drainer = person.drainers[i];
        currentDrainer = drainer;
        hexagon.classList.remove('float');
        showShort('hibernate', drainer);
    });
});

// ========== DRAINER POPUP ==========

const drainerPopup = document.getElementById('drainer-popup');

// same system as the superpower popup: on read more click set the color, fill the spots from the notebook and open it
// also a recipe with a name so the read more on the profile can use it too
function openDrainerPopup() {
    drainerPopup.style.setProperty('--talent', 'var(--' + currentDrainer.colour + ')');
    document.getElementById('drainer-name').textContent = currentDrainer.name;
    document.getElementById('drainer-why').textContent = currentDrainer.why;
    document.getElementById('drainer-who').textContent = currentDrainer.who;
    document.getElementById('drainer-tires').textContent = currentDrainer.tires;
    document.getElementById('drainer-along').textContent = currentDrainer.along;
    drainerPopup.showModal();
}

document.getElementById('hibernate-read-more').addEventListener('click', openDrainerPopup);

document.getElementById('drainer-close').addEventListener('click', function () {
    drainerPopup.close();
});


// ========== PROFILE ==========

document.getElementById('finish-btn').addEventListener('click', function () {
    showScreen('profile');
    startShareGuide();
});

// same system as the drainers: fillPerson writes the names and colors, on tap read the current person's notebook
document.querySelectorAll('.profile-talent').forEach(function (hexagon, i) {
    // on tap show the talent name and short text under the tabs
    hexagon.addEventListener('click', function () {
        const talent = person.talents[i];
        currentTalent = talent;
        showShort('profile', talent);
        selectHexagon(hexagon);
    });
});

document.querySelectorAll('.profile-drainer').forEach(function (hexagon, i) {
    // on tap show the drainer name and short text under the tabs
    hexagon.addEventListener('click', function () {
        const drainer = person.drainers[i];
        currentDrainer = drainer;
        showShort('profile', drainer);
        selectHexagon(hexagon);
    });
});

// makes the tapped hexagon bigger and the one before it normal again
function selectHexagon(hexagon) {
    const before = document.querySelector('#profile .selected');
    if (before) {
        before.classList.remove('selected');
    }
    hexagon.classList.add('selected');
}

// puts the text under the tabs back to the start, used when you switch tabs
function resetProfileText() {
    document.getElementById('profile-short').textContent = 'Tap a hexagon to read about it ✨';
    document.getElementById('profile-read-more').classList.add('hidden');
    const before = document.querySelector('#profile .selected');
    if (before) {
        before.classList.remove('selected');
    }
}

// tabs: show one honeycomb and hide the other, and move the navy pill to the tapped tab
const tabSuperpowers = document.getElementById('tab-superpowers');
const tabDrainers = document.getElementById('tab-drainers');

tabSuperpowers.addEventListener('click', function () {
    tabSuperpowers.classList.add('tab-active');
    tabDrainers.classList.remove('tab-active');
    document.getElementById('profile-superpowers').classList.remove('hidden');
    document.getElementById('profile-drainers').classList.add('hidden');
    resetProfileText();
});

tabDrainers.addEventListener('click', function () {
    tabDrainers.classList.add('tab-active');
    tabSuperpowers.classList.remove('tab-active');
    document.getElementById('profile-drainers').classList.remove('hidden');
    document.getElementById('profile-superpowers').classList.add('hidden');
    resetProfileText();
});

// the i button opens the talent mix popup again, to read what the colors mean
document.getElementById('mix-info').addEventListener('click', function () {
    showTalentMix();
});

// read more opens the drainer popup on the drainers tab, otherwise the superpower popup
document.getElementById('profile-read-more').addEventListener('click', function () {
    if (tabDrainers.classList.contains('tab-active')) {
        openDrainerPopup();
    } else {
        openSuperpowerPopup();
    }
});


// ========== SHARE SHEET ==========

const shareSheet = document.getElementById('share-sheet');


document.getElementById('share-btn').addEventListener('click', function () {
    endGuide();
    shareSheet.showModal();
});

document.getElementById('share-close').addEventListener('click', function () {
    shareSheet.close();
});

// tap a color dot: the card gets that dot's background, and the navy ring moves to the tapped dot
document.querySelectorAll('.colour-pick').forEach(function (pick) {
    pick.addEventListener('click', function () {
        document.getElementById('share-card').style.background = pick.style.background;
        document.querySelector('.picked').classList.remove('picked');
        pick.classList.add('picked');
    });
});

// copy link really copies the web address of the app, and the label says copied for a moment
document.getElementById('copy-link').addEventListener('click', function () {
    navigator.clipboard.writeText(window.location.href);
    const label = document.getElementById('copy-label');
    label.textContent = 'Copied! ✓';
    setTimeout(function () {
        label.textContent = 'Copy link';
    }, 1500);
});


// ========== GOALS TOUR ==========

// 2 memory boxes: did the train guide already show, and did the user skip the tour
let trainGuideDone = false;
let tourSkipped = false;

// these memory boxes become true after the guide shows the first time, or after you press skip
let shareGuideDone = false;

// first time on the profile: the screen goes dark and the share button floats with a bubble
function startShareGuide() {
    if (shareGuideDone || tourSkipped) {
        return;
    }
    shareGuideDone = true;

    // wait 0.7 seconds after the profile opens, then the card starts popping
    setTimeout(function () {
        document.querySelector('.profile-card').classList.add('popping');
    }, 700);

    // wait 3 seconds so you can look at your profile first, and skip the guide if you already left the profile or opened share yourself (or already shared)
    setTimeout(function () {
        if (!document.getElementById('profile').classList.contains('active') || shareSheet.open || trainGuideDone) {
            return;
        }
        document.getElementById('share-btn').classList.add('float', 'guiding');
        document.getElementById('share-bubble').classList.remove('hidden');
        document.getElementById('train-spotlight').classList.remove('hidden');
    }, 3000);
}

// when the share sheet closes the first time, the screen goes dark and goals in the navbar floats with a bubble
shareSheet.addEventListener('close', function () {
    if (trainGuideDone || tourSkipped) {
        return;
    }
    trainGuideDone = true;
    document.getElementById('nav-goals').classList.add('float', 'guiding');
    document.getElementById('goals-bubble').classList.remove('hidden');
    document.getElementById('train-spotlight').classList.remove('hidden');
});

// a recipe that turns the spotlight off again: no dark layer, no bubbles, nothing glowing
function endGuide() {
    document.getElementById('share-btn').classList.remove('float', 'guiding');
    document.getElementById('share-bubble').classList.add('hidden');
    document.getElementById('nav-goals').classList.remove('float', 'guiding');
    document.getElementById('goals-bubble').classList.add('hidden');
    document.getElementById('train-spotlight').classList.add('hidden');
    document.querySelectorAll('.tour-bubble').forEach(function (bubble) {
        bubble.classList.add('hidden');
    });
    const focus = document.querySelector('.tour-focus');
    if (focus) {
        focus.classList.remove('tour-focus');
    }
    const place = document.querySelector('.tour-place');
    if (place) {
        place.classList.remove('tour-place');
    }
    document.querySelectorAll('.goal-card .float').forEach(function (button) {
        button.classList.remove('float');
    });
}

// skip: turn the spotlight off and remember it, so the goals guide steps are skipped too
document.getElementById('skip-tour').addEventListener('click', function () {
    tourSkipped = true;
    endGuide();
});

// tapping goals in the navbar turns the spotlight off, and the tour goes on on the goals screen
document.getElementById('nav-goals').addEventListener('click', function () {
    endGuide();
});


// ========== NAVBAR ==========

// instant reveal: does what tapping all 10 hexagons does, but at once and without the drops
function revealEverything() {
    hexagons.forEach(function (hexagon, i) {
        if (hexagon.classList.contains('revealed')) {
            return;
        }
        const talent = person.talents[i];
        const part = bodyparts[i];

        hexagon.textContent = talent.name;
        hexagon.style.background = 'var(--' + talent.colour + ')';
        hexagon.classList.add('revealed');
        hexagon.classList.remove('float', 'hint');

        document.querySelectorAll('.buddy .' + part.name).forEach(function (layer) {
            layer.src = 'assets/buddy/' + talent.colour + '/' + part.name + '.webp';
        });
    });
}

// profile btn opens profile screen and calls the instant reveal
document.getElementById('nav-profile').addEventListener('click', function () {
    revealEverything();
    showScreen('profile');
    startShareGuide();
});


// ========== GOALS ==========

// goals in the navbar opens the goals screen
document.getElementById('nav-goals').addEventListener('click', function () {
    showScreen('goals');
    startGoalsTour();
});

// the 3 goal tabs: turn all tabs and lists off, then turn on the tapped one (same idea as the navbar)
const goalTabs = ['explore', 'training', 'trophies'];

function showGoalTab(name) {
    goalTabs.forEach(function (tab) {
        document.getElementById('tab-' + tab).classList.remove('tab-active');
        document.getElementById('list-' + tab).classList.add('hidden');
    });
    document.getElementById('tab-' + name).classList.add('tab-active');
    document.getElementById('list-' + name).classList.remove('hidden');
}

goalTabs.forEach(function (tab) {
    document.getElementById('tab-' + tab).addEventListener('click', function () {
        showGoalTab(tab);
    });
});


// what your buddy gets for each goal (the card id is the label, like in the groups list)
const rewards = {
    'goal-starter': 'a balloon dog 🎈',
    'goal-innovative': 'a light bulb headband 💡',
    'goal-developing': 'a coach cap with whistle 🧢',
    'goal-optimistic': 'cool sunglasses 🕶️'
};

// which closet item each goal unlocks
const rewardItems = {
    'goal-starter': 'balloon',
    'goal-innovative': 'bulb',
    'goal-developing': 'cap',
    'goal-optimistic': 'glasses'
};

// 2 memory boxes: how many goals you reached (the streak) and which goal card you just marked as done
let streak = 0;
let currentGoal;

// show the grey hint in training and trophies only when that list is empty
function updateEmptyNotes() {
    if (document.getElementById('training-cards').children.length > 0) {
        document.getElementById('training-empty').classList.add('hidden');
    } else {
        document.getElementById('training-empty').classList.remove('hidden');
    }
    if (document.getElementById('trophy-cards').children.length > 0) {
        document.getElementById('trophies-empty').classList.add('hidden');
    }
}

// every goal card has one button that does 3 jobs:
// add moves the card to training, then the same button says mark as done and opens the reward popup,
// or for the idea bank and praise diary goals it says open, and opens that goal's own screen
document.querySelectorAll('.goal-card').forEach(function (card) {
    const button = card.querySelector('.add-btn');
    button.addEventListener('click', function () {
        const journal = journalFor(card);
        if (button.classList.contains('open-btn')) {
            showScreen(journals[journal].screen);
        } else if (button.classList.contains('done-btn')) {
            currentGoal = card;
            openRewardPopup();
        } else {
            document.getElementById('training-cards').appendChild(card);
            card.classList.add('in-training');
            if (journal) {
                button.textContent = journals[journal].open;
                button.classList.add('open-btn');
                updateJournalCount(journal);
            } else {
                button.textContent = 'Mark as done ✓';
                button.classList.add('done-btn');
            }
            updateEmptyNotes();
            showGoalTab('training');
            if (card.classList.contains('tour-focus')) {
                document.getElementById('tour-step-1').classList.add('hidden');
                document.getElementById('tour-step-2').classList.remove('hidden');
                document.getElementById('tab-explore').classList.remove('tour-place');
                document.getElementById('tab-training').classList.add('tour-place');
            }
        }
    });
});


// ========== GOAL REACHED POPUP ==========

const rewardPopup = document.getElementById('reward-popup');

// fill the popup with this goal's reward, and show the buddy wearing it
function openRewardPopup() {
    let text = 'Your buddy got ' + rewards[currentGoal.id];
    if (streak === 0) {
        text = text + '\nand your first streak 🔥';
    } else {
        text = text + '\nand your streak grows 🔥';
    }
    document.getElementById('reward-text').textContent = text;

    document.getElementById('reward-img').src = person.pictures[rewardItems[currentGoal.id]];
    rewardPopup.showModal();
}

// close the popup, unlock the item in the closet (and put it on if you chose that), streak +1, and the card moves to trophies
function finishGoal(putOn) {
    rewardPopup.close();

    const item = rewardItems[currentGoal.id];
    unlockItem(item);
    if (putOn) {
        setItem(item, true);
    }

    streak = streak + 1;
    document.getElementById('streak').textContent = streak + ' 🔥';

    // the idea bank and praise diary goals are ongoing: they get a trophy copy and the next level starts
    const journal = journalFor(currentGoal);
    if (journal) {
        addTrophyCopy(currentGoal);
        nextLevel(journal);
        return;
    }

    currentGoal.querySelector('.add-btn').remove();
    currentGoal.classList.remove('in-training');
    currentGoal.querySelector('.goal-tag').textContent = 'You got: ' + rewards[currentGoal.id];
    const trophy = document.createElement('span');
    trophy.className = 'trophy';
    trophy.textContent = '🏆';
    currentGoal.appendChild(trophy);

    document.getElementById('trophy-cards').appendChild(currentGoal);
    updateEmptyNotes();
    showGoalTab('trophies');

    if (currentGoal.classList.contains('tour-focus')) {
        document.getElementById('tour-step-2').classList.add('hidden');
        document.getElementById('tour-step-3').classList.remove('hidden');
        document.getElementById('tab-training').classList.remove('tour-place');
        document.getElementById('tab-trophies').classList.add('tour-place');
    }
}

// put it on: the buddy wears the reward right away. save it: it waits in the closet
document.getElementById('reward-yay').addEventListener('click', function () {
    finishGoal(true);
});

document.getElementById('reward-save').addEventListener('click', function () {
    finishGoal(false);
});


// ========== GOALS TOUR STEPS ==========

// memory box: did the goals tour already run
let goalsTourDone = false;

// first time on goals: the starter card glows on top of the dark layer, its add button floats, and bubble 1 shows
// step 2 (after add) and step 3 (after yay) are switched on in the add and yay code above
function startGoalsTour() {
    if (goalsTourDone || tourSkipped) {
        return;
    }
    goalsTourDone = true;
    showGoalTab('explore');
    const starter = document.getElementById('goal-starter');
    starter.classList.add('tour-focus');
    starter.querySelector('.add-btn').classList.add('float');
    document.getElementById('tour-step-1').classList.remove('hidden');
    document.getElementById('tab-explore').classList.add('tour-place');
    document.getElementById('train-spotlight').classList.remove('hidden');
}

// let's go: the tour is over, lights back on, and back to explore to pick the next goal
document.getElementById('tour-done').addEventListener('click', function () {
    endGuide();
    showGoalTab('explore');
});


// ========== CLOSET ==========

const closetSheet = document.getElementById('closet-sheet');

// the closet notebook: for each item, is it unlocked and is the buddy wearing it
const closet = {
    balloon: { unlocked: false, wearing: false },
    bulb: { unlocked: false, wearing: false },
    cap: { unlocked: false, wearing: false },
    glasses: { unlocked: false, wearing: false }
};

// put an item on or off on every buddy (profile, share card and closet) at once: the balloon dog is its own picture, the other items change the look picture
function setItem(item, on) {
    closet[item].wearing = on;
    document.querySelectorAll('.' + item + '-layer').forEach(function (layer) {
        if (on) {
            layer.classList.remove('hidden');
        } else {
            layer.classList.add('hidden');
        }
    });
    showLook();
    if (on) {
        document.getElementById('item-' + item).classList.add('wearing');
    } else {
        document.getElementById('item-' + item).classList.remove('wearing');
    }
}

// pick the look picture that fits what the buddy is wearing (one picture for every mix, like the 8 closet pictures in figma)
function showLook() {
    let look = person.name.toLowerCase();
    if (closet.bulb.wearing) {
        look = look + '-bulb';
    }
    if (closet.cap.wearing) {
        look = look + '-cap';
    }
    if (closet.glasses.wearing) {
        look = look + '-glasses';
    }
    document.querySelectorAll('.look').forEach(function (buddy) {
        buddy.src = 'assets/looks/' + look + '.webp';
    });
}

// reaching a goal unlocks its item in the closet
function unlockItem(item) {
    closet[item].unlocked = true;
    document.getElementById('item-' + item).classList.remove('locked');
}

// tap an item in the closet: if it is unlocked, put it on or take it off (! means the opposite)
['balloon', 'bulb', 'cap', 'glasses'].forEach(function (item) {
    document.getElementById('item-' + item).addEventListener('click', function () {
        if (closet[item].unlocked) {
            setItem(item, !closet[item].wearing);
        }
    });
});

document.getElementById('closet-btn').addEventListener('click', function () {
    closetSheet.showModal();
});

document.getElementById('closet-close').addEventListener('click', function () {
    closetSheet.close();
});

document.getElementById('closet-keep').addEventListener('click', function () {
    closetSheet.close();
});


// ========== GOAL SCREENS (IDEA BANK + PRAISE DIARY) ==========

// a notebook for each goal screen: which goal card it belongs to, its words, and 2 memory boxes (count and level)
const journals = {
    ideas: {
        goal: 'goal-innovative',
        screen: 'idea-bank',
        open: 'Open your idea bank ›',
        tag: 'Innovative',
        level: 'Innovation level ',
        unit: 'ideas',
        slot: 'Idea',
        emoji: '💡',
        count: 0,
        round: 1
    },
    notes: {
        goal: 'goal-developing',
        screen: 'praise-diary',
        open: 'Open your praise diary ›',
        tag: 'Developing',
        level: 'Developing level ',
        unit: 'notes',
        slot: 'Note',
        emoji: '💬',
        count: 0,
        round: 1
    }
};

// which goal screen belongs to this card: ideas, notes, or nothing (null) for the other goals
function journalFor(card) {
    if (card.id === journals.ideas.goal) {
        return 'ideas';
    }
    if (card.id === journals.notes.goal) {
        return 'notes';
    }
    return null;
}

// write "1 of 3 ideas" on the goal screen and on its training card, fill the card bar, and show the level on the card
function updateJournalCount(name) {
    const j = journals[name];
    const card = document.getElementById(j.goal);
    document.getElementById(name + '-count').textContent = j.count + ' of 3 ' + j.unit;
    card.querySelector('.goal-count').textContent = j.count + ' of 3 ' + j.unit;
    card.querySelector('.goal-fill').style.width = j.count / 3 * 100 + '%';
    let level = j.level + j.round;
    if (j.round > 1) {
        level = level + ' 🌟';
    }
    card.querySelector('.goal-tag').textContent = level;
}

// save: take the typed text, put it in the next empty slot, fill one bar, and empty the input fields
function saveEntry(name) {
    const j = journals[name];
    let text = document.getElementById(name + '-text').value;
    if (text === '' || j.count === 3) {
        return;
    }
    if (name === 'notes') {
        text = document.getElementById('notes-friend').value + ': “' + text + '”';
        document.getElementById('notes-friend').value = '';
    }
    document.getElementById(name + '-text').value = '';

    j.count = j.count + 1;
    const slot = document.getElementById(name + '-slot-' + j.count);
    slot.textContent = j.emoji + ' ' + text;
    slot.classList.add('filled');
    document.getElementById(name + '-bar-' + j.count).classList.add('filled');
    updateJournalCount(name);
}

// the reached goal gets a copy in trophies, the real card stays in training because the goal goes on
function addTrophyCopy(card) {
    const copy = card.cloneNode(true);
    copy.removeAttribute('id');
    copy.classList.remove('in-training');
    copy.querySelector('.add-btn').remove();
    copy.querySelector('.goal-tag').textContent = 'You got: ' + rewards[card.id];
    const trophy = document.createElement('span');
    trophy.className = 'trophy';
    trophy.textContent = '🏆';
    copy.appendChild(trophy);
    document.getElementById('trophy-cards').appendChild(copy);
    updateEmptyNotes();
}

// next level: the filled slots move to the past list under "level 1 ideas ✓", the slots and bars start empty again
function nextLevel(name) {
    const j = journals[name];
    const past = document.getElementById(name + '-past');
    const title = document.createElement('h3');
    title.textContent = 'Level ' + j.round + ' ' + j.unit + ' ✓';
    past.appendChild(title);

    for (let n = 1; n <= 3; n = n + 1) {
        const slot = document.getElementById(name + '-slot-' + n);
        if (slot.classList.contains('filled')) {
            const saved = document.createElement('p');
            saved.className = 'slot filled';
            saved.textContent = slot.textContent;
            past.appendChild(saved);
        }
        slot.textContent = j.slot + ' ' + n;
        slot.classList.remove('filled');
        document.getElementById(name + '-bar-' + n).classList.remove('filled');
    }
    past.classList.remove('hidden');

    j.round = j.round + 1;
    j.count = 0;
    document.getElementById(name + '-level').textContent = j.level + j.round + ' 🌟';
    updateJournalCount(name);
}

// wire both goal screens with the same recipes: save, goal achieved and back
['ideas', 'notes'].forEach(function (name) {
    document.getElementById(name + '-save').addEventListener('click', function () {
        saveEntry(name);
    });
    document.getElementById(name + '-achieved').addEventListener('click', function () {
        currentGoal = document.getElementById(journals[name].goal);
        openRewardPopup();
    });
    document.getElementById(name + '-back').addEventListener('click', function () {
        showScreen('goals');
    });
});


// ========== SHUFFLE ==========

// write the current person everywhere: hello, name, about, the % and the hexagons on hibernate and profile
function fillPerson() {
    document.querySelectorAll('.hello-name').forEach(function (hello) {
        hello.textContent = 'Hi ' + person.name + ' 👋';
    });
    document.getElementById('profile-name').textContent = person.name;
    document.getElementById('profile-about').textContent = person.about;
    document.getElementById('share-name').textContent = person.name;
    document.getElementById('share-about').textContent = person.about;
    countTalentMix();

    // swap the flat pictures to this person's colors
    showLook();
    document.querySelector('.mix-band img').src = person.pictures.arms;
    document.querySelector('.sleeping-buddy').src = person.pictures.sleeping;
    document.querySelector('.goals-hero img').src = person.pictures.training;

    document.querySelectorAll('.profile-talent').forEach(function (hexagon, i) {
        hexagon.textContent = person.talents[i].name;
        hexagon.style.background = 'var(--' + person.talents[i].colour + ')';
    });
    document.querySelectorAll('.drainer').forEach(function (hexagon, i) {
        hexagon.textContent = person.drainers[i].name;
        hexagon.style.background = 'var(--' + person.drainers[i].colour + ')';
    });
    document.querySelectorAll('.profile-drainer').forEach(function (hexagon, i) {
        hexagon.textContent = person.drainers[i].name;
        hexagon.style.background = 'var(--' + person.drainers[i].colour + ')';
    });
}

// put the reveal and hibernate screens back to the start: grey buddy, ? hexagons, first texts
function resetReveal() {
    hexagons.forEach(function (hexagon, i) {
        hexagon.textContent = '?';
        hexagon.style.background = '';
        hexagon.classList.remove('revealed');
        if (i === 0) {
            hexagon.classList.add('float', 'hint');
        }
    });
    bodyparts.forEach(function (part) {
        document.querySelectorAll('.buddy .' + part.name).forEach(function (layer) {
            layer.src = 'assets/buddy/white/' + part.name + '.webp';
        });
    });
    landed = 0;

    const revealTitle = document.getElementById('reveal-title');
    revealTitle.textContent = 'Tap a hexagon to reveal your superpowers ✨';
    revealTitle.style.color = '';
    document.getElementById('reveal-short').textContent = 'These are the talents that give you energy and satisfaction ⚡';
    document.getElementById('reveal-read-more').classList.add('hidden');
    document.getElementById('reveal-all').classList.remove('hidden');
    document.getElementById('hibernate-btn').classList.add('hidden');

    const hibernateTitle = document.getElementById('hibernate-title');
    hibernateTitle.textContent = 'Tap a hexagon to read about your energy drainers';
    hibernateTitle.style.color = '';
    document.getElementById('hibernate-short').textContent = 'These drain your energy. That\'s okay, knowing them helps you plan around them 😌';
    document.getElementById('hibernate-read-more').classList.add('hidden');

    resetProfileText();
}

// shuffle: go to the next person (after the last one, back to the first), start their reveal fresh and fill in their notebook
// on the reveal screen you reveal them yourself, on every other screen they are revealed right away
document.querySelectorAll('.shuffle').forEach(function (button) {
    button.addEventListener('click', function () {
        personNumber = personNumber + 1;
        if (personNumber === people.length) {
            personNumber = 0;
        }
        person = people[personNumber];

        resetReveal();
        fillPerson();
        if (!document.getElementById('reveal').classList.contains('active')) {
            revealEverything();
        }
    });
});

// fill in the first person (neza) when the page loads
fillPerson();
