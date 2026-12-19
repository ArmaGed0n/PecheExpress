/* PecheExpress — Phase 2 : direction artistique vectorielle premium.
   Remplace les sprites visuels à l'exécution ; aucune donnée ni mécanique n'est modifiée. */
(function () {
  "use strict";
  var S = window.SPRITES = window.SPRITES || {};
  function image(svg) {
    var im = new Image();
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    return im;
  }
  function character(kind) {
    var p = {
      char_classic:{coat:"#167fa0",dark:"#123d59",trim:"#ffd36e",accent:"#f36f4f",skin:"#f4c49b",hair:"#4a3028"},
      char_pirate:{coat:"#b7463e",dark:"#542d35",trim:"#ffd06a",accent:"#25334b",skin:"#e8b18b",hair:"#302331"},
      char_cyber:{coat:"#293c68",dark:"#172b45",trim:"#5af0dc",accent:"#a477ff",skin:"#edbd9c",hair:"#302c49"},
      char_marin:{coat:"#f4f1e7",dark:"#244b68",trim:"#327e9e",accent:"#e96b58",skin:"#f4c49b",hair:"#d9d5c9"}
    }[kind] || {coat:"#167fa0",dark:"#123d59",trim:"#ffd36e",accent:"#f36f4f",skin:"#f4c49b",hair:"#4a3028"};
    var pirate=kind==="char_pirate", cyber=kind==="char_cyber", marine=kind==="char_marin";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="176" height="224" viewBox="0 0 176 224">
    <defs>
      <linearGradient id="skin" x2=".15" y2="1"><stop stop-color="#ffe8cf"/><stop offset="1" stop-color="${p.skin}"/></linearGradient>
      <linearGradient id="jacket" x2="0" y2="1"><stop stop-color="${p.coat}"/><stop offset="1" stop-color="${p.dark}"/></linearGradient>
      <linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fff0b7"/><stop offset="1" stop-color="${p.trim}"/></linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <ellipse cx="88" cy="210" rx="53" ry="7" fill="#061827" opacity=".26" filter="url(#shadow)"/>
    <!-- silhouette assise : bassin bas, jambes repliees dans le bateau -->
    <path d="M47 132Q51 111 75 108H101Q125 111 129 132L145 174Q148 190 130 194H46Q28 190 31 174Z" fill="url(#jacket)" stroke="#10283c" stroke-width="6" stroke-linejoin="round"/>
    <path d="M55 166Q72 151 88 164Q104 151 121 166L135 190H41Z" fill="${p.dark}" stroke="${p.trim}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M55 176Q75 166 88 178Q101 166 121 176L128 192H48Z" fill="${p.accent}" stroke="#142b40" stroke-width="3"/>
    <path d="M69 188Q57 198 47 197M107 188Q119 198 129 197" fill="none" stroke="${p.trim}" stroke-width="5" stroke-linecap="round"/>
    <!-- veste, col et accessoires -->
    <path d="M64 117L88 144L112 117L127 137L116 169H60L49 137Z" fill="${marine?"#fff8e9":p.coat}" stroke="${p.trim}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M77 143H99L105 174H71Z" fill="${p.accent}" stroke="${p.dark}" stroke-width="3"/>
    <path d="M88 147V172" stroke="#fff" stroke-width="3" opacity=".4"/>
    <circle cx="88" cy="157" r="6" fill="url(#gold)" stroke="#795d39" stroke-width="2"/>
    <path d="M77 124L88 143L99 124" fill="none" stroke="#fff4d5" stroke-width="4" opacity=".9"/>
    <!-- bras en avant, main droite visible pour saisir la canne -->
    <path d="M51 132Q31 143 37 161L54 171Q64 170 66 160L58 151L72 140" fill="url(#skin)" stroke="#9e684e" stroke-width="4" stroke-linejoin="round"/>
    <path d="M125 132Q145 140 151 151L159 145Q166 145 166 152L161 162Q154 168 144 162L129 154L111 143" fill="url(#skin)" stroke="#9e684e" stroke-width="4" stroke-linejoin="round"/>
    <path d="M145 157L161 151" stroke="#ffe8cf" stroke-width="3" stroke-linecap="round"/>
    <!-- tete, oreilles et expression -->
    <path d="M62 102V120Q88 137 114 120V102Z" fill="url(#skin)" stroke="#a56e50" stroke-width="2"/>
    <circle cx="49" cy="76" r="12" fill="url(#skin)" stroke="#a56e50" stroke-width="3"/>
    <circle cx="127" cy="76" r="12" fill="url(#skin)" stroke="#a56e50" stroke-width="3"/>
    <ellipse cx="88" cy="76" rx="42" ry="49" fill="url(#skin)" stroke="#8e604b" stroke-width="4"/>
    <path d="M47 75Q42 35 88 27Q134 35 129 75Q118 55 96 55Q67 51 47 75Z" fill="${p.hair}"/>
    <ellipse cx="73" cy="76" rx="6" ry="8" fill="#17283a"/><ellipse cx="103" cy="76" rx="6" ry="8" fill="#17283a"/>
    <circle cx="75" cy="73" r="2.6" fill="#fff"/><circle cx="105" cy="73" r="2.6" fill="#fff"/>
    <path d="M63 63Q73 57 82 63M94 63Q103 57 113 63" fill="none" stroke="${p.hair}" stroke-width="4" stroke-linecap="round"/>
    <path d="M88 81Q82 90 88 92" fill="none" stroke="#bd8063" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M77 101Q88 111 99 101" fill="none" stroke="#a6534b" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="61" cy="91" rx="8" ry="5" fill="#f28f86" opacity=".34"/><ellipse cx="115" cy="91" rx="8" ry="5" fill="#f28f86" opacity=".34"/>
    ${pirate ? `<path d="M42 59Q88 35 134 59L122 74Q88 64 54 74Z" fill="#22263a" stroke="#f1bf59" stroke-width="4"/><path d="M43 57Q88 12 133 57L122 66H54Z" fill="#25263a" stroke="#f1bf59" stroke-width="4"/><path d="M88 39L98 53L88 64L78 53Z" fill="#fff0ce"/>` : ""}
    ${cyber ? `<path d="M43 66Q88 18 133 66L122 81Q88 54 54 81Z" fill="#1d3150" stroke="#5af0dc" stroke-width="5"/><path d="M54 78H122" stroke="#8affef" stroke-width="7" stroke-linecap="round"/><circle cx="88" cy="50" r="6" fill="#b68aff" stroke="#e8dcff" stroke-width="2"/>` : ""}
    ${marine ? `<path d="M42 59Q88 26 134 59L122 70H54Z" fill="#fff9e9" stroke="#397e9d" stroke-width="4"/><path d="M40 68Q88 53 136 68L129 79Q88 68 47 79Z" fill="#327c9c" stroke="#1b526e" stroke-width="3"/>` : ""}
    ${!pirate&&!cyber&&!marine ? `<path d="M42 59Q88 25 134 59L122 70H54Z" fill="#f5f2e8" stroke="#718a98" stroke-width="4"/><path d="M40 68Q88 53 136 68L129 79Q88 69 47 79Z" fill="#267b9d" stroke="#174c69" stroke-width="3"/><path d="M62 58Q88 46 114 58" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>` : ""}
    <path d="M53 137L65 150M123 137L111 150" stroke="#fff" stroke-width="4" opacity=".3" stroke-linecap="round"/>
    </svg>`;
  }
  function boat(kind) {
    var c = {
      boat:"#287f9b",boat_pneu:"#d8e2df",boat_viking:"#8e4d32",boat_pirate:"#26384d",
      boat_neon:"#176d79",boat_gold:"#9a7137",boat_fantome:"#536c83",boat_chalutier:"#416b79",
      boat_kayak:"#d36b38",boat_voilier:"#3e7791"
    }[kind] || "#287f9b";
    var accent=kind==="boat_gold"?"#ffe09a":kind==="boat_neon"?"#73ffe6":kind==="boat_pirate"?"#e8b75f":"#f5dfb1";
    var sail=kind==="boat_voilier"||kind==="boat_viking",duck=kind==="boat_duck";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="448" height="200" viewBox="0 0 448 200">
    <defs>
      <linearGradient id="hull" x2="0" y2="1"><stop stop-color="${c}"/><stop offset=".58" stop-color="${c}"/><stop offset="1" stop-color="#10283b"/></linearGradient>
      <linearGradient id="deck" x2="0" y2="1"><stop stop-color="#ffe9bf"/><stop offset="1" stop-color="#b77d4e"/></linearGradient>
      <linearGradient id="trim" x2="0" y2="1"><stop stop-color="#fff5d5"/><stop offset="1" stop-color="${accent}"/></linearGradient>
      <filter id="boatShadow" x="-20%" y="-30%" width="140%" height="170%"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>
    <ellipse cx="224" cy="181" rx="177" ry="10" fill="#061827" opacity=".32" filter="url(#boatShadow)"/>
    <!-- coque épaisse et lisible -->
    <path d="M25 92Q105 126 224 126Q344 126 423 91Q400 173 314 184H134Q48 173 25 92Z" fill="#0b2638" stroke="#071a2a" stroke-width="8" stroke-linejoin="round"/>
    <path d="M30 79Q110 111 224 112Q338 112 418 79Q396 145 315 158H133Q52 145 30 79Z" fill="url(#hull)" stroke="${accent}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M44 86Q129 119 224 119Q319 119 404 86" fill="none" stroke="#fff8e6" stroke-width="6" stroke-linecap="round" opacity=".9"/>
    <!-- pont et assise centrale : le personnage est centré dessus -->
    <path d="M130 105Q224 91 318 105L304 132Q224 145 144 132Z" fill="url(#deck)" stroke="#6f5038" stroke-width="5"/>
    <path d="M164 105V83Q164 76 173 76H275Q284 76 284 83V105" fill="#dcecf0" stroke="#536f7e" stroke-width="5"/>
    <path d="M174 84H274M174 94H274" stroke="#7395a2" stroke-width="3.5"/>
    <path d="M151 110H297" stroke="#fff4d5" stroke-width="4" opacity=".7"/>
    <path d="M188 126Q224 137 260 126" fill="none" stroke="#805d3c" stroke-width="4" opacity=".65"/>
    <!-- quille, bordage et reflets -->
    <path d="M61 145Q145 170 224 169Q303 170 387 145" fill="none" stroke="#071a2a" stroke-width="7" opacity=".55"/>
    <path d="M80 151Q224 180 368 151" fill="none" stroke="${accent}" stroke-width="4" opacity=".9"/>
    <path d="M64 99Q88 122 120 129M384 99Q360 122 328 129" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>
    ${sail ? `<path d="M224 91V14" stroke="#654a35" stroke-width="8" stroke-linecap="round"/><path d="M216 20L216 88L151 84Z" fill="#fff1d2" stroke="#a48a61" stroke-width="4"/><path d="M232 25L232 88L297 84Z" fill="#e0b967" stroke="#8b7149" stroke-width="4"/><path d="M216 26L216 84" stroke="#fff" stroke-width="2" opacity=".55"/>` : ""}
    ${kind==="boat_chalutier" ? `<path d="M316 82V29H376V89M320 38H372M326 47L365 78" fill="none" stroke="#dce9e8" stroke-width="7" stroke-linecap="round"/><path d="M376 36L406 72" stroke="#dce9e8" stroke-width="5"/>` : ""}
    ${kind==="boat_kayak" ? `<path d="M47 103Q224 134 401 103" fill="none" stroke="#ffe0a2" stroke-width="6"/><ellipse cx="224" cy="108" rx="34" ry="10" fill="#102c42"/>` : ""}
    ${kind==="boat_fantome" ? `<path d="M55 91Q90 57 126 91Q164 47 200 89Q241 48 278 89Q326 54 389 91" fill="none" stroke="#8df9e6" stroke-width="6" opacity=".8"/>` : ""}
    ${kind==="boat_gold" ? `<path d="M54 103Q224 139 394 103" fill="none" stroke="#fff0b3" stroke-width="8"/><circle cx="224" cy="111" r="10" fill="#ffe5a0"/>` : ""}
    ${kind==="boat_neon" ? `<path d="M38 101Q224 145 410 101" fill="none" stroke="#75fff0" stroke-width="5"/><circle cx="224" cy="110" r="32" fill="none" stroke="#53f7e0" stroke-width="3" opacity=".6"/>` : ""}
    ${duck ? `<circle cx="374" cy="57" r="30" fill="#ffd43b" stroke="#a56b12" stroke-width="7"/><path d="M394 59Q425 51 433 70Q414 88 392 77Z" fill="#ff8a24" stroke="#a84f13" stroke-width="5"/><circle cx="382" cy="48" r="5" fill="#172033"/>` : ""}
    <path d="M75 132Q224 159 373 132" fill="none" stroke="${accent}" stroke-width="3.5" opacity=".8"/>
    <path d="M147 108Q224 96 301 108L293 132Q224 145 155 132Z" fill="none" stroke="#fff4d5" stroke-width="3" opacity=".75"/>
    <path d="M158 116L158 130M190 111L190 136M224 109L224 139M258 111L258 136M290 116L290 130" stroke="#765338" stroke-width="2.5" opacity=".55"/>
    <path d="M171 79Q224 69 277 79" fill="none" stroke="#fff" stroke-width="4" opacity=".55"/>
    <circle cx="54" cy="91" r="5" fill="#fff1c8" stroke="#7c6042" stroke-width="2"/>
    <circle cx="394" cy="91" r="5" fill="#fff1c8" stroke="#7c6042" stroke-width="2"/>
    </svg>`;
  }
  var fish = {
    sardine:["#86c6d5","#e7f2e9"], truite:["#d58b61","#f1d8b8"], perche:["#8cae62","#dce4a0"], gardon:["#a8b7b8","#f2e6cf"],
    carpe:["#d9a64f","#f5dc8e"], brochet:["#638d75","#d4d8a5"], silure:["#5e7285","#a9b5c3"], ecrevisse:["#d96f50","#f2b48a"],
    saumon:["#e88d76","#f5c2a2"], esturgeon:["#738a9a","#c4d2d7"], demoiselle:["#e9a1bd","#fff0d6"], clown:["#f18a4d","#fff1d2"],
    globe:["#e4b45c","#fff0bb"], pieuvre:["#9b79bb","#e3b2d8"], morue:["#9ca8a1","#e3e7d8"], crabe:["#db765a","#f2c3a2"],
    narval:["#91c5d8","#e7f6f7"], beluga:["#9abec8","#f0f7f2"], thon:["#547f9e","#c5dce1"], espadon:["#648fa7","#d9e8e8"],
    calmar:["#b18bc1","#e5c5dd"], requin:["#718a9a","#d6e0e4"], baleine:["#477fa8","#b8d8e9"], lanterne:["#7c8db4","#d6c6ff"],
    baudroie:["#6c718b","#b9a7d7"], dragon:["#559b8b","#f2c47a"], kraken:["#795c9b","#d5a9e8"]
  };
  function fishSvg(id, index) {
    var p = fish[id] || ["#7298a8","#d9e5e8"], rare = ["carpe","silure","pieuvre","narval","beluga","requin","baleine","dragon","kraken"].indexOf(id)>=0;
    var stripes = ["perche","clown","saumon","demoiselle","thon"].indexOf(id)>=0;
    var long = ["sardine","truite","brochet","esturgeon","thon","espadon","requin"].indexOf(id)>=0;
    var round = ["globe","carpe","demoiselle"].indexOf(id)>=0;
    var body = round ? 'M54 91Q59 35 132 35Q199 34 218 91Q198 147 132 145Q59 144 54 91Z' : long ? 'M42 91Q82 42 174 53Q209 59 222 91Q199 123 174 129Q82 140 42 91Z' : 'M48 91Q60 43 133 43Q197 43 218 91Q197 139 133 139Q60 139 48 91Z';
    var tail = long ? 'M48 91L12 54L18 91L12 128Z' : 'M53 91L16 57L24 91L16 125Z';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="180" viewBox="0 0 240 180" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="b" x2=".15" y2="1"><stop stop-color="${p[1]}"/><stop offset=".48" stop-color="${p[0]}"/><stop offset="1" stop-color="#203b50"/></linearGradient><radialGradient id="shine"><stop stop-color="#fff" stop-opacity=".65"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="125" cy="150" rx="78" ry="8" fill="#071827" opacity=".18"/>
    <path d="${tail}" fill="${p[0]}" stroke="#203b50" stroke-width="5" stroke-linejoin="round"/>
    <path d="M112 52Q131 18 164 35L150 62Z" fill="${p[1]}" stroke="#203b50" stroke-width="4"/>
    <path d="M115 128Q145 160 176 132L151 119Z" fill="${p[0]}" stroke="#203b50" stroke-width="4"/>
    <path d="${body}" fill="url(#b)" stroke="#203b50" stroke-width="5"/>
    ${stripes ? `<path d="M91 52Q75 91 92 132M128 47Q111 91 130 137M166 52Q151 91 169 130" fill="none" stroke="${p[1]}" stroke-width="9" opacity=".82"/>` : ""}
    ${id==="crabe" || id==="ecrevisse" ? `<path d="M75 122L57 151M99 133L91 158M163 132L172 158M188 119L205 145M61 88L37 70M61 97L32 105" stroke="${p[0]}" stroke-width="9" stroke-linecap="round"/>` : ""}
    ${id==="pieuvre" || id==="kraken" ? `<path d="M82 126Q45 143 53 164M106 137Q81 163 94 172M140 139Q131 165 150 171M169 128Q198 148 190 166" fill="none" stroke="${p[0]}" stroke-width="12" stroke-linecap="round"/>` : ""}
    ${id==="espadon" || id==="narval" ? `<path d="M197 85L239 64L207 99Z" fill="${p[1]}" stroke="#203b50" stroke-width="3"/>` : ""}
    ${id==="baleine" || id==="beluga" ? `<path d="M94 127Q123 160 150 131" fill="none" stroke="${p[1]}" stroke-width="9"/><path d="M112 42Q126 28 142 42" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>` : ""}
    <path d="M76 70Q121 44 175 68" fill="none" stroke="#fff" stroke-width="7" opacity=".24" stroke-linecap="round"/>
    <ellipse cx="126" cy="72" rx="48" ry="18" fill="url(#shine)" opacity=".55"/>
    <circle cx="187" cy="82" r="7" fill="#101e2b"/><circle cx="189" cy="80" r="2.5" fill="#fff"/>
    <path d="M204 105Q214 111 222 103" fill="none" stroke="#243d50" stroke-width="3" stroke-linecap="round"/>
    ${rare ? `<path d="M72 38Q132 8 190 43" fill="none" stroke="#fff0bd" stroke-width="3" opacity=".8"/><circle cx="120" cy="28" r="3" fill="#fff0bd"/><circle cx="177" cy="37" r="2" fill="#fff0bd"/>` : ""}
    </svg>`;
  }

  function rodSvg(kind) {
    var p={rod_wood:["#b87943","#f3c27b","#4d3023"],rod_bamboo:["#d5b66b","#f6e1a1","#72522a"],rod_carbon:["#d94c68","#ff9bb0","#26344b"],rod_neon:["#40dccc","#a8fff2","#634be0"],rod_fibre:["#3b91b6","#9ce5f1","#173d5b"],rod_titane:["#9caebe","#f3f8fa","#364a61"],rod_cristal:["#74c9f5","#e2f8ff","#3a74bb"],rod_magma:["#e65a32","#ffc36b","#572b35"],rod_duck:["#f0b52d","#fff09b","#a95723"]}[kind]||["#b87943","#f3c27b","#4d3023"];
    return `<svg xmlns="http://www.w3.org/2000/svg" width="448" height="56" viewBox="0 0 448 56"><defs><linearGradient id="blank" x2="0" y2="1"><stop stop-color="${p[1]}"/><stop offset=".48" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[2]}"/></linearGradient><linearGradient id="grip" x2="0" y2="1"><stop stop-color="#526779"/><stop offset="1" stop-color="#142b40"/></linearGradient></defs><path d="M12 20Q165 19 300 18Q390 17 431 10" fill="none" stroke="#10283d" stroke-width="8" stroke-linecap="round" opacity=".55"/><path d="M12 19Q165 18 300 17Q390 16 431 9" fill="none" stroke="url(#blank)" stroke-width="5.5" stroke-linecap="round"/><path d="M18 16L69 14L74 26L14 27Z" fill="url(#grip)" stroke="#0e263a" stroke-width="2"/><path d="M20 14L20 26M29 14L29 26M38 14L38 26M47 14L47 26M56 14L56 26" stroke="#a8bdca" stroke-width="1.5"/><path d="M67 13L81 14L84 25L68 26Z" fill="${p[2]}" stroke="#142b40" stroke-width="2"/><path d="M86 17L86 22M142 15L142 21M203 14L203 20M265 13L265 19M326 12L326 18M385 10L385 16" stroke="${p[1]}" stroke-width="3" stroke-linecap="round"/><path d="M86 14L86 24M142 12L142 22M203 11L203 21M265 10L265 20M326 9L326 19M385 7L385 17" stroke="#18344b" stroke-width="1.5"/><path d="M431 9Q440 5 444 2" fill="none" stroke="${p[1]}" stroke-width="2" stroke-linecap="round"/></svg>`;
  }
  function lureSvg(kind) {
    var p={lure_classic:["#f04452","#ffbd77"],lure_spoon:["#c5d6df","#fff5d4"],lure_duck:["#ffd43b","#ff8a24"],lure_orb:["#9c75e8","#e7c7ff"],lure_mouche:["#c46c43","#f7d28d"],lure_crevette:["#ef8b9b","#ffd2c9"],lure_meduse:["#7b72df","#9df4f0"]}[kind]||["#f04452","#ffbd77"];
    var shape=kind==="lure_duck"?'<path d="M56 112Q53 64 96 61Q139 64 136 112Q133 155 96 160Q59 155 56 112Z" fill="#ffd43b" stroke="#a56b12" stroke-width="6"/><path d="M128 95Q166 87 169 111Q149 131 128 116Z" fill="#ff8a24" stroke="#a84f13" stroke-width="5"/><circle cx="111" cy="89" r="6" fill="#172033"/>':
    kind==="lure_spoon"?'<path d="M96 52Q151 73 137 129Q124 177 96 186Q68 177 55 129Q41 73 96 52Z" fill="url(#body)" stroke="#607b8b" stroke-width="6"/><path d="M73 80Q98 62 119 83Q135 103 118 139" fill="none" stroke="#fff" stroke-width="8" opacity=".7"/>':
    kind==="lure_orb"?'<circle cx="96" cy="112" r="51" fill="url(#body)" stroke="#e5d6ff" stroke-width="6"/><circle cx="96" cy="112" r="34" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>':
    kind==="lure_mouche"?'<path d="M96 68V158" stroke="#70452e" stroke-width="9"/><path d="M91 96Q43 48 36 94Q52 120 91 108ZM101 96Q149 48 156 94Q140 120 101 108Z" fill="${p[1]}" stroke="#8e604b" stroke-width="4"/><path d="M95 77L73 56M98 82L119 58M94 133L68 155M100 133L126 155" stroke="${p[0]}" stroke-width="5"/>':
    kind==="lure_crevette"?'<path d="M58 121Q61 75 103 71Q145 72 139 112Q132 149 96 157Q69 151 58 121Z" fill="url(#body)" stroke="#a34d62" stroke-width="5"/><path d="M72 91Q61 122 86 143M91 78Q79 119 106 151M112 79Q101 117 126 136" fill="none" stroke="#ffe0d7" stroke-width="5"/>':
    kind==="lure_meduse"?'<path d="M48 113Q48 55 96 55Q144 55 144 113Q144 140 96 146Q48 140 48 113Z" fill="url(#body)" stroke="#6456b8" stroke-width="6"/><path d="M64 143Q53 174 72 190M84 145Q78 179 96 198M108 145Q124 177 116 194M129 141Q151 168 139 185" fill="none" stroke="${p[1]}" stroke-width="8" stroke-linecap="round"/>':
    '<path d="M96 53Q137 72 133 119Q127 160 96 171Q65 160 59 119Q55 72 96 53Z" fill="url(#body)" stroke="#8d3442" stroke-width="6"/><path d="M72 91Q96 70 120 91" fill="none" stroke="#fff" stroke-width="7" opacity=".7"/>';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="232" viewBox="0 0 192 232"><defs><linearGradient id="body" x2=".2" y2="1"><stop stop-color="${p[1]}"/><stop offset=".5" stop-color="${p[0]}"/><stop offset="1" stop-color="#273d57"/></linearGradient></defs><path d="M96 8V42" stroke="#d7e6ed" stroke-width="4" stroke-linecap="round"/><circle cx="96" cy="8" r="5" fill="#f7e4a8" stroke="#516c7c" stroke-width="2"/>${shape}<path d="M96 169V189M96 189Q69 203 77 218M96 189Q123 203 115 218" fill="none" stroke="#9eb4c2" stroke-width="4" stroke-linecap="round"/><path d="M68 73Q96 54 124 73" fill="none" stroke="#fff" stroke-width="5" opacity=".24"/></svg>`;
  }
  ["rod_wood","rod_bamboo","rod_carbon","rod_neon","rod_fibre","rod_titane","rod_cristal","rod_magma","rod_duck"].forEach(function(k){ S[k]=image(rodSvg(k)); });
  ["lure_classic","lure_spoon","lure_duck","lure_orb","lure_mouche","lure_crevette","lure_meduse"].forEach(function(k){ S[k]=image(lureSvg(k)); });
  ["char_classic","char_pirate","char_cyber","char_marin"].forEach(function(k){ S[k]=image(character(k)); });
  ["boat","boat_pneu","boat_viking","boat_pirate","boat_neon","boat_gold","boat_fantome","boat_chalutier","boat_kayak","boat_voilier"].forEach(function(k){ S[k]=image(boat(k)); });
  S.boat_classic = S.boat;
  Object.keys(fish).forEach(function(id,i){ S["fish_"+id]=image(fishSvg(id,i)); });

  function scenery(ctx,w,y,day,spot,phase) {
    ctx.save(); ctx.globalAlpha=.72;
    var colors = spot==="glace" ? ["#d9eff6","#8bb9d2"] : spot==="recif" ? ["#e58d77","#8d5c9d"] : spot==="abysse" ? ["#4a376e","#1a294d"] : ["#254e4a","#173b43"];
    function hill(x,base,amp,color,seed) {
      ctx.fillStyle=color; ctx.beginPath(); ctx.moveTo(x, y);
      for(var px=x;px<=x+w/2;px+=12) ctx.lineTo(px, y-amp*(.4+.6*Math.abs(Math.sin(px*.013+seed))));
      ctx.lineTo(x+w/2,y);ctx.closePath();ctx.fill();
    }
    if(spot==="recif") {
      for(var c=0;c<8;c++){var x=(c+.5)*w/8;ctx.strokeStyle=["#e77d72","#e9b46b","#a77bd1"][c%3];ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-20-(c%3)*8);ctx.lineTo(x-9,y-32-(c%3)*8);ctx.moveTo(x,y-18);ctx.lineTo(x+10,y-29);ctx.stroke();}
    } else if(spot==="glace") {
      for(var q=0;q<5;q++){var ix=q*w/4;ctx.fillStyle=q%2?"#b8d8e8":"#e7f4f7";ctx.beginPath();ctx.moveTo(ix-28,y);ctx.lineTo(ix,y-18-(q%3)*14);ctx.lineTo(ix+32,y);ctx.fill();}
    } else if(spot==="abysse") {
      for(var z=0;z<14;z++){var bx=(z*79+20)%w;ctx.fillStyle=z%2?"#36cdbb":"#9d79d9";ctx.globalAlpha=.25+.2*Math.sin(phase+z);ctx.beginPath();ctx.arc(bx,y-8-(z%4)*8,3+z%3,0,Math.PI*2);ctx.fill();}
    } else {
      hill(0,y,spot==="riviere"?30:22,colors[0],1);hill(w/2,y,spot==="riviere"?24:17,colors[1],3);
      if(spot==="lac" || spot==="riviere") for(var t=0;t<7;t++){var tx=t*w/7+18;ctx.fillStyle=t%2?"#244e47":"#1c403d";ctx.beginPath();ctx.moveTo(tx-13,y);ctx.lineTo(tx,y-20-(t%3)*8);ctx.lineTo(tx+13,y);ctx.fill();}
    }
    ctx.restore();
  }
  function underwater(ctx,w,h,y,spot,phase) {
    ctx.save();
    if(spot==="recif") {
      for(var i=0;i<10;i++){var x=i*w/10+12;ctx.strokeStyle=["#f18b76","#f0b46f","#a985d0"][i%3];ctx.lineWidth=6;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(x,h);ctx.quadraticCurveTo(x-8,h-35,x+4,h-52-(i%3)*9);ctx.moveTo(x+2,h-27);ctx.lineTo(x+17,h-43);ctx.stroke();}
    } else if(spot!=="abysse" && spot!=="glace") {
      for(var j=0;j<12;j++){var sx=(j*67+25)%w;ctx.strokeStyle=j%2?"rgba(96,190,153,.35)":"rgba(71,158,143,.32)";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(sx,h);ctx.quadraticCurveTo(sx-10,h-26,sx+Math.sin(phase+j)*9,h-48-(j%4)*7);ctx.stroke();}
    }
    ctx.restore();
  }
  window.PremiumArt = { drawHorizon:scenery, drawUnderwater:underwater };
})();