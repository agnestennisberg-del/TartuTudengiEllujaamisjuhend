const varvid = ["roosa", "pruun", "vanill"];

// Salvestame õppenõuanded järjendisse
const nouanded = ["Vaimne ja füüsiline tervis on õppimise vundament. Enne õppesessiooni veendu, et oled piisavalt maganud ja söönud.", "Ära looda pelgalt mälule. Jaga suured ülesanded väiksemateks sammudeks ja kasuta kalendrit.", "Pelgalt ülelugemise asemel testi ennast mälu järgi. Teadmiste meenutamine kinnistab õpitut kordades paremini."];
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

const motteterad = ["Iga päev ei pruugi olla hea, kuid igas päevas on midagi head.", "Väikesed igapäevased sammud viivad suurte muutusteni.", "Sinu tavaline päev võib olla kellegi teise unistus, ole iga päeva eest tänulik."];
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