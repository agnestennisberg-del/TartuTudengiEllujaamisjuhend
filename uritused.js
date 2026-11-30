function filtreeriUritusi(hooaeg, vajutatudNupp) {
  const read = document.querySelectorAll("#urituste-tabel tbody tr");

  read.forEach(function (rida) {
    const reaHooaeg = rida.getAttribute("data-hooaeg");

    if (hooaeg === "koik" || reaHooaeg === hooaeg) {
      rida.style.display = "";
    } else {
      rida.style.display = "none";
    }
  });

  const nupud = document.querySelectorAll(".filter-btn");
  nupud.forEach(function (nupp) {
    nupp.classList.remove("active");
  });
  vajutatudNupp.classList.add("active");
}