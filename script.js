const places = [

{
name:"Curitiba",
lat:-25.4284,
lng:-49.2733,
hints:[
"🛰️ Entre 20°S e 30°S",
"🗺️ Localizada na Região Sul do Brasil",
"🏞️ Altitude média superior a 900 metros",
"🏛️ Possui um dos jardins botânicos mais conhecidos do país"
]
},

{
name:"Rio de Janeiro",
lat:-22.9068,
lng:-43.1729,
hints:[
"🛰️ Entre 20°S e 25°S",
"🗺️ Localizada no litoral sudeste brasileiro",
"🏞️ Cercada por montanhas e pelo Oceano Atlântico",
"🏛️ Possui uma das Sete Maravilhas do Mundo Moderno"
]
},

{
name:"Brasília",
lat:-15.7939,
lng:-47.8828,
hints:[
"🛰️ Entre 10°S e 20°S",
"🗺️ Localizada no Planalto Central",
"🏞️ Altitude próxima de 1100 metros",
"🏛️ Foi planejada para ser a capital do país"
]
},

{
name:"São Paulo",
lat:-23.5505,
lng:-46.6333,
hints:[
"🛰️ Entre 20°S e 25°S",
"🗺️ Localizada no Sudeste brasileiro",
"🏞️ Situada sobre um planalto",
"🏛️ É o principal centro financeiro do país"
]
},

{
name:"Salvador",
lat:-12.9777,
lng:-38.5016,
hints:[
"🛰️ Entre 10°S e 15°S",
"🗺️ Localizada no litoral nordestino",
"🏞️ Voltada para a Baía de Todos os Santos",
"🏛️ Foi a primeira capital do Brasil"
]
},

{
name:"Manaus",
lat:-3.1190,
lng:-60.0217,
hints:[
"🛰️ Próxima à Linha do Equador",
"🗺️ Localizada no Norte brasileiro",
"🏞️ Próxima ao encontro de dois grandes rios amazônicos",
"🏛️ Possui um famoso teatro construído durante o ciclo da borracha"
]
},

{
name:"Recife",
lat:-8.0476,
lng:-34.8770,
hints:[
"🛰️ Entre 5°S e 10°S",
"🗺️ Localizada no Nordeste brasileiro",
"🏞️ Cortada por rios e canais",
"🏛️ É conhecida como a Veneza Brasileira"
]
},

{
name:"Belém",
lat:-1.4558,
lng:-48.4902,
hints:[
"🛰️ Muito próxima da Linha do Equador",
"🗺️ Localizada na Amazônia Oriental",
"🏞️ Próxima à foz do Rio Amazonas",
"🏛️ Possui o tradicional mercado Ver-o-Peso"
]
},

{
name:"Porto Alegre",
lat:-30.0346,
lng:-51.2177,
hints:[
"🛰️ Entre 30°S e 35°S",
"🗺️ Localizada no extremo sul do Brasil",
"🏞️ Situada às margens do Guaíba",
"🏛️ É a capital mais meridional do país"
]
},

{
name:"Fortaleza",
lat:-3.7319,
lng:-38.5267,
hints:[
"🛰️ Próxima à Linha do Equador",
"🗺️ Localizada no Nordeste brasileiro",
"🏞️ Possui extensas praias oceânicas",
"🏛️ É um dos destinos turísticos mais visitados do país"
]
},

{
name:"Paris",
lat:48.8566,
lng:2.3522,
hints:[
"🛰️ Entre 45°N e 55°N",
"🗺️ Localizada na Europa Ocidental",
"🏞️ Cortada por um importante rio europeu",
"🏛️ Possui uma torre construída para uma Exposição Universal"
]
},

{
name:"Londres",
lat:51.5072,
lng:-0.1276,
hints:[
"🛰️ Entre 50°N e 55°N",
"🗺️ Localizada no sul da Grã-Bretanha",
"🏞️ Próxima ao meridiano de longitude 0°",
"🏛️ Possui um famoso relógio junto ao Parlamento"
]
},

{
name:"Roma",
lat:41.9028,
lng:12.4964,
hints:[
"🛰️ Entre 40°N e 45°N",
"🗺️ Localizada no sul da Europa",
"🏞️ Próxima ao Mar Mediterrâneo",
"🏛️ Foi o centro de um dos maiores impérios da história"
]
},

{
name:"Berlim",
lat:52.5200,
lng:13.4050,
hints:[
"🛰️ Entre 50°N e 55°N",
"🗺️ Localizada na Europa Central",
"🏞️ Situada na planície do norte europeu",
"🏛️ Ficou famosa pela divisão causada por um muro"
]
},

{
name:"Atenas",
lat:37.9838,
lng:23.7275,
hints:[
"🛰️ Entre 35°N e 40°N",
"🗺️ Localizada no sudeste europeu",
"🏞️ Próxima ao Mar Egeu",
"🏛️ É considerada o berço da democracia"
]
},

,

{
name:"Nova York",
lat:40.7128,
lng:-74.0060,
hints:[
"🛰️ Entre 40°N e 45°N",
"🗺️ Localizada na costa leste norte-americana",
"🏞️ Situada na foz de um grande rio atlântico",
"🏛️ É conhecida como Big Apple"
]
},

{
name:"Los Angeles",
lat:34.0522,
lng:-118.2437,
hints:[
"🛰️ Entre 30°N e 40°N",
"🗺️ Localizada na costa oeste dos EUA",
"🏞️ Próxima ao Oceano Pacífico",
"🏛️ É o centro da indústria cinematográfica americana"
]
},

{
name:"Chicago",
lat:41.8781,
lng:-87.6298,
hints:[
"🛰️ Entre 40°N e 45°N",
"🗺️ Localizada no centro-leste dos EUA",
"🏞️ Às margens do Lago Michigan",
"🏛️ Famosa por sua arquitetura e arranha-céus"
]
},

{
name:"Toronto",
lat:43.6532,
lng:-79.3832,
hints:[
"🛰️ Entre 40°N e 45°N",
"🗺️ Localizada no sul do Canadá",
"🏞️ Próxima aos Grandes Lagos",
"🏛️ Possui uma torre de telecomunicações muito famosa"
]
},

{
name:"Cidade do México",
lat:19.4326,
lng:-99.1332,
hints:[
"🛰️ Entre 15°N e 25°N",
"🗺️ Localizada na América do Norte",
"🏞️ Situada em um planalto elevado",
"🏛️ Construída sobre a antiga capital asteca"
]
},

{
name:"Buenos Aires",
lat:-34.6037,
lng:-58.3816,
hints:[
"🛰️ Entre 30°S e 40°S",
"🗺️ Localizada no sudeste da América do Sul",
"🏞️ Às margens do Rio da Prata",
"🏛️ É considerada a capital do tango"
]
},

{
name:"Santiago",
lat:-33.4489,
lng:-70.6693,
hints:[
"🛰️ Entre 30°S e 40°S",
"🗺️ Localizada na costa oeste sul-americana",
"🏞️ Cercada pela Cordilheira dos Andes",
"🏛️ É a capital do Chile"
]
},

{
name:"Lima",
lat:-12.0464,
lng:-77.0428,
hints:[
"🛰️ Entre 10°S e 15°S",
"🗺️ Localizada na costa do Pacífico",
"🏞️ Situada em região desértica litorânea",
"🏛️ É a capital do Peru"
]
},

{
name:"Bogotá",
lat:4.7110,
lng:-74.0721,
hints:[
"🛰️ Próxima ao Equador",
"🗺️ Localizada no norte da América do Sul",
"🏞️ Situada em um planalto andino",
"🏛️ É a capital da Colômbia"
]
},

{
name:"Quito",
lat:-0.1807,
lng:-78.4678,
hints:[
"🛰️ Muito próxima da Linha do Equador",
"🗺️ Localizada nos Andes",
"🏞️ Uma das capitais mais altas do mundo",
"🏛️ Capital do Equador"
]
},

{
name:"Cairo",
lat:30.0444,
lng:31.2357,
hints:[
"🛰️ Entre 25°N e 35°N",
"🗺️ Localizada no nordeste africano",
"🏞️ Desenvolveu-se às margens do Rio Nilo",
"🏛️ Próxima de antigas pirâmides monumentais"
]
},

{
name:"Cidade do Cabo",
lat:-33.9249,
lng:18.4241,
hints:[
"🛰️ Entre 30°S e 40°S",
"🗺️ Localizada no extremo sul africano",
"🏞️ Próxima ao Cabo da Boa Esperança",
"🏛️ Famosa pela Table Mountain"
]
},

{
name:"Nairóbi",
lat:-1.2921,
lng:36.8219,
hints:[
"🛰️ Próxima da Linha do Equador",
"🗺️ Localizada na África Oriental",
"🏞️ Próxima a reservas de safári",
"🏛️ É a capital do Quênia"
]
},

{
name:"Casablanca",
lat:33.5731,
lng:-7.5898,
hints:[
"🛰️ Entre 30°N e 35°N",
"🗺️ Localizada no norte da África",
"🏞️ Voltada para o Oceano Atlântico",
"🏛️ Compartilha nome com um famoso filme"
]
},

{
name:"Lagos",
lat:6.5244,
lng:3.3792,
hints:[
"🛰️ Próxima ao Equador",
"🗺️ Localizada na África Ocidental",
"🏞️ Situada no Golfo da Guiné",
"🏛️ É a maior cidade da Nigéria"
]
},

{
name:"Tóquio",
lat:35.6762,
lng:139.6503,
hints:[
"🛰️ Entre 30°N e 40°N",
"🗺️ Localizada em um arquipélago do leste asiático",
"🏞️ Voltada para o Oceano Pacífico",
"🏛️ É a maior área metropolitana do planeta"
]
},

{
name:"Pequim",
lat:39.9042,
lng:116.4074,
hints:[
"🛰️ Entre 35°N e 45°N",
"🗺️ Localizada no leste asiático",
"🏞️ Próxima de uma famosa muralha histórica",
"🏛️ É a capital da China"
]
},

{
name:"Seul",
lat:37.5665,
lng:126.9780,
hints:[
"🛰️ Entre 35°N e 40°N",
"🗺️ Localizada na Península Coreana",
"🏞️ Cercada por montanhas",
"🏛️ É referência mundial em tecnologia"
]
},

{
name:"Bangkok",
lat:13.7563,
lng:100.5018,
hints:[
"🛰️ Entre 10°N e 20°N",
"🗺️ Localizada no Sudeste Asiático",
"🏞️ Situada em uma planície tropical",
"🏛️ Conhecida por seus templos budistas"
]
},

{
name:"Singapura",
lat:1.3521,
lng:103.8198,
hints:[
"🛰️ Quase sobre a Linha do Equador",
"🗺️ Localizada no Sudeste Asiático",
"🏞️ Situada em uma ilha",
"🏛️ É uma cidade-estado extremamente desenvolvida"
]
},

{
name:"Sydney",
lat:-33.8688,
lng:151.2093,
hints:[
"🛰️ Entre 30°S e 40°S",
"🗺️ Localizada na costa leste australiana",
"🏞️ Voltada para o Oceano Pacífico",
"🏛️ Possui uma das casas de ópera mais famosas do mundo"
]
},

{
name:"Melbourne",
lat:-37.8136,
lng:144.9631,
hints:[
"🛰️ Entre 35°S e 40°S",
"🗺️ Localizada no sul da Austrália",
"🏞️ Próxima ao Estreito de Bass",
"🏛️ É considerada uma das cidades mais habitáveis do mundo"
]
},

{
name:"Auckland",
lat:-36.8509,
lng:174.7645,
hints:[
"🛰️ Entre 35°S e 40°S",
"🗺️ Localizada na Nova Zelândia",
"🏞️ Cercada por baías e vulcões",
"🏛️ É a maior cidade do país"
]
},

{
name:"Wellington",
lat:-41.2866,
lng:174.7756,
hints:[
"🛰️ Entre 40°S e 45°S",
"🗺️ Localizada na Nova Zelândia",
"🏞️ Situada entre montanhas e mar",
"🏛️ É a capital mais ao sul do planeta"
]
},

{
name:"Reykjavik",
lat:64.1466,
lng:-21.9426,
hints:[
"🛰️ Entre 60°N e 70°N",
"🗺️ Localizada em uma ilha do Atlântico Norte",
"🏞️ Próxima de áreas geotérmicas e vulcânicas",
"🏛️ É a capital da Islândia"
]
},

{
name:"Greenwich",
lat:51.4826,
lng:0.0077,
hints:[
"🛰️ Longitude próxima de 0°",
"🗺️ Localizada no Reino Unido",
"🏞️ Às margens do Rio Tâmisa",
"🏛️ Dá nome ao meridiano principal da Terra"
]
},

{
name:"Galápagos",
lat:-0.9538,
lng:-90.9656,
hints:[
"🛰️ Próxima da Linha do Equador",
"🗺️ Localizada no Oceano Pacífico",
"🏞️ Formada por ilhas vulcânicas",
"🏛️ Inspirou estudos de Charles Darwin"
]
},

{
name:"Honolulu",
lat:21.3069,
lng:-157.8583,
hints:[
"🛰️ Entre 20°N e 25°N",
"🗺️ Localizada em arquipélago do Pacífico",
"🏞️ Cercada por praias tropicais",
"🏛️ É a principal cidade do Havaí"
]
},

{
name:"Moscou",
lat:55.7558,
lng:37.6173,
hints:[
"🛰️ Entre 55°N e 60°N",
"🗺️ Localizada no leste europeu",
"🏞️ Situada em vasta planície continental",
"🏛️ Possui a famosa Praça Vermelha"
]
},

{
name:"Dubai",
lat:25.2048,
lng:55.2708,
hints:[
"🛰️ Entre 20°N e 30°N",
"🗺️ Localizada na Península Arábica",
"🏞️ Cercada por ambiente desértico",
"🏛️ Possui o prédio mais alto do mundo"
]
}

];

let used = [];
let round = 1;
let total = 0;
let current = null;
let hintIndex = 0;
let penalty = 0;

const map = L.map('map').setView([20,0],2);

L.tileLayer(
'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
).addTo(map);

let clicked = null;
let marker = null;

function level(score){
    if(score < 500) return "Iniciante";
    if(score < 900) return "Explorador";
    if(score < 1300) return "Cartógrafo";
    if(score < 1700) return "Geodesista";
    return "Mestre Geodésico";
}

function startRound(){

    if(round > 10){

        document.getElementById("result").innerHTML = `
            <h2>Fim de jogo</h2>
            <h3>${total} pontos</h3>
            <h3>${level(total)}</h3>
        `;
        return;
    }

    let index;

    do{
        index = Math.floor(Math.random() * places.length);
    }while(used.includes(index));

    used.push(index);

    current = places[index];

    hintIndex = 0;
    penalty = 0;

    document.getElementById("hint").textContent =
        current.hints[0];

    document.getElementById("status").textContent =
        `Rodada ${round}/10 | Pontuação: ${total}`;

    document.getElementById("result").innerHTML = "";
}

map.on("click", function(e){

    clicked = e.latlng;

    if(marker){
        map.removeLayer(marker);
    }

    marker = L.marker([
        clicked.lat,
        clicked.lng
    ]).addTo(map);
});

function nextHint(){

    if(hintIndex < current.hints.length - 1){

        hintIndex++;

        penalty += 10;

        document.getElementById("hint").textContent =
            current.hints[hintIndex];
    }
}

function submitGuess(){

    if(!clicked){
        alert("Clique no mapa primeiro.");
        return;
    }

    let score = 0;

    const city =
        document.getElementById("city")
        .value
        .trim()
        .toLowerCase();

    if(city === current.name.toLowerCase()){
        score += 50;
    }

    const distance =
        map.distance(
            [clicked.lat, clicked.lng],
            [current.lat, current.lng]
        ) / 1000;

    if(distance <= 50) score += 100;
    else if(distance <= 100) score += 90;
    else if(distance <= 250) score += 80;
    else if(distance <= 500) score += 60;
    else if(distance <= 1000) score += 40;

    score -= penalty;

    if(score < 0){
        score = 0;
    }

    total += score;

    L.marker([
        current.lat,
        current.lng
    ]).addTo(map);

    L.polyline([
        [clicked.lat, clicked.lng],
        [current.lat, current.lng]
    ]).addTo(map);

    document.getElementById("result").innerHTML = `
        <b>${current.name}</b><br><br>

        Sua coordenada:<br>
        ${clicked.lat.toFixed(2)},
        ${clicked.lng.toFixed(2)}<br><br>

        Coordenada real:<br>
        ${current.lat},
        ${current.lng}<br><br>

        Distância:
        ${distance.toFixed(0)} km<br><br>

        Pontos:
        ${score}<br><br>

        <button onclick="nextRound()">
            Próxima rodada
        </button>
    `;
}

function nextRound(){

    round++;

    startRound();
}

startRound();