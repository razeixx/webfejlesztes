/*
console.log("Ez egy konzolos üzenet a külső js fájlból!");

*/ 

// console.warn("Ez egy figyelmeztetés a külső js fájlból! konzolos üzenet!");

// console.error("Ez egy hibaüzenet a külső js fájlból! konzolos üzenet!");

/*console.log(24)
console.log(5 * 5)

console.log("Csontos", "Fanni");
console.log("Csontos" + " " + "Fanni");
console.log("5" + 5);
console.log(`5*5 = ${5*5}`);  //backtick -> altgr + 7. arra jó, hogy a változókat ki tudjuk írni a szövegbe

let nev = "Csontos Fanni";      // egyszer kap erteket es meg lehet valtoztatni
const PI = 3.14;                // egyszer kap erteket es nem lehet megvaltoztatni
var szoveg = "Ez egy szöveg";

// PI = 6.99;
nev = "Michael Jackson";
console.log(nev);

let keresztnev;
console.log(keresztnev);

keresztnev = null;
console.log(keresztnev);

console.log(1/0); */

// string
// number
// boolean (true or false)
// null -> semmi, de kontrolláltan semmi
// undefined -> semmi, még nem kaptunk értéket (ándifájnd)
// infinity / -infinity -> végtelen és negatív végtelen --- pl 0-val való osztáskor
        //console.log(1/0);

// NaN -> Not a Number --- pl 0-val való osztáskor, vagy string és number összeadása
        //console.log("a" / 10);

/* // object -> kulcs-érték párok gyűjteménye
   // array -> rendezett elemek listája */


/*console.log(false);
console.log(5<10);
console.log();*/

// Kérjük be a felhasználó nevét és írjunk ki egy üzenetet neki
/* nev = prompt("Kérem a nevét!: ");
console.log(`Üdvözlöm ${nev}!`);

// alert() -> figyelmeztető üzenet
alert(`Üdvözlöm ${nev}!`); */

// --- alkalmazas ami bekeri a: -vezeteknev, -keresztnev, -kor, majd kiirja a teljes nevet, a szuletesi evet es hogy hany eves lesz 5 ev mulva es az milyen ev.

let vezeteknev = prompt("Kérem a vezetéknevét: ");
let keresztnev = prompt("Kérem a keresztnevét: ");
let kor = prompt("Kérem a korát: ");

console.log(`Üdvözlöm ${vezeteknev} ${keresztnev}`);
console.log(`A születési éve: ${2026 - Number(kor)}`);
console.log(`5 év múlva ${Number(kor) + 5} éves lesz.`);
console.log(`Az év: ${2026 + 5}`);
