const button = document.getElementById("theme"); /*Sucht im HTML-Dokument nach einem Element mit der ID theme.*/
const body = document.body; /*Wir holen uns den Body unserer Webseite, damit wir später sein Design verändern können.*/

// Gespeichertes Theme laden
    if (localStorage.getItem("theme") === "dark") {
        body.setAttribute("data-theme", "dark");
    } /*prüft, ob beim letzten Besuch den Dark Mode ausgewählt hast. Wenn ja, wird der Dark Mode automatisch wieder aktiviert.*/

// Beim Klick das Theme wechseln
    button.addEventListener("click", function() { /*Wir sagen JavaScript, dass es darauf warten soll, dass jemand auf den Button klickt. Sobald das passiert, wird der Code innerhalb der Funktion ausgeführt.*/

        if (body.getAttribute("data-theme") === "dark") {
            body.removeAttribute("data-theme"); /*Der Code schaut nach, ob die Webseite gerade dunkel ist. Wenn ja, macht er sie wieder hell.*/
            localStorage.setItem("theme", "light"); /*Speichert im Browser, dass du den Dark Mode ausgewählt hast.*/

        } else {
            body.setAttribute("data-theme", "dark"); /*Wenn die Webseite noch nicht dunkel ist, schaltet dieser Code den Dark Mode ein*/
            localStorage.setItem("theme", "dark"); /*Dadurch bleibt deine Auswahl auch erhalten, wenn du die Seite neu lädst.*/
        }

    });