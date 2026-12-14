// ========== ACTIVE SCREEN SETUP ==========

// switch the active screen mode from loading to reveal in 10s
setTimeout(function () {
    document.getElementById('loading').classList.remove('active');
    document.getElementById('reveal').classList.add('active');
}, 10000);


// ========== NEZA ==========

// const works as a notebook about neza and lists nezas talents and their colors
// the list also numbers the talents by order
const neza = {
    name: 'Neza',
    talents: [
        { name: 'Contextual oriented', colour: 'blue' },
        { name: 'Innovative', colour: 'blue' },
        { name: 'Learning oriented', colour: 'blue' },
        { name: 'Individual oriented', colour: 'green' },
        { name: 'Developing', colour: 'green' },
        { name: 'Optimistic', colour: 'orange' },
        { name: 'Optimizing', colour: 'orange' },
        { name: 'Charismatic', colour: 'orange' },
        { name: 'Problem solving', colour: 'purple' },
        { name: 'Principled', colour: 'purple' }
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


// ========== REVEAL ==========

// find all hexagons via class and on click color the hexagons and show talent names on them according to the persons notebook
const hexagons = document.querySelectorAll('.hexagon');

hexagons.forEach(function (hexagon, i) {
    hexagon.addEventListener('click', function () {

        // if this hexagon is already revealed do nothing, so tapping twice dont send a second drop
        if (hexagon.classList.contains('revealed')) {
            return;
        }

        const talent = neza.talents[i];
        hexagon.textContent = talent.name;
        hexagon.style.background = 'var(--' + talent.colour + ')';
        hexagon.classList.add('revealed');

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
