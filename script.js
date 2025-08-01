function gebqs(selector) {
    return document.querySelector(selector);
}
const text = gebqs('#text');
const button = gebqs('#button');
const critbutton = gebqs('#critbutton');
const cpsbutton = gebqs('#cpsbutton');
const multiplierButton = gebqs('#multiplierbutton');
const cps = setInterval(function() {
    if(activatecps === true) {
        clicks += 1 * multiplier;
        text.textContent = `clicks: ${clicks}, multiplier: ${multiplier}`;
    }
}, 1000);
let criticals = false;
let clicks = 0;
let multiplier = 1;
let activatecps = false;
button.addEventListener('click', function() {
    if(criticals === true && Math.random() < 0.2){
        clicks += 2 * multiplier;
        text.textContent = `clicks: ${clicks}, multiplier: ${multiplier}`;
    } else {
        clicks += 1 * multiplier;
        text.textContent = `clicks: ${clicks}, multiplier: ${multiplier}`;
    }
});
multiplierButton.addEventListener('click', function() {
    if(clicks >= 75) {
        multiplier += 1;
        clicks -= 75;
    };
    text.textContent = `clicks: ${clicks}, multiplier: ${multiplier}`;
});
critbutton.addEventListener('click', function() {
    if(clicks >= 500){
        criticals = !criticals;
    }
    if(criticals) {
        critbutton.textContent = criticals;
    } else {
        critbutton.textContent = criticals;
    }
    text.textContent = `clicks: ${clicks}, multiplier: ${multiplier}`;
})
cpsbutton.addEventListener('click', function() {
    if(clicks >= 750){
        activatecps = !activatecps;
    }
    if(activatecps) {
        cpsbutton.textContent = activatecps;
        clicks -= 750;
    } else {
        critbutton.textContent = activatecps;
    }
    text.textContent = `clicks: ${clicks}, multiplier: ${multiplier}`;
})
const datetext = document.querySelector('#datetext');
const now = new Date();
const year = now.getFullYear();
const month = now.getMonth() + 1;
const day = now.getDate();
const hours24 = now.getHours();
const minute = now.getMinutes();
const hours12 = hours24 % 12 || 12
const ampm = hours24 >= 12 ? 'PM' : 'AM'
const formattedMinutes = minute.toString().padStart(2, '0');
datetext.textContent = `Play date: ${year}/${month}/${day}/${hours12}:${formattedMinutes}/${ampm}`;