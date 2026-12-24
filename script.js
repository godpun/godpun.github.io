const messageButton = document.getElementById("messageButton");
const welcomeCard = document.getElementById("welcomeCard");
const salmoCard = document.getElementById("salmoCard");
const instagramCard = document.querySelector(".instagram-card");
const instagramButton = document.getElementById("instagramButton");

// ===========================
// SALMOS
// ===========================


const salmos = [

    {
        titulo: "Salmo 23",
        texto: "“Jehová es mi pastor; nada me faltará.”",
        referencia: "Salmo 23:1"
    },

    {
        titulo: "Salmo 91",
        texto: "“El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.”",
        referencia: "Salmo 91:1"
    },

    {
        titulo: "Salmo 121",
        texto: "“Jehová guardará tu salida y tu entrada desde ahora y para siempre.”",
        referencia: "Salmo 121:8"
    },

    {
        titulo: "Salmo 46",
        texto: "“Dios es nuestro amparo y fortaleza, nuestro pronto auxilio.”",
        referencia: "Salmo 46:1"
    },

    {
        titulo: "Salmo 27",
        texto: "“Jehová es mi luz y mi salvación; ¿de quién temeré?”",
        referencia: "Salmo 27:1"
    },

    {
        titulo: "Salmo 34",
        texto: "“Busqué a Jehová, y él me oyó, y me libró de todos mis temores.”",
        referencia: "Salmo 34:4"
    },

    {
        titulo: "Salmo 37",
        texto: "“Encomienda a Jehová tu camino, y confía en él.”",
        referencia: "Salmo 37:5"
    },

    {
        titulo: "Salmo 40",
        texto: "“Pacientemente esperé a Jehová, y se inclinó a mí, y oyó mi clamor.”",
        referencia: "Salmo 40:1"
    },

    {
        titulo: "Salmo 42",
        texto: "“Espera en Dios; porque aún he de alabarle.”",
        referencia: "Salmo 42:5"
    },

    {
        titulo: "Salmo 55",
        texto: "“Echa sobre Jehová tu carga, y él te sustentará.”",
        referencia: "Salmo 55:22"
    },

    {
        titulo: "Salmo 62",
        texto: "“En Dios solamente está acallada mi alma; de él viene mi salvación.”",
        referencia: "Salmo 62:1"
    },

    {
        titulo: "Salmo 63",
        texto: "“Mi alma tiene sed de ti, mi carne te anhela.”",
        referencia: "Salmo 63:1"
    },

    {
        titulo: "Salmo 84",
        texto: "“Bienaventurado el hombre que tiene en ti sus fuerzas.”",
        referencia: "Salmo 84:5"
    },

    {
        titulo: "Salmo 103",
        texto: "“Bendice, alma mía, a Jehová, y bendiga todo mi ser su santo nombre.”",
        referencia: "Salmo 103:1"
    },

    {
        titulo: "Salmo 112",
        texto: "“Bienaventurado el hombre que teme a Jehová, y en sus mandamientos se deleita.”",
        referencia: "Salmo 112:1"
    },

    {
        titulo: "Salmo 119",
        texto: "“Lámpara es a mis pies tu palabra, y lumbrera a mi camino.”",
        referencia: "Salmo 119:105"
    },

    {
        titulo: "Salmo 138",
        texto: "“Jehová cumplirá su propósito en mí.”",
        referencia: "Salmo 138:8"
    },

    {
        titulo: "Salmo 139",
        texto: "“Te alabaré; porque formidables, maravillosas son tus obras.”",
        referencia: "Salmo 139:14"
    },

    {
        titulo: "Salmo 145",
        texto: "“Cercano está Jehová a todos los que le invocan.”",
        referencia: "Salmo 145:18"
    },

    {
        titulo: "Salmo 147",
        texto: "“Él sana a los quebrantados de corazón, y venda sus heridas.”",
        referencia: "Salmo 147:3"
    },

    {
        titulo: "Salmo 150",
        texto: "“Todo lo que respira alabe a Jehová.”",
        referencia: "Salmo 150:6"
    },
    
     {
        titulo: "Salmo 1",
        texto: "Dios bendice el camino de quien confía en Él y permanece firme.",
        referencia: "Salmo 1:1-3"
    },

     {
        titulo: "Salmo 4",
        texto: "Puedes descansar en paz, porque Dios escucha cuando le llamas.",
        referencia: "Salmo 4:8"
    },

     {
        titulo: "Salmo 5",
        texto: "Pon tu camino delante de Dios y confía en su dirección.",
        referencia: "Salmo 5:11"
    },

     {
        titulo: "Salmo 16",
        texto: "En Dios encuentras seguridad, alegría y un camino que permanece.",
        referencia: "Salmo 16:8-11"
    },

     {
        titulo: "Salmo 18",
        texto: "Cuando sientas que no puedes más, recuerda de dónde viene tu fuerza.",
        referencia: "Salmo 18:2"
    },

     {
        titulo: "Salmo 19",
        texto: "La creación habla de la grandeza de Dios y su palabra ilumina el camino.",
        referencia: "Salmo 19:1,8"
    },

     {
        titulo: "Salmo 25",
        texto: "Dios puede mostrarte el camino cuando no sabes hacia dónde ir.",
        referencia: "Salmo 25:4-5"
    },

     {
        titulo: "Salmo 31",
        texto: "Puedes poner tu vida en las manos de Dios; Él es tu refugio.",
        referencia: "Salmo 31:3-5"
    },

     {
        titulo: "Salmo 32",
        texto: "Hay libertad cuando dejas de cargar solo aquello que puedes entregar a Dios.",
        referencia: "Salmo 32:7"
    },

     {
        titulo: "Salmo 33",
        texto: "Confía: los planes de Dios permanecen aun cuando tú todavía no los entiendas.",
        referencia: "Salmo 33:11"
    },

     {
        titulo: "Salmo 61",
        texto: "Cuando tu corazón esté cansado, corre hacia Dios; Él puede ser tu refugio.",
        referencia: "Salmo 61:2-3"
    },

     {
        titulo: "Salmo 65",
        texto: "Hay razones para agradecer incluso antes de ver todo lo que estás esperando.",
        referencia: "Salmo 65:5"
    },

     {
        titulo: "Salmo 66",
        texto: "Dios escucha cuando clamas y no ignora las oraciones que salen de tu corazón.",
        referencia: "Salmo 66:19"
    },

     {
        titulo: "Salmo 71",
        texto: "Puedes seguir confiando en Dios; Él ha sido tu esperanza desde siempre.",
        referencia: "Salmo 71:5"
    },

     {
        titulo: "Salmo 73",
        texto: "Aunque no entiendas lo que sucede, permanecer cerca de Dios sigue siendo suficiente.",
        referencia: "Salmo 73:28"
    },

     {
        titulo: "Salmo 86",
        texto: "Puedes acercarte a Dios con confianza: Él es bueno, compasivo y dispuesto a escuchar.",
        referencia: "Salmo 86:5"
    },

     {
        titulo: "Salmo 90",
        texto: "Pídele a Dios sabiduría para vivir bien el tiempo que tienes hoy.",
        referencia: "Salmo 90:12"
    },

     {
        titulo: "Salmo 100",
        texto: "Entra con gratitud: todavía hay motivos para celebrar la bondad de Dios.",
        referencia: "Salmo 100:4-5"
    },

     {
        titulo: "Salmo 118",
        texto: "Aunque hoy sea difícil, recuerda que la misericordia de Dios permanece.",
        referencia: "Salmo 118:5-6"
    },

    {
        titulo: "Salmo 126",
        texto: "Lo que hoy siembras con lágrimas puede convertirse mañana en una cosecha de alegría.",
        referencia: "Salmo 126:5"
    }
,

    {"titulo":"Salmo 3","texto":"Cuando sientas que el mundo te pesa, recuerda que Dios es quien puede levantarte.","referencia":"Salmo 3:3"},
    {"titulo":"Salmo 6","texto":"Tus oraciones no pasan inadvertidas; puedes acercarte a Dios con sinceridad.","referencia":"Salmo 6:9"},
    {"titulo":"Salmo 8","texto":"Contempla la inmensidad de la creación y recuerda que, aun así, Dios cuida de ti.","referencia":"Salmo 8:3-4"},
    {"titulo":"Salmo 9","texto":"En medio de las dificultades, puedes encontrar refugio al confiar en Dios.","referencia":"Salmo 9:9-10"},
    {"titulo":"Salmo 10","texto":"Dios escucha al humilde y puede dar firmeza al corazón cansado.","referencia":"Salmo 10:17"},
    {"titulo":"Salmo 11","texto":"Sigue haciendo lo correcto, incluso cuando nadie más esté mirando.","referencia":"Salmo 11:7"},
    {"titulo":"Salmo 13","texto":"Aun en los días de incertidumbre, puedes confiar en el amor de Dios.","referencia":"Salmo 13:5"},
    {"titulo":"Salmo 15","texto":"Que tu manera de vivir refleje honestidad, justicia y verdad.","referencia":"Salmo 15:1-2"},
    {"titulo":"Salmo 17","texto":"Pide a Dios que te cuide de cerca, como algo de un valor inmenso.","referencia":"Salmo 17:8"},
    {"titulo":"Salmo 20","texto":"Que los anhelos de tu corazón encuentren dirección bajo la voluntad de Dios.","referencia":"Salmo 20:4"},
    {"titulo":"Salmo 21","texto":"La confianza en la misericordia de Dios puede darte estabilidad en tiempos de cambio.","referencia":"Salmo 21:7"},
    {"titulo":"Salmo 22","texto":"Dios no desprecia el sufrimiento; puedes acudir a Él desde tu dolor.","referencia":"Salmo 22:24"},
    {"titulo":"Salmo 24","texto":"Todo lo que nos rodea pertenece a Dios. Recibe este día con gratitud.","referencia":"Salmo 24:1"},
    {"titulo":"Salmo 26","texto":"Mantén presente la bondad de Dios y procura caminar con verdad.","referencia":"Salmo 26:3"},
    {"titulo":"Salmo 28","texto":"Cuando depositas tu confianza en Dios, también puedes encontrar motivos para agradecer.","referencia":"Salmo 28:7"},
    {"titulo":"Salmo 29","texto":"Que Dios renueve tus fuerzas y te conceda paz para seguir adelante.","referencia":"Salmo 29:11"},
    {"titulo":"Salmo 30","texto":"Una noche difícil no significa que toda tu historia será tristeza.","referencia":"Salmo 30:5"},
    {"titulo":"Salmo 36","texto":"En Dios está la fuente de la vida; busca en Él la luz para tu camino.","referencia":"Salmo 36:9"},
    {"titulo":"Salmo 38","texto":"Puedes esperar en Dios incluso cuando todavía no encuentras las respuestas.","referencia":"Salmo 38:15"},
    {"titulo":"Salmo 39","texto":"Cuando todo parece incierto, vuelve a poner tu esperanza en Dios.","referencia":"Salmo 39:7"},
    {"titulo":"Salmo 43","texto":"Pide a Dios luz y verdad para orientar cada paso que des.","referencia":"Salmo 43:3"},
    {"titulo":"Salmo 44","texto":"Haz una pausa para agradecer a Dios por lo que ha hecho.","referencia":"Salmo 44:8"},
    {"titulo":"Salmo 47","texto":"Reconoce la grandeza de Dios y alábalo con un corazón consciente.","referencia":"Salmo 47:7"},
    {"titulo":"Salmo 48","texto":"La dirección de Dios no se limita a una temporada; confía en Él durante tu camino.","referencia":"Salmo 48:14"},
    {"titulo":"Salmo 50","texto":"En tus momentos de angustia, no olvides que puedes clamar a Dios.","referencia":"Salmo 50:15"},
    {"titulo":"Salmo 51","texto":"Cada día es una oportunidad para pedir un corazón limpio y un espíritu renovado.","referencia":"Salmo 51:10"},
    {"titulo":"Salmo 52","texto":"Permanece arraigado en la confianza en el amor de Dios.","referencia":"Salmo 52:8"},
    {"titulo":"Salmo 54","texto":"No tienes que encontrar toda tu fuerza dentro de ti; Dios puede sostenerte.","referencia":"Salmo 54:4"},
    {"titulo":"Salmo 56","texto":"Cuando aparezca el miedo, elige volver tu confianza hacia Dios.","referencia":"Salmo 56:3-4"},
    {"titulo":"Salmo 57","texto":"Busca refugio en Dios mientras atraviesas la tormenta.","referencia":"Salmo 57:1"},
    {"titulo":"Salmo 59","texto":"Que la gratitud por la misericordia de Dios sea parte de tu manera de comenzar la mañana.","referencia":"Salmo 59:16"},
    {"titulo":"Salmo 67","texto":"Que la bondad de Dios ilumine tu vida y también alcance a quienes te rodean.","referencia":"Salmo 67:1"},
    {"titulo":"Salmo 68","texto":"Recuerda la ayuda que Dios te ofrece en el peso de lo cotidiano.","referencia":"Salmo 68:19"},
    {"titulo":"Salmo 69","texto":"Incluso en días complicados, puedes encontrar espacio para la gratitud y la alabanza.","referencia":"Salmo 69:30"},
    {"titulo":"Salmo 70","texto":"Que tu búsqueda de Dios sea también una fuente de alegría.","referencia":"Salmo 70:4"},
    {"titulo":"Salmo 77","texto":"Recuerda las obras de Dios cuando necesites renovar tu esperanza.","referencia":"Salmo 77:11-12"},
    {"titulo":"Salmo 85","texto":"Que la bondad, la fidelidad, la justicia y la paz orienten tus decisiones.","referencia":"Salmo 85:10"},
    {"titulo":"Salmo 92","texto":"Comienza el día agradeciendo el amor de Dios y termina recordando su fidelidad.","referencia":"Salmo 92:1-2"},
    {"titulo":"Salmo 94","texto":"Cuando tus pensamientos te agobien, busca consuelo en Dios.","referencia":"Salmo 94:19"}
];


// Historial por navegador: todos los mensajes antes de repetir.
// Se conserva también el último para evitar repeticiones al reiniciar el ciclo.
const claveHistorial = "godpun.salmos.v1";
let historial = { vistos: [], ultimo: null };
try {
    const guardado = JSON.parse(localStorage.getItem(claveHistorial) || "null");
    if (guardado && Array.isArray(guardado.vistos)) {
        historial = { vistos: guardado.vistos, ultimo: guardado.ultimo || null };
    }
} catch (_) {}

function elegirSalmo() {
    let candidatos = salmos.filter(s => !historial.vistos.includes(s.referencia));
    if (!candidatos.length) {
        historial.vistos = [];
        candidatos = salmos.filter(s => s.referencia !== historial.ultimo);
        if (!candidatos.length) candidatos = salmos;
    }
    const elegido = candidatos[Math.floor(Math.random() * candidatos.length)];
    historial.vistos.push(elegido.referencia);
    historial.ultimo = elegido.referencia;
    try { localStorage.setItem(claveHistorial, JSON.stringify(historial)); } catch (_) {}
    return elegido;
}

// ===========================
// DESCUBRIR MENSAJE
// ===========================

messageButton.addEventListener("click", function () {


    // ===========================
    // ELEGIR SALMO ALEATORIO
    // ===========================

    if (messageButton.disabled) return;
    messageButton.disabled = true;
    const salmoActual = elegirSalmo();



    // ===========================
    // MOSTRAR SALMO
    // ===========================

    document.querySelector(".salmo-card h2").textContent =
        salmoActual.titulo;


    document.querySelector(".salmo-text").textContent =
        salmoActual.texto;


    document.querySelector(".salmo-reference").textContent =
        (salmoActual.texto.startsWith("“") ? "Fragmento · " : "Reflexión inspirada en ") + salmoActual.referencia;



    // ===========================
    // GOOGLE ANALYTICS
    // ===========================

    if (typeof gtag === "function") {

        gtag("event", "descubrir_mensaje", {

            salmo: salmoActual.titulo

        });

    }



    // ===========================
    // PRIMERA TARJETA DESAPARECE
    // ===========================

    welcomeCard.style.opacity = "0";


    setTimeout(function () {


        welcomeCard.style.display = "none";



        // ===========================
        // SEGUNDA TARJETA APARECE
        // ===========================

        salmoCard.style.display = "flex";

        salmoCard.style.opacity = "0";

        salmoCard.style.transform =
            "translateY(15px)";


        setTimeout(function () {

            salmoCard.style.opacity = "1";

            salmoCard.style.transform =
                "translateY(0)";

        }, 50);



        // ===========================
        // TERCERA TARJETA
        // ===========================

        setTimeout(function () {


            instagramCard.style.display = "flex";

            instagramCard.style.opacity = "0";

            instagramCard.style.transform =
                "translateY(18px)";


            setTimeout(function () {


                instagramCard.style.opacity = "1";

                instagramCard.style.transform =
                    "translateY(0)";


            }, 50);


        }, 900);


    }, 600);

});



// ===========================
// CLIC EN INSTAGRAM
// ===========================

instagramButton.addEventListener("click", function () {


    if (typeof gtag === "function") {


        gtag("event", "instagram_click", {

            salmo: document.querySelector(
                ".salmo-card h2"
            ).textContent

        });


    }

});
