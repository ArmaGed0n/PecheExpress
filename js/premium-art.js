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
    var cfg = {
      char_classic: {coat:"#176b83",trim:"#e7c77f",accent:"#d65c42",skin:"#e8b98e",hair:"#594331"},
      char_pirate: {coat:"#26364e",trim:"#d6a64f",accent:"#b94742",skin:"#dca77e",hair:"#30263a"},
      char_cyber: {coat:"#24334d",trim:"#56e0d1",accent:"#a46cff",skin:"#d9ad91",hair:"#342b43"},
      char_marin: {coat:"#e8e8dc",trim:"#2c7595",accent:"#d95e50",skin:"#e8b98e",hair:"#594331"}
    }[kind] || {coat:"#176b83",trim:"#e7c77f",accent:"#d65c42",skin:"#e8b98e",hair:"#594331"};
    var pirate=kind==="char_pirate", cyber=kind==="char_cyber", marine=kind==="char_marin";
    var uniform = marine ? "#f5f2e7" : cfg.coat;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="176" height="224" viewBox="0 0 176 224" role="img">
    <defs>
      <linearGradient id="skin" x1="0" y1="0" x2="0.15" y2="1"><stop stop-color="#ffe0bd"/><stop offset="1" stop-color="${cfg.skin}"/></linearGradient>
      <linearGradient id="jacket" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${cfg.coat}"/><stop offset="1" stop-color="#101e31"/></linearGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff3c9"/><stop offset="1" stop-color="${cfg.trim}"/></linearGradient>
      <linearGradient id="boot" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d89a5c"/><stop offset="1" stop-color="#75452f"/></linearGradient>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <ellipse cx="88" cy="216" rx="43" ry="5" fill="#071525" opacity=".34" filter="url(#softShadow)"/>
    <path d="M66 169L62 203Q61 208 68 209H82L87 177Z" fill="#26364a" stroke="#101c2b" stroke-width="3"/>
    <path d="M91 177L94 209H109Q116 208 113 201L108 169Z" fill="#26364a" stroke="#101c2b" stroke-width="3"/>
    <path d="M61 202Q72 199 84 204L85 214H55Q54 207 61 202Z" fill="url(#boot)" stroke="#5d402e" stroke-width="3"/>
    <path d="M94 204Q106 199 116 203Q122 207 119 214H93Z" fill="url(#boot)" stroke="#5d402e" stroke-width="3"/>
    <path d="M61 208H82M99 208H116" stroke="#f4d29a" stroke-width="2" opacity=".7"/>
    <path d="M54 126Q34 131 31 153Q29 170 45 178Q53 180 58 169L52 160Q46 155 52 146L65 143Z" fill="url(#skin)" stroke="#9d684e" stroke-width="3"/>
    <path d="M122 126Q142 131 145 153Q147 170 131 178Q123 180 118 169L124 160Q130 155 124 146L111 143Z" fill="url(#skin)" stroke="#9d684e" stroke-width="3"/>
    <path d="M36 164Q42 170 50 164M140 164Q134 170 126 164" fill="none" stroke="#9d684e" stroke-width="2" opacity=".7"/>
    <path d="M55 116Q65 108 77 108H99Q112 109 121 117L132 181Q112 193 88 193Q64 193 44 181Z" fill="url(#jacket)" stroke="#0a1a2a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M70 113L88 144L106 113L119 126L105 164H71L57 126Z" fill="${uniform}" stroke="${cfg.trim}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M79 143H97L104 188H72Z" fill="${cfg.accent}" stroke="#14283b" stroke-width="2"/>
    <path d="M88 148V181" stroke="#fff1d2" stroke-width="2" opacity=".55"/>
    <circle cx="88" cy="158" r="6.5" fill="url(#gold)" stroke="#795b34" stroke-width="2"/>
    <path d="M88 154V162M84 158H92" stroke="#78582e" stroke-width="1.5"/>
    <path d="M56 133L67 143M120 133L109 143" stroke="${cfg.trim}" stroke-width="3" stroke-linecap="round"/>
    <path d="M55 120Q65 112 74 112L88 139L70 133Z" fill="${cfg.trim}" opacity=".95"/>
    <path d="M121 120Q111 112 102 112L88 139L106 133Z" fill="${cfg.trim}" opacity=".95"/>
    <path d="M58 123L69 130M118 123L107 130" stroke="#fff4d5" stroke-width="2" opacity=".65"/>
    <path d="M78 106V119Q88 127 98 119V105Z" fill="url(#skin)" stroke="#a56d50" stroke-width="2"/>
    <circle cx="51" cy="78" r="8" fill="url(#skin)" stroke="#9d684e" stroke-width="2"/>
    <circle cx="125" cy="78" r="8" fill="url(#skin)" stroke="#9d684e" stroke-width="2"/>
    <ellipse cx="88" cy="77" rx="36" ry="43" fill="url(#skin)" stroke="#9d684e" stroke-width="3"/>
    <path d="M54 75Q55 39 88 35Q121 39 122 75Q111 58 89 59Q68 57 54 75Z" fill="${cfg.hair}"/>
    <path d="M60 88Q67 96 76 94M100 94Q109 96 116 88" fill="none" stroke="#c58d6b" stroke-width="2" opacity=".55"/>
    <ellipse cx="75" cy="78" rx="4.1" ry="5.3" fill="#172334"/><ellipse cx="101" cy="78" rx="4.1" ry="5.3" fill="#172334"/>
    <circle cx="76.5" cy="76" r="1.7" fill="#fff"/><circle cx="102.5" cy="76" r="1.7" fill="#fff"/>
    <path d="M68 68Q75 64 81 68M95 68Q102 64 108 68" fill="none" stroke="${cfg.hair}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M87 82Q83 90 88 91" fill="none" stroke="#b87961" stroke-width="2" stroke-linecap="round"/>
    <path d="M81 98Q88 103 95 98" fill="none" stroke="#9b5b4b" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="66" cy="91" rx="5" ry="3" fill="#ef9b8c" opacity=".24"/><ellipse cx="110" cy="91" rx="5" ry="3" fill="#ef9b8c" opacity=".24"/>
    ${pirate ? `<path d="M51 62Q88 44 125 62L117 74Q88 64 59 74Z" fill="#24283a" stroke="#c89a4d" stroke-width="4"/><path d="M50 57Q88 23 126 57L119 64H57Z" fill="#22283a" stroke="#c89a4d" stroke-width="4"/><path d="M88 45L94 54L88 63L82 54Z" fill="#f3e5c8"/><circle cx="88" cy="54" r="2" fill="#c89a4d"/>` : ""}
    ${cyber ? `<path d="M49 66Q88 24 127 66L118 77Q88 54 58 77Z" fill="#1b2e49" stroke="#53e5d7" stroke-width="4"/><path d="M59 76H117" stroke="#70fff0" stroke-width="5" stroke-linecap="round"/><path d="M70 78H106" stroke="#1b2940" stroke-width="2"/><circle cx="88" cy="54" r="5" fill="#b28aff" stroke="#e0cfff" stroke-width="1.5"/><path d="M61 83L69 80M115 83L107 80" stroke="#53e5d7" stroke-width="2"/>` : ""}
    ${marine ? `<path d="M48 59Q88 32 128 59L119 68H57Z" fill="#f7f4e9" stroke="#367c99" stroke-width="4"/><path d="M47 65Q88 55 129 65L125 74Q88 67 51 74Z" fill="#347b9a"/><path d="M88 43V58" stroke="#d6b56c" stroke-width="3"/>` : ""}
    ${!pirate && !cyber && !marine ? `<path d="M48 58Q88 28 128 58L119 67H57Z" fill="#f4f1e7" stroke="#6b8795" stroke-width="3"/><path d="M46 65Q88 54 130 65L126 74Q88 67 50 74Z" fill="#276d91" stroke="#173c59" stroke-width="3"/><path d="M62 59Q88 48 114 59" fill="none" stroke="#fff" stroke-width="2" opacity=".75"/>` : ""}
    <path d="M48 177Q88 190 128 177" fill="none" stroke="${cfg.trim}" stroke-width="3" opacity=".9"/>
    <path d="M57 184L70 188M119 184L106 188" stroke="#fff" stroke-width="2" opacity=".22"/>
    </svg>`;
  }
  function boat(kind) {
    var c = {
      boat:"#287f9b", boat_pneu:"#d8e2df", boat_viking:"#8e4d32", boat_pirate:"#26384d",
      boat_neon:"#176d79", boat_gold:"#9a7137", boat_fantome:"#536c83", boat_chalutier:"#416b79",
      boat_kayak:"#d36b38", boat_voilier:"#3e7791"
    }[kind] || "#287f9b";
    var accent = kind === "boat_gold" ? "#f3d28b" : kind === "boat_neon" ? "#6effe2" : kind === "boat_pirate" ? "#d5a45c" : "#e8d4a7";
    var sail = kind === "boat_voilier" || kind === "boat_viking";
    var duck = kind === "boat_duck";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 200">
    <defs><linearGradient id="h" x2="0" y2="1"><stop stop-color="#${c.slice(1)}"/><stop offset="1" stop-color="#102c42"/></linearGradient><linearGradient id="deck" x2="0" y2="1"><stop stop-color="#f1dfb8"/><stop offset="1" stop-color="#a77c4e"/></linearGradient></defs>
    <ellipse cx="220" cy="179" rx="178" ry="11" fill="#061523" opacity=".35"/>
    <path d="M34 111Q66 163 156 171H293Q381 164 414 105Q391 187 292 191H154Q62 183 34 111Z" fill="#0b2638" stroke="#071a2a" stroke-width="8"/>
    <path d="M29 91Q126 119 220 116Q331 114 419 82Q398 153 300 164H147Q57 150 29 91Z" fill="url(#h)" stroke="${accent}" stroke-width="8"/>
    <path d="M55 97Q146 130 255 124Q333 120 389 97" fill="none" stroke="#f8f2df" stroke-width="7" opacity=".8"/>
    <path d="M137 119Q159 92 197 99L221 132H143Z" fill="url(#deck)" stroke="#704e37" stroke-width="5"/>
    <path d="M154 104V77Q154 66 166 66H207Q220 66 220 80V119" fill="#d9e7e8" stroke="#536f7e" stroke-width="5"/>
    <path d="M162 78H211M162 93H211" stroke="#6b91a0" stroke-width="4"/>
    ${sail ? `<path d="M225 105V16" stroke="#624a36" stroke-width="8"/><path d="M219 24L219 96L144 92Z" fill="#f1e8d1" stroke="#9c8765" stroke-width="4"/><path d="M232 30L232 94L300 91Z" fill="#d6b66e" stroke="#8b7149" stroke-width="4"/>` : ""}
    ${kind === "boat_chalutier" ? `<path d="M282 92V35H354V95M285 43L351 43M292 50L344 86" fill="none" stroke="#d7e3df" stroke-width="7"/><path d="M354 44L392 83" stroke="#d7e3df" stroke-width="5"/>` : ""}
    ${kind === "boat_kayak" ? `<path d="M61 112Q180 91 376 103" fill="none" stroke="#ffe0a2" stroke-width="6"/><ellipse cx="221" cy="109" rx="28" ry="9" fill="#102c42"/>` : ""}
    ${kind === "boat_fantome" ? `<path d="M76 104Q115 67 150 104Q185 55 223 103Q269 60 302 102Q348 70 384 98" fill="none" stroke="#8df9e6" stroke-width="6" opacity=".75"/>` : ""}
    ${kind === "boat_gold" ? `<path d="M70 108Q220 145 380 100" fill="none" stroke="#fff0b3" stroke-width="9"/><circle cx="224" cy="110" r="11" fill="#ffe5a0"/>` : ""}
    ${kind === "boat_neon" ? `<path d="M45 103Q220 148 401 94" fill="none" stroke="#75fff0" stroke-width="5" opacity=".9"/><circle cx="220" cy="112" r="34" fill="none" stroke="#53f7e0" stroke-width="3" opacity=".5"/>` : ""}
    ${duck ? '<circle cx="365" cy="63" r="31" fill="#ffd43b" stroke="#a56b12" stroke-width="7"/><path d="M385 65Q420 58 429 76Q410 93 383 82Z" fill="#ff8a24" stroke="#a84f13" stroke-width="5"/><circle cx="373" cy="53" r="5" fill="#172033"/>' : ""}
    <path d="M69 137Q150 157 281 155" fill="none" stroke="${accent}" stroke-width="4" opacity=".8"/>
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