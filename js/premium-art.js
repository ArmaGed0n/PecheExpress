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
      char_classic:{coat:"#167b96",dark:"#12445e",trim:"#ffd36e",accent:"#f36f4f",skin:"#f4c49b",hair:"#4a3028",cap:"#f5f2e8"},
      char_pirate:{coat:"#33405d",dark:"#1c263d",trim:"#f5bd54",accent:"#cf4c55",skin:"#e8b18b",hair:"#302331",cap:"#29263b"},
      char_cyber:{coat:"#293c5c",dark:"#172b45",trim:"#5af0dc",accent:"#a477ff",skin:"#edbd9c",hair:"#302c49",cap:"#1d3451"},
      char_marin:{coat:"#f4f1e7",dark:"#b9d1d6",trim:"#327e9e",accent:"#e96b58",skin:"#f4c49b",hair:"#4a3028",cap:"#f8f6eb"}
    }[kind] || {coat:"#167b96",dark:"#12445e",trim:"#ffd36e",accent:"#f36f4f",skin:"#f4c49b",hair:"#4a3028",cap:"#f5f2e8"};
    var pirate=kind==="char_pirate", cyber=kind==="char_cyber", marine=kind==="char_marin";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="176" height="224" viewBox="0 0 176 224">
    <defs>
      <linearGradient id="face" x2=".15" y2="1"><stop stop-color="#ffe2c4"/><stop offset="1" stop-color="${p.skin}"/></linearGradient>
      <linearGradient id="shirt" x2="0" y2="1"><stop stop-color="${p.coat}"/><stop offset="1" stop-color="${p.dark}"/></linearGradient>
      <linearGradient id="boot" x2="0" y2="1"><stop stop-color="#dca56d"/><stop offset="1" stop-color="#70452e"/></linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <ellipse cx="88" cy="215" rx="43" ry="5" fill="#061827" opacity=".28" filter="url(#shadow)"/>
    <!-- jambes et chaussures, légèrement écartées pour une assise stable -->
    <path d="M66 166L62 198Q61 204 68 205H82L87 174Z" fill="#26394d" stroke="#14283b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M91 174L94 205H108Q116 204 113 198L108 166Z" fill="#26394d" stroke="#14283b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M60 198Q72 195 84 201L85 213H54Q53 205 60 198Z" fill="url(#boot)" stroke="#65412d" stroke-width="3"/>
    <path d="M94 201Q106 195 117 199Q123 205 120 213H93Z" fill="url(#boot)" stroke="#65412d" stroke-width="3"/>
    <path d="M60 207H82M99 207H116" stroke="#ffe0a6" stroke-width="2.5" opacity=".8"/>
    <!-- bras derrière le torse, mains visibles sur les côtés -->
    <path d="M54 119Q34 124 30 148Q27 164 43 172Q52 176 59 164L53 154Q47 149 53 140L66 139Z" fill="url(#face)" stroke="#9e684e" stroke-width="4" stroke-linejoin="round"/>
    <path d="M122 119Q142 124 146 148Q149 164 133 172Q124 176 117 164L123 154Q129 149 123 140L110 139Z" fill="url(#face)" stroke="#9e684e" stroke-width="4" stroke-linejoin="round"/>
    <path d="M38 160Q45 166 51 160M138 160Q131 166 125 160" fill="none" stroke="#c98765" stroke-width="2.5" stroke-linecap="round"/>
    <!-- veste courte et volumineuse -->
    <path d="M54 113Q65 103 77 104H99Q113 104 122 114L132 178Q111 190 88 190Q65 190 44 178Z" fill="url(#shirt)" stroke="#14283b" stroke-width="5" stroke-linejoin="round"/>
    <path d="M68 109L88 141L108 109L121 124L108 161H68L55 124Z" fill="${marine?"#f8f4e8":p.coat}" stroke="${p.trim}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M78 141H98L104 184H72Z" fill="${p.accent}" stroke="${p.dark}" stroke-width="3"/>
    <path d="M88 147V177" stroke="#fff4d8" stroke-width="2.5" opacity=".6"/>
    <path d="M58 120L70 132L77 139M118 120L106 132L99 139" fill="none" stroke="#fff4d8" stroke-width="3" opacity=".65"/>
    <path d="M57 116Q69 108 77 108L88 137L68 132Z" fill="${p.trim}" stroke="${p.dark}" stroke-width="2"/>
    <path d="M119 116Q107 108 99 108L88 137L108 132Z" fill="${p.trim}" stroke="${p.dark}" stroke-width="2"/>
    <circle cx="88" cy="157" r="7" fill="#fff0bd" stroke="#7b603a" stroke-width="2.5"/><path d="M88 152V162M83 157H93" stroke="#7b603a" stroke-width="1.8"/>
    <path d="M51 177Q88 189 125 177" fill="none" stroke="${p.trim}" stroke-width="3.5" opacity=".9"/>
    <!-- cou, oreilles et grande tête expressive -->
    <path d="M77 101V118Q88 128 99 118V101Z" fill="url(#face)" stroke="#a56e50" stroke-width="2.5"/>
    <circle cx="51" cy="75" r="10" fill="url(#face)" stroke="#a56e50" stroke-width="2.5"/><circle cx="125" cy="75" r="10" fill="url(#face)" stroke="#a56e50" stroke-width="2.5"/>
    <ellipse cx="88" cy="75" rx="38" ry="44" fill="url(#face)" stroke="#a56e50" stroke-width="3.5"/>
    <path d="M51 73Q49 35 88 31Q127 35 125 73Q116 57 99 56Q72 53 51 73Z" fill="${p.hair}"/>
    <path d="M58 86Q65 93 75 91M101 91Q111 93 118 86" fill="none" stroke="#d49470" stroke-width="2.5" opacity=".55"/>
    <ellipse cx="74" cy="76" rx="5.2" ry="6.8" fill="#17283a"/><ellipse cx="102" cy="76" rx="5.2" ry="6.8" fill="#17283a"/>
    <circle cx="76" cy="73.5" r="2.2" fill="#fff"/><circle cx="104" cy="73.5" r="2.2" fill="#fff"/>
    <path d="M66 65Q74 60 82 65M94 65Q102 60 110 65" fill="none" stroke="${p.hair}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M88 80Q83 88 88 90" fill="none" stroke="#bd8063" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M79 97Q88 104 97 97" fill="none" stroke="#a6534b" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="64" cy="90" rx="7" ry="4" fill="#f28f86" opacity=".3"/><ellipse cx="112" cy="90" rx="7" ry="4" fill="#f28f86" opacity=".3"/>
    <!-- couvre-chef / identité visuelle -->
    ${pirate ? `<path d="M47 61Q88 40 129 61L120 74Q88 64 56 74Z" fill="#22263a" stroke="#f1bf59" stroke-width="4"/><path d="M47 57Q88 20 129 57L120 65H56Z" fill="#25263a" stroke="#f1bf59" stroke-width="4"/><path d="M88 43L96 54L88 64L80 54Z" fill="#fff0ce"/><circle cx="88" cy="54" r="2.5" fill="#f1bf59"/>` : ""}
    ${cyber ? `<path d="M47 65Q88 20 129 65L119 78Q88 53 57 78Z" fill="#1d3150" stroke="#5af0dc" stroke-width="4.5"/><path d="M57 76H119" stroke="#8affef" stroke-width="5.5" stroke-linecap="round"/><path d="M67 79H109" stroke="#162b46" stroke-width="2.5"/><circle cx="88" cy="51" r="5.5" fill="#b68aff" stroke="#e8dcff" stroke-width="2"/><path d="M57 84L68 81M119 84L108 81" stroke="#5af0dc" stroke-width="2.5"/>` : ""}
    ${marine ? `<path d="M46 59Q88 27 130 59L120 69H56Z" fill="#fff9e9" stroke="#397e9d" stroke-width="4"/><path d="M45 66Q88 53 131 66L126 76Q88 67 50 76Z" fill="#327c9c" stroke="#1b526e" stroke-width="2"/><path d="M88 40V58" stroke="#e5c27b" stroke-width="3"/>` : ""}
    ${!pirate&&!cyber&&!marine ? `<path d="M46 58Q88 26 130 58L120 68H56Z" fill="${p.cap}" stroke="#718a98" stroke-width="3.5"/><path d="M44 66Q88 53 132 66L127 76Q88 68 49 76Z" fill="#267b9d" stroke="#174c69" stroke-width="3"/><path d="M60 59Q88 46 116 59" fill="none" stroke="#fff" stroke-width="2.5" opacity=".8"/>` : ""}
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