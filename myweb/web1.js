
const mybuttons1 = document.getElementById('mybuttons1');
const mybuttons2 = document.getElementById('mybuttons2');
const mybuttons3 = document.getElementById('mybuttons3');
const mybuttons4 = document.getElementById('mybuttons4');
const mybuttons5 = document.getElementById('mybuttons5');
const mybuttons6 = document.getElementById('mybuttons6');
const mybuttons7 = document.getElementById('mybuttons7');
const mybuttons8 = document.getElementById('mybuttons8');

mybuttons1.addEventListener('click', () => {
    window.location.href = 'https://stock.adobe.com/search?k=ganesh';
});

mybuttons2.addEventListener('click', () => {
    window.location.href = 'https://stock.adobe.com/search?k=mahadev';
});

mybuttons3.addEventListener('click', () => {
    window.location.href = 'https://stock.adobe.com/search?k=radha';
});

mybuttons4.addEventListener('click', () => {
    window.location.href = 'https://stock.adobe.com/search?k=parvati';
});

mybuttons5.addEventListener('click', () => {
    window.location.href = 'https://stock.adobe.com/search?k=lord+ram';
});

mybuttons6.addEventListener('click', () => {
    window.location.href = 'https://stock.adobe.com/search?k=saraswati';
});

mybuttons7.addEventListener('click', () => {
    window.location.href = 'https://stock.adobe.com/search?k=krishna';
});

mybuttons8.addEventListener('click', () => {
    window.location.href = 'https://stock.adobe.com/search?k=lord+hanuman';
});




const searchInput = document.getElementById('wall');

searchInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {

        const value = searchInput.value.trim().toLowerCase();

        if (value === "ganesh") {
            window.location.href = "https://stock.adobe.com/search?k=ganesh";
        } 
        else if (value === "mahadev") {
            window.location.href = "https://stock.adobe.com/search?k=mahadev";
        } 
        else if (value === "radha") {
            window.location.href = "https://stock.adobe.com/search?k=radha";
        } 
        else if (value === "parvati") {
            window.location.href = "https://stock.adobe.com/search?k=parvati";
        } 
        else if (value === "ram") {
            window.location.href = "https://stock.adobe.com/search?k=lord+ram";
        } 
        else if (value === "saraswati") {
            window.location.href = "https://stock.adobe.com/search?k=saraswati";
        } 
        else if (value === "krishna") {
            window.location.href = "https://stock.adobe.com/search?k=krishna";
        } 
        else if (value === "hanuman") {
            window.location.href = "https://stock.adobe.com/search?k=lord+hanuman";
        } 
        else {
            alert("No matching wallpaper found ");
        }
    }
});
