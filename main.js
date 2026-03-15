let calculatePortions = document.querySelector('#calculatePortions');
let quantities = document.querySelectorAll('.quantities');

let tabelle = document.getElementById('ingredientsTable');
let zeilen = tabelle.querySelectorAll('tr');
let ersteZelle;
let ersteElemente = [];
zeilen.forEach(zeile => {
    ersteZelle = zeile.querySelector('td');
    if (ersteZelle) {
        ersteElemente.push(parseFloat(ersteZelle.textContent));
    }
});
// console.log(ersteElemente);

calculatePortions.addEventListener('click', () => {
    let numberOfPortions = parseInt(document.getElementById('numberOfPortions').value);
    if (true && numberOfPortions > 0 && numberOfPortions <= 20) {
        for (let index = 0; index < ersteElemente.length; index++) {
            let element = ersteElemente[index];
            let calculateQuantities = (element / 4) * numberOfPortions;
            // console.log(calculateQuantities);
            // console.log(element);
            document.getElementById('numberOfPortions').value = numberOfPortions;
            quantities[index].innerHTML = calculateQuantities;
        }
    } else {
        console.log('fehler')
        // document.getElementById('numberOfPortions').innerHTML = 4;
        // createHTMLFehler();
    }

});


// function createHTMLFehler() {
//     let
// }
function navBarButton(x) {
    x.classList.toggle("change");
}

function navbarFunction() {
    let elements = document.getElementById('mobileLinks');
    elements.classList.toggle('nav_disable');
}



// console.log(ersteElemente);

// console.log(ersteElemente);

