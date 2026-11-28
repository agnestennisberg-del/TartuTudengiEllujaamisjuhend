const varvid = ["roosa", "pruun", "vanill"];

// Salvestame õppenõuanded järjendisse
const nouanded = ["Ära muretse, kui pärast pausi on osa materjalist ununenud, sest pingutus meenutamisel kinnistab teadmisi. Enne konspekti avamist pane mälu järgi kirja kõik, mida mäletad, ja täida lüngad alles seejärel.", "Väsimus ja ärevus koormavad töömälu, mistõttu ka parimate õppemeetodite kasutamine võib olla raskendatud. Maga 7-9 tundi öösel ning tee õppimise vahel lühikesi ekraanivabu liikumis- või puhkepause, et aju taastada.", "Ära piira end ühe kindla õppimisstiiliga, sest teadus seda ei toeta. Kombineeri hoopis erinevaid viise: seo sõnad jooniste ja skeemidega ning tuleta õpitut aktiivselt meelde.", "Kohanda oma õppimisviis konkreetse aine mahu ja eksamivormiga, sest vanad võtted ei pruugi igal pool toimida. Lahenda harjutusküsimusi regulaarselt kogu semestri vältel ning hajuta kordamine mitme päeva peale.", "Ära lahenda sama ülesannet mitu korda järjest. Otsi või mõtle välja vähemalt kolm erinevat näidet ning harjuta nende lahendamist peast, et oskaksid teadmisi uutes olukordades rakendada.", "Liiga kerge õppimine ei pruugi anda püsivaid tulemusi: proovi ülesandeid esmalt ise lahendada ja küsi tehisarult abi alles siis, kui oled kinni jäänud. Hajuta kordamine mitmele päevale ning lahenda erinevat tüüpi ülesandeid läbisegi.", "Ajaplaneerimist saab järjepidevalt harjutades parandada. Pane kirja, kuhu su aeg tegelikult kulub, loo endale kindel rutiin ning märgi tähtsad tähtajad ja õppimisajad kalendrisse.", "Tutvu materjaliga enne tundi ja pane kirja ebaselged kohad, et saaksid tunnis aktiivselt kaasa mõelda. Osale võimalusel aruteludes ja ülesannete lahendamises, sest nii saad kohe tagasisidet.", "Vaimne pingutus on loomulikult väsitav, mistõttu ei tähenda raskustunne või pausivajadus laiskust. Õpi lühemate ja värskemate tsüklitena, tee regulaarselt puhkepause ning kasuta tõhusaid võtteid, näiteks mälust meenutamist, isegi kui need tunduvad esialgu raskemad.", "Pane nädala jooksul kirja, kuidas sa tegelikult õpid, ning asenda osa markeerimisest ja ümberkirjutamisest mälust meenutamisega. Selgita materjali enda sõnadega ja hajuta kordamine mitmele päevale."];
const nouandeTekst = document.querySelector(".study-tip");
const nouandeNupp = document.querySelector(".next-tip");

// Funktsioon, mis vahetab õppenõuannet juhuslikult
let eelmineIndeks = -1;
function vahetaNouannet() {
  let juhuslikIndeks = Math.floor(Math.random() * nouanded.length);
  while (juhuslikIndeks === eelmineIndeks) {
    juhuslikIndeks = Math.floor(Math.random() * nouanded.length);
  }
  eelmineIndeks = juhuslikIndeks;
  nouandeTekst.textContent = nouanded.at(juhuslikIndeks);
}

// Lisame nupule klikkimise sündmuse kuulaja, mis käivitab vahetaNouannet funktsiooni
nouandeNupp.addEventListener("click", vahetaNouannet);

const motteterad = ["Parim põhjus kooli minna on avastada, kui palju sa tegelikult veel ei tea. - Pico Iyer", "Õppimise juures on kõige ilusam see, et keegi ei saa seda sinult ära võtta. - B.B. King", "Õppimine ei ole õpetamise tulemus, vaid õppija enda tegevuse tulemus. - John Holt", "Õpetades õpivad inimesed ise. - Seneca noorem", "Õppimine ilma mõtlemiseta on raisatud vaev; mõtlemine ilma õppimiseta on ohtlik. - Konfutsius", "Väikesed ülesanded annavad suure tulemuse. - Bayard Taylor", "Mõistus ei ole anum, mida täita, vaid tuli, mida süüdata. - Plutarchos", "Ära lase sel, mida sa ei oska, segada seda, mida sa oskad. - John Wooden", "Iga asjatundja on kunagi olnud algaja.", "Motivatsioon paneb sind alustama, harjumus aitab edasi minna. - Jim Ryun", "Edu on korduvate väikeste pingutuste summa. - R. Collier", "Sa oled julgem, kui usud, tugevam, kui paistad, ja targem, kui arvad. - A.A. Milne", "Kes küsib, on viis minutit rumal; kes ei küsi, jääb rumalaks igavesti.", "Iga tudeng teab, kui oluline on kell 23:59.", "Kui tähtaeg pole homme, pole täna tegemise päev.", "Tudengi jaoks pole suuremat lohutust kui kursusekaaslase lause: 'Ma pole ka alustanud.'", ];
const motteteraTekst = document.querySelector(".quote-text");

// Funktsioon, mis vahetab mõttetera juhuslikult
function vahetaTera() {
  const juhuslikIndeks = Math.floor(Math.random() * motteterad.length);
  motteteraTekst.textContent = motteterad.at(juhuslikIndeks);
}
vahetaTera();

const ilmaURL = "https://api.open-meteo.com/v1/forecast?latitude=58.3806&longitude=26.7251&current=temperature_2m,weather_code&timezone=auto&forecast_days=1"

async function hangiIlm() {
  const tempTekst = document.querySelector(".weather-temp");
  const descTekst = document.querySelector(".weather-desc");
  const icon = document.querySelector(".weather-icon");
  try {
    const vastus = await fetch(ilmaURL);

    if (vastus.ok === false) {
      throw new Error("Viga!");
    }
    const andmed = await vastus.json();
    const temperatuur = andmed.current.temperature_2m;
    tempTekst.textContent = temperatuur + "°C";
    const weather_code = andmed.current.weather_code;
    if (weather_code === 51 || weather_code === 53 || weather_code === 55) {
      descTekst.textContent = "Uduvihm";
      icon.src = "images/cloud-rain.svg";
    } else if (weather_code === 56 || weather_code === 57) {
      descTekst.textContent = "Jäätuv uduvihm";
      icon.src = "images/cloud-rain.svg";
    } else if (weather_code === 0) {
      descTekst.textContent = "Selge taevas";
      icon.src = "images/sun.svg";
    } else if (weather_code === 1 || weather_code === 2 || weather_code === 3) {
      descTekst.textContent = "Pilvine";
      icon.src = "images/cloud.svg";
    } else if (weather_code === 61 || weather_code === 63 || weather_code === 65) {
      descTekst.textContent = "Vihm";
      icon.src = "images/cloud-rain.svg";
    } else if (weather_code === 66 || weather_code === 67) {
      descTekst.textContent = "Jäätuv vihm";
      icon.src = "images/cloud-rain.svg";
    } else if (weather_code === 71 || weather_code === 73 || weather_code === 75) {
      descTekst.textContent = "Lumi";
      icon.src = "images/cloud-snow.svg";
    } else if (weather_code === 45 || weather_code === 48) {
      descTekst.textContent = "Udu";
      icon.src = "images/cloud-fog.svg";
    } else if (weather_code === 80 || weather_code === 81 || weather_code === 82) {
      descTekst.textContent = "Vihmahood";
      icon.src = "images/cloud-rain.svg";
    } else if (weather_code === 85 || weather_code === 86) {
      descTekst.textContent = "Lumehood";
      icon.src = "images/cloud-snow.svg";
    } else if (weather_code === 95 || weather_code === 96 || weather_code === 97 || weather_code === 99) {
      descTekst.textContent = "Äike";
      icon.src = "images/cloud-bolt.svg";
    } else {
      descTekst.textContent = "Ilmaandmed puuduvad";
      icon.src = "images/chart-bar-off.svg";
    }
  } catch (error) {
    tempTekst.textContent = "– °C";
    descTekst.textContent = "Ilmaandmeid ei õnnestunud laadida";
    icon.src = "images/chart-bar-off.svg";
  }
}
hangiIlm();