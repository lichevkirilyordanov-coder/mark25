// Disegna ogni immagine come una superficie 3D vera: una griglia spinta in avanti
// dalla mappa di profondità, con la luce che scorre sui volumi quando ruota.
window.Rilievo = function (tela) {
  const gl = tela.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  const VS = `#version 300 es
  in vec2 uv;
  uniform vec2 schermo, misura; uniform vec3 pos; uniform vec2 rot;
  uniform float fuoco, spinta, sagoma, ombra; uniform sampler2D rilievo;
  // scena: t va da -1 (prima della posa) a 1 (dopo); a 0 tutto è esattamente come disegnato
  uniform float t, libera, orlo; uniform vec4 muovi; uniform vec4 snodoA[5]; uniform vec2 snodoB[5];
  out vec2 vUv; out vec3 vN0, vN;
  vec3 gira(vec3 p){
    float a=rot.x,b=rot.y;
    p=vec3(p.x, p.y*cos(a)-p.z*sin(a), p.y*sin(a)+p.z*cos(a));
    return vec3(p.x*cos(b)+p.z*sin(b), p.y, -p.x*sin(b)+p.z*cos(b));
  }
  vec2 ruota(vec2 v,float a){ float c=cos(a),s=sin(a); return vec2(c*v.x-s*v.y, s*v.x+c*v.y); }
  vec2 scena(vec2 u){
    float r=misura.x/misura.y; vec2 k=vec2(r,1.), q=u*k, o=q;
    for(int i=0;i<5;i++){
      float R=snodoA[i].z; if(R<=0.) continue;
      vec2 g=vec2(snodoA[i].w,snodoB[i].x)*k;
      float w=1.-smoothstep(R*.35,R,distance(o,snodoA[i].xy*k));
      q+=(ruota(o-g,snodoB[i].y*t)-(o-g))*w;
    }
    vec2 c=vec2(.5)*k;
    q=c+ruota(q-c,muovi.w*t)*(1.+muovi.z*t)+muovi.xy*t;
    vec2 b=smoothstep(vec2(0.),vec2(.05),u)*smoothstep(vec2(0.),vec2(.05),1.-u);
    return mix(o,q,mix(b.x*b.y,1.,libera))/k;
  }

  // Forma di albo. libro 1: chiuso, cerniera a sinistra, la copertina si alza di "apre". libro 2: aperto, piega al centro.
  uniform float libro, apre; uniform vec3 foglio;
  vec3 piega(vec3 p, vec2 m){
    if(libro<.5) return p;
    if(libro<1.5){
      float s0=m.x*.045, s=p.x+m.x*.5-s0; if(s<=0.) return p+foglio;
      float a=apre*(.55+.45*clamp(s/m.x,0.,1.));
      return vec3(s*cos(a)-p.z*sin(a)+s0-m.x*.5, p.y, s*sin(a)+p.z*cos(a))+foglio;
    }
    float g=sign(p.x), s=abs(p.x), k=s/(m.x*.5), z=p.z+m.x*.03*sin(3.1416*pow(k,.6));
    return vec3(g*(s*cos(apre)-z*sin(apre)), p.y, s*sin(apre)+z*cos(apre))+foglio;
  }
  uniform float dorso;
  void main(){
    vUv=uv; vec3 p;
    if(ombra>.5){ p=vec3((uv.x-.5)*misura.x, 0., (uv.y-.5)*misura.y); vN=vN0=vec3(0,0,1); }
    else{
      vec3 m=textureLod(rilievo,uv,0.).rgb;
      vec2 b=smoothstep(vec2(0.),vec2(orlo),uv)*smoothstep(vec2(0.),vec2(orlo),1.-uv);
      float z=sagoma>.5 ? m.b-.45 : m.b*b.x*b.y;
      vec2 q=scena(uv);
      // figure intere: tolta la prospettiva che la foto ha già, così di fronte coincide con l'originale (niente teste rimpicciolite)
      if(sagoma>.5) q=.5+(q-.5)*(1.-z*spinta/(fuoco-pos.z));
      if(dorso>0.) p=gira(vec3(-misura.x*.5,(.5-uv.y)*misura.y,-dorso*uv.x));
      else p=gira(piega(vec3((q.x-.5)*misura.x,(.5-q.y)*misura.y,z*spinta),misura));
    }
    p+=pos;
    float w=1.-p.z/fuoco;
    gl_Position=vec4(2.*p.x/schermo.x, 2.*p.y/schermo.y, -p.z/6000.*w, w);
  }`;
  const FS = `#version 300 es
  precision highp float;
  in vec2 vUv; in vec3 vN0, vN;
  uniform sampler2D colore, rilievo; uniform vec2 rot; uniform float sagoma, ombra, vela, luce; uniform vec3 scorri; // x, y, scala
  uniform float libro, carta, apre, dorso, pagina; uniform vec2 misura;
  uniform float metallo, nitido; uniform vec2 lume; // armature: forza dei riflessi, nitidezza, dove sta la luce
  // luce da cinema: solo per le armature che hanno le "luci" in dati.js. lampade: x, y, larghezza, altezza; accese: forza e inclinazione di ognuna
  uniform float cinema, pulisci; uniform vec4 ritagli[2]; uniform vec3 bianchi; /* x, y e raggio del reattore, da lasciare acceso */ uniform vec4 lampade[5]; uniform vec2 accese[5];
  // le luci dello studio, come si specchiano sul metallo: un pannello largo, uno stretto, il soffitto.
  // Hanno bordi morbidi: una striscia sottile, in mezzo a un volto, sembrava una piega nella lamiera
  float studio(vec3 r){
    vec2 q=r.xy-lume*.55; float c=(q.y-.72)/.24;
    float a=smoothstep(.08,.44,q.x)*(1.-smoothstep(.5,.92,q.x)), b=smoothstep(-.9,-.68,q.x)*(1.-smoothstep(-.6,-.34,q.x));
    return .95*a*smoothstep(-.8,.15,q.y)+.6*b*smoothstep(-.6,.2,q.y)+.5*exp(-c*c);
  }
  // ombra della cordonatura (chiuso) o della piega centrale (aperto)
  float quad(float x){ return x*x; } // mai pow() su numeri negativi: su molti telefoni dà macchie nere
  float cordone(float x){
    if(libro<.5) return 1.;
    if(libro<1.5) return 1.-.32*exp(-quad((x-.045)*150.))-.16*exp(-x*32.)+.1*exp(-quad((x-.06)*110.));
    float k=abs(x-.5); return 1.-.5*exp(-k*70.)-.2*exp(-k*14.)+.07*exp(-quad((k-.16)*9.));
  }
  vec4 punti(vec2 u, vec4 c){ // punti metallici
    if(libro<1.5) return c;
    vec2 p=vec2((u.x-.5)*misura.x,(abs(u.y-.5)-.2)*misura.y); float l=1.-smoothstep(.9,1.6,abs(p.x)); 
    return mix(c,vec4(vec3(.62+.3*(1.-abs(p.x))),1.),l*step(abs(p.y),misura.y*.022));
  }
  out vec4 esce;
  vec3 gira(vec3 p){
    float a=rot.x,b=rot.y;
    p=vec3(p.x, p.y*cos(a)-p.z*sin(a), p.y*sin(a)+p.z*cos(a));
    return vec3(p.x*cos(b)+p.z*sin(b), p.y, -p.x*sin(b)+p.z*cos(b));
  }
  void main(){
    if(ombra>.5){ float d=length(vUv-.5)*2.; float s=1.-smoothstep(0.,1.,d); esce=vec4(0,0,0,s*s*.6*vela); return; }
    if(dorso>0.){ // costa: colore del bordo di copertina, con i due punti
      vec3 k=textureLod(colore,vec2(.012,vUv.y),3.).rgb*(.55+.3*sin(3.1416*vUv.x));
      float y=abs(abs(vUv.y-.5)-.2)*misura.y; k=mix(k,vec3(.8),step(y,misura.y*.022)*step(abs(vUv.x-.5),.12)); esce=vec4(k,1.)*vela; return;
    }
    if(carta>.5){ // pagine interne: carta calda, vignette appena accennate
      vec3 k=vec3(.95,.925,.86);
      if(libro<1.5&&pagina>.5){ vec2 q=vec2(vUv.x*1.02-.01,vUv.y); if(mod(carta,2.)<.5) q.x=1.-q.x; k*=texture(colore,q).rgb*.92+.06; }
      k*=.88+.1*mod(carta,2.);
      k*=cordone(vUv.x); if(libro<1.5) k*=.72+.28*smoothstep(0.,.5,vUv.x+apre*.6);
      esce=vec4(k,1.)*vela; return;
    }
    vec2 u=(vUv-.5)*(1.-scorri.z)+.5-scorri.xy;
    vec4 c=texture(colore,u);
    if(c.a<.03) discard;
    vec2 xy=texture(rilievo,vUv).rg*2.-1.;
    vec3 n=vec3(xy,sqrt(max(0.,1.-dot(xy,xy)))), g=gira(n);
    vec3 L=normalize(vec3(-.45,.5,.75)), H=normalize(L+vec3(0,0,1));
    if(metallo>0.){
      // le linee e le piastre della foto diventano rilievo fine, così ogni bordo prende la luce
      // girata, il filo chiaro del ritaglio si allargherebbe: lungo il contorno il colore si prende da poco più dentro
      float girata=smoothstep(.04,.22,abs(rot.y)+abs(rot.x)*.6);
      vec2 tx=1./vec2(textureSize(colore,0));
      float a3=1.; vec2 gx=dFdx(u)/tx, gy=dFdy(u)/tx; float liv=max(0.,.5*log2(max(dot(gx,gx),dot(gy,gy))));
      if(textureLod(colore,u,2.).a<.998){ // quanto siamo vicini al contorno, e da che parte sta il dentro
        vec2 v=vec2(0.); a3=c.a;
        for(int i=0;i<12;i++){ float an=float(i)*.5236; vec2 d=vec2(cos(an),sin(an)), o=u+d*tx*(i%2==0?3.:1.5); float q=textureLod(colore,o,.5).a*step(0.,o.y); a3+=q; v+=d*q; }
        a3/=13.; float lv=length(v);
        if(girata>0.&&lv>.05){
          vec4 d=textureLod(colore,u+v/lv*tx*3.5*(1.-smoothstep(.55,.99,a3)),liv);
          float a=c.a*mix(1.,smoothstep(.2,.45,a3),girata);
          c=vec4(mix(c.rgb/max(c.a,.01),d.rgb/max(d.a,.01),girata*smoothstep(.4,.8,d.a))*a,a);
        }
      }
      { // i riflessi viola dello sfondo di partenza, vicino al contorno, tornano del colore del metallo
        float viola=pulisci*(1.-smoothstep(.9,1.,textureLod(colore,u,5.).a))*smoothstep(.38,.6,c.b/max(c.r,.02))*smoothstep(1.05,1.35,c.b/max(c.g,.02));
        c.rgb=mix(c.rgb,vec3(c.r*.9,c.g,max(c.g*1.02,min(c.b,c.r*.24))),viola*step(c.b,c.r*1.6));
      }
      // in cima la foto finisce di netto sul casco: una sfumatura di pochi punti la arrotonda
      c*=smoothstep(-.5,5.,u.y/tx.y);
      // le chiazze grandi bruciate dalla foto (solo Mark I) tornano acciaio; scintille e reattore restano
      float sbianca=0.;
      if(bianchi.z>0.){
        vec4 vasto=textureLod(colore,u,4.); float lontano=smoothstep(1.,1.35,length((u-bianchi.xy)*vec2(misura.x/misura.y,1.))/bianchi.z);
        sbianca=lontano*smoothstep(.6,.9,min(vasto.r,min(vasto.g,vasto.b))/max(vasto.a,.05))*smoothstep(.6,.95,min(c.r,min(c.g,c.b))/max(c.a,.01));
        c.rgb*=1.-.4*sbianca;
        // due ritagli dello sfondo bianco, dietro il fianco e dietro il ginocchio: tornano ombra
        vec2 r1=(u-ritagli[0].xy)/ritagli[0].zw, r2=(u-ritagli[1].xy)/ritagli[1].zw;
        c.rgb*=1.-.86*max(1.-smoothstep(.85,1.1,length(r1)),1.-smoothstep(.85,1.1,length(r2)))*smoothstep(.3,.62,min(c.r,min(c.g,c.b)));
      }
      const vec3 Y=vec3(.3,.59,.11); vec2 px=2./vec2(textureSize(colore,0)); float gl=max(liv,1.);
      float dx=dot(textureLod(colore,u+vec2(px.x,0.),gl).rgb-textureLod(colore,u-vec2(px.x,0.),gl).rgb,Y);
      float dy=dot(textureLod(colore,u-vec2(0.,px.y),gl).rgb-textureLod(colore,u+vec2(0.,px.y),gl).rgb,Y);
      vec4 morbido=textureLod(colore,u,2.5); morbido.rgb*=1.-.4*sbianca;
      // le piastre più grandi piegano i riflessi: la luce segue la fronte, gli zigomi, i pettorali invece di scendere dritta
      vec2 pl=7./vec2(textureSize(colore,0));
      vec2 largo=vec2(dot(textureLod(colore,u+vec2(pl.x,0.),3.).rgb-textureLod(colore,u-vec2(pl.x,0.),3.).rgb,Y),dot(textureLod(colore,u-vec2(0.,pl.y),3.).rgb-textureLod(colore,u+vec2(0.,pl.y),3.).rgb,Y));
      float dentro=smoothstep(.8,1.,morbido.a), pieno=smoothstep(.2,.7,n.z);
      vec3 nb=normalize(n+vec3(-dx,-dy,0.)*.22*dentro-vec3(clamp(largo,-.5,.5),0.)*.3*dentro), gb=gira(nb);
      vec3 L2=normalize(vec3(-.45,.5,.75)+vec3(lume*.8,0.));
      float k=1.+metallo*pieno*1.05*(dot(gb,L2)-dot(n,L));
      vec3 V=vec3(0.,0.,1.);
      float e0=studio(reflect(-V,n)), eg=studio(reflect(-V,gb)), e=eg-.55*e0; // la foto ha già i suoi riflessi: conta la differenza
      float chiaro=dot(c.rgb,Y);
      // ciò che fa luce da sé (reattore, occhi) non va mai in ombra
      float acceso=smoothstep(.62,.86,min(c.r,min(c.g,c.b)))*(1.-sbianca); k=mix(k,max(k,1.),acceso);
      // dove la foto è già chiara la luce aggiunge poco, se no l'acciaio si brucia
      float posto=1.-smoothstep(.3,.85,dot(morbido.rgb,Y));
      k=k>1.?1.+(k-1.)*mix(.25,1.,posto):k;
      vec3 rgb=c.rgb*mix(clamp(k,.7,1.35),1.,.15);
      // girando, i riflessi stampati nella foto si spengono dove la luce se n'è andata: il metallo non sembra più una stampa
      rgb*=1.-.34*metallo*pieno*(1.-acceso)*smoothstep(.02,.6,e0-eg)*smoothstep(.12,.6,chiaro);
      // una luce principale calda, alta e a sinistra: dà volume anche di fronte. Sul lato opposto un filo di luce fredda
      vec3 K0=normalize(vec3(-.5+lume.x*.4,.55+lume.y*.5,.68));
      vec3 tono=mix(vec3(.7,.69,.72),vec3(1.16,1.12,1.06),smoothstep(.1,1.,dot(gb,K0)));
      tono=mix(tono,min(tono,vec3(1.03)),1.-posto);
      rgb*=mix(vec3(1.),tono,metallo*(1.-cinema)*(1.-acceso));
      rgb+=c.rgb*metallo*(1.-cinema)*dentro*smoothstep(.5,.95,dot(gb.xy,vec2(.94,.16)))*vec3(.42,.52,.66);
      // i riflessi hanno il colore del metallo e il cuore quasi bianco; gomma e giunti scuri riflettono poco
      float er=max(e,0.); vec3 tinta=c.rgb/(max(c.r,max(c.g,c.b))+.06);
      rgb+=metallo*pieno*er*mix(.3,1.,posto)*smoothstep(.02,.22,chiaro)*(c.rgb*.62+tinta*c.a*(.13+.12*chiaro)+c.a*vec3(1.,.97,.93)*(.015+.035*chiaro+.05*er*er));
      float bordo=1.-clamp(g.z,0.,1.); rgb+=c.a*metallo*dentro*bordo*bordo*bordo*vec3(.16,.3,.36)*(1.-.8*girata);
      rgb*=mix(1.,.72+.28*smoothstep(.5,.97,a3),girata); // il contorno scivola in ombra, come su un volume vero
      rgb+=(c.rgb-morbido.rgb)*nitido*dentro;
      if(cinema>0.){
        // una sola luce calda, alta e di lato; il resto scende in ombra fredda, con un filo di luce sul bordo opposto
        vec3 K=normalize(vec3(-.5+lume.x*.4,.5+lume.y*.5,.72));
        float presa=smoothstep(.12,1.,dot(gb,K));
        vec3 film=rgb*mix(vec3(.7,.67,.65),vec3(1.12,1.09,1.03),presa);
        film+=c.rgb*dentro*smoothstep(.45,.95,dot(gb.xy,vec2(.94,.12)))*vec3(.3,.42,.55);
        float rr=misura.x/misura.y, z0=texture(rilievo,vUv).b;
        for(int i=0;i<5;i++){
          vec4 a=lampade[i]; if(a.z<=0.) continue;
          vec2 q=(u-a.xy)*vec2(rr,1.); float P=accese[i].x, ca=cos(accese[i].y), sa=sin(accese[i].y);
          // il vetro: spento è scuro, acceso torna quello della foto
          float vetro=smoothstep(.2,.42,max(c.g,c.b))*(1.-smoothstep(.0,.11,c.r-c.b))*(1.-smoothstep(.85,1.1,length(vec2(ca*q.x+sa*q.y,ca*q.y-sa*q.x)/a.zw)));
          float occhio=step(a.w,.01), k2=dot(q/a.zw,q/a.zw);
          // acceso ha un cuore bianco e verso il bordo diventa azzurro
          vec3 fuoco=mix(vec3(1.),vec3(.66,.95,1.),smoothstep(.25,1.1,k2)*(1.-.55*occhio))*c.a;
          film=mix(film,mix(c.rgb*vec3(.11,.14,.17),fuoco*max(.92,dot(c.rgb,Y)),min(P,1.)),vetro);
          // la luce che esce cade sulle piastre intorno, secondo come sono girate
          vec3 l=vec3(-q.x,q.y,(textureLod(rilievo,a.xy,0.).b-z0)*.42*rr+a.z*1.1);
          float d2=dot(l,l), R=a.z*a.z*12.;
          float cade=max(dot(nb,l)/sqrt(d2+1e-6),0.)/((1.+d2/R)*(1.+d2/R));
          film+=P*(1.-vetro)*cade*(c.rgb*.95+c.a*.07)*vec3(.72,.92,1.)*(1.-.75*occhio)*(c.a-min(film,vec3(c.a))*.8);
          // più lontano arriva piano: petto, spalle, sotto il mento
          float R2=a.z*a.z*70.; film+=P*(1.-vetro)*(1.-occhio)*max(dot(nb,l)/sqrt(d2+1e-6)*.9+.1,0.)/((1.+d2/R2)*(1.+d2/R2))*c.rgb*.2*vec3(.7,.92,1.);
          // l'alone dell'obiettivo: si somma senza bruciare i colori sotto
          float dl=length(q), al=P*(1.-vetro)*(.42*exp(-dl*dl/(a.z*a.z*1.15))+.05*exp(-dl/(a.z*1.6)))*step(.015,a.z+occhio)*(1.-.6*occhio);
          vec3 alone=al*vec3(.42,.86,1.); film+=alone*(c.a-min(film,vec3(c.a)));
        }
        rgb=mix(rgb,film,cinema);
      }
      esce=vec4(clamp(rgb,vec3(0.),vec3(c.a)),c.a)*vela; return;
    }
    // differenza rispetto alla posa frontale: da ferma l'immagine resta identica all'originale
    float piano=luce*smoothstep(.25,.75,n.z); // sui bordi ripidi niente riflessi
    float k=1.+piano*.75*(dot(g,L)-dot(n,L));
    float s=max(0.,pow(max(dot(g,H),0.),22.)-pow(max(dot(n,H),0.),22.));
    vec3 rgb=c.rgb*clamp(k,.35,1.5)+c.a*piano*s*.22*vec3(1.,.97,.9);
    esce=punti(vUv,vec4(min(rgb*cordone(vUv.x),vec3(c.a)),c.a))*vela;
  }`;

  const VE = `#version 300 es
  in vec2 uv; uniform vec2 schermo, misura; uniform vec3 pos; uniform vec2 rot; uniform float fuoco, alza; out vec2 u;
  // Forma di albo. libro 1: chiuso, cerniera a sinistra, la copertina si alza di "apre". libro 2: aperto, piega al centro.
  uniform float libro, apre; uniform vec3 foglio;
  vec3 piega(vec3 p, vec2 m){
    if(libro<.5) return p;
    if(libro<1.5){
      float s0=m.x*.045, s=p.x+m.x*.5-s0; if(s<=0.) return p+foglio;
      float a=apre*(.55+.45*clamp(s/m.x,0.,1.));
      return vec3(s*cos(a)-p.z*sin(a)+s0-m.x*.5, p.y, s*sin(a)+p.z*cos(a))+foglio;
    }
    float g=sign(p.x), s=abs(p.x), k=s/(m.x*.5), z=p.z+m.x*.03*sin(3.1416*pow(k,.6));
    return vec3(g*(s*cos(apre)-z*sin(apre)), p.y, s*sin(apre)+z*cos(apre))+foglio;
  }

  void main(){
    u=uv; float a=rot.x,b=rot.y; vec3 p=vec3((uv.x-.5)*misura.x,(.5-uv.y)*misura.y,alza); p=piega(p,misura);
    p=vec3(p.x,p.y*cos(a)-p.z*sin(a),p.y*sin(a)+p.z*cos(a)); p=vec3(p.x*cos(b)+p.z*sin(b),p.y,-p.x*sin(b)+p.z*cos(b))+pos;
    float w=1.-p.z/fuoco; gl_Position=vec4(2.*p.x/schermo.x,2.*p.y/schermo.y,-p.z/6000.*w,w);
  }`;
  // Effetti da fumetto, netti come inchiostro. Tutto dipende da t: fermo il dito, ferma la scena.
  const FE = `#version 300 es
  precision highp float;
  in vec2 u; out vec4 esce;
  uniform float t, r, vela, dietro; uniform vec4 fa[5]; uniform vec4 fb[5]; uniform vec3 fc[5];
  float h(float n){ return fract(sin(n*91.345)*47453.5453); }
  float onda(float x,float s){ float i=floor(x),f=fract(x); return mix(h(i+s),h(i+1.+s),f)*2.-1.; }
  void main(){
    float T=abs(t), e=smoothstep(.03,.3,T)*(1.-smoothstep(.8,1.15,T)), seme=floor(t*18.);
    vec2 p=vec2(u.x*r,u.y); vec3 add=vec3(0.); float nero=0.;
    for(int i=0;i<5;i++){
      float tipo=fa[i].x; if(tipo<.5||abs(fb[i].w-dietro)>.5) continue;
      vec2 c=vec2(fa[i].y*r,fa[i].z), q=p-c; float m=fa[i].w, d=length(q), a=d>0.?atan(q.y,q.x):0., v=0.;
      if(tipo<1.5){
        float n=13., k=(a/6.28318+.5)*n+c.x*7., id=floor(k), H=h(id+seme*7.), R=m*.62*(.3+.7*H*H)*(.5+.5*e);
        float punta=smoothstep(0.,.25,(1.-d/R)-abs(fract(k)-.5)*4.)*step(d,R);
        float puls=.8+.2*h(seme+c.y*9.);
        v=(exp(-d*d/(m*m)*26.)*.85+exp(-d*d/(m*m)*6.)*.28)*puls+punta*.4;
      } else if(tipo<2.5){
        vec2 g=vec2(cos(fb[i].x),sin(fb[i].x)); float l=dot(q,g), s=abs(q.x*g.y-q.y*g.x), L=fb[i].y*smoothstep(0.,.45,T);
        float w=m*(.75+.35*onda(l*22.-t*30.,seme))*smoothstep(-.01,.03,l)*(1.-smoothstep(L*.8,L,l)), W=max(w,.0005);
        v=(1.-smoothstep(W*.35,W*.5,s))*step(.0005,w)+.55*exp(-s*s/(m*m)*2.)*smoothstep(-.03,.03,l)*(1.-smoothstep(L*.7,L*1.1,l));
      } else if(tipo<3.5){
        float n=110., k=(a/6.28318+.5)*n, id=floor(k), H=h(id*1.7), R=m*(1.+.7*h(id+3.)-.35*e);
        v=step(.42,H)*smoothstep(R,R+.35,d)*step(abs(fract(k)-.5), .19*min(1.,(d-R)*3.))*(1.-smoothstep(.55,.95,d))*.85;
      } else if(tipo<4.5){
        vec2 z=vec2(fb[i].x*r,fb[i].y)-c; float L=length(z); vec2 g=z/L; float l=dot(q,g), s=q.x*g.y-q.y*g.x, x=l/L;
        float amp=.055*sin(3.1416*clamp(x,0.,1.)), dv=onda(l*26.,seme*13.)*amp+onda(l*70.,seme*5.)*amp*.4;
        float dentro=step(0.,x)*step(x,smoothstep(0.,.4,T)), f=abs(s-dv);
        v=((1.-smoothstep(m*.35,m*.6,f))+.6*exp(-f*f/(m*m)*.35))*dentro;
      } else if(tipo<5.5){
        float n=34., k=(a/6.28318+.5)*n, id=floor(k), H=h(id*3.1), giro=fract(H*5.+t*(.8+H)), R=m*giro;
        vec2 w=vec2((d-R), (fract(k)-.5)*6.28318*d/n); float ang=t*9.*H+H*6.; w=vec2(w.x*cos(ang)-w.y*sin(ang), w.x*sin(ang)+w.y*cos(ang));
        float g=.006+.014*h(id+9.); v=step(.3,H)*step(abs(w.x)+abs(w.y)*1.7,g)*(1.-giro*giro)*1.2;
      } else {
        vec2 g=vec2(cos(fb[i].x),sin(fb[i].x)); float l=dot(p,g), s=dot(p,vec2(-g.y,g.x)), n=46., k=s*n, id=floor(k), H=h(id+2.);
        float x=fract(l*.9+H*7.-t*(1.2+H));
        v=step(.7,H)*step(abs(fract(k)-.5),.32*sin(3.1416*x)*step(x,.4+.35*H))*.36;
      }
      v*=e; if(fc[i].x<0.) nero=max(nero,min(v,1.)); else add+=min(v,1.4)*fc[i]+max(v-.8,0.)*vec3(.9);
    }
    vec2 bordo=smoothstep(vec2(0.),vec2(.035),u)*smoothstep(vec2(0.),vec2(.035),1.-u); float B=bordo.x*bordo.y; // niente bagliori mozzati
    add=min(add,vec3(1.))*B; nero*=B; float a=max(nero,max(add.r,max(add.g,add.b))*.55);
    esce=vec4(add,a)*vela;
  }`;

  function sh(t, s) {
    const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
    return o;
  }
  const NX = 110, NY = 160;
  let U, V, P, Q, fine, lieve, aniso, vuota;

  function prepara() {
    const fai = (vs, fs) => {
      const p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
      gl.bindAttribLocation(p, 0, 'uv'); gl.linkProgram(p); return p;
    };
    Q = fai(VE, FE); V = {};
    ['schermo', 'misura', 'pos', 'rot', 'fuoco', 'alza', 't', 'r', 'vela', 'dietro', 'fa', 'fb', 'fc', 'libro', 'apre', 'foglio'].forEach(n => { V[n] = gl.getUniformLocation(Q, n); });
    P = fai(VS, FS); gl.useProgram(P);
    U = {};
    ['schermo', 'misura', 'pos', 'rot', 'fuoco', 'spinta', 'sagoma', 'ombra', 'vela', 'luce', 'colore', 'rilievo', 't', 'libera', 'muovi', 'snodoA', 'snodoB', 'scorri', 'libro', 'apre', 'foglio', 'carta', 'dorso', 'pagina', 'orlo', 'metallo', 'nitido', 'lume', 'cinema', 'pulisci', 'bianchi', 'ritagli', 'lampade', 'accese']
      .forEach(n => { U[n] = gl.getUniformLocation(P, n); });
    const griglia = (nx, ny) => {
      const v = [], ix = [], vao = gl.createVertexArray();
      for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) v.push(x / nx, y / ny);
      for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
        const a = y * (nx + 1) + x, b = a + nx + 1; ix.push(a, b, a + 1, a + 1, b, b + 1);
      }
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      return { vao, n: ix.length };
    };
    fine = griglia(NX, NY); lieve = griglia(40, 2);
    gl.uniform1i(U.colore, 0); gl.uniform1i(U.rilievo, 1);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    vuota = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, vuota);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 0, 255]));
  }
  prepara();

  const traccia = g => { gl.bindVertexArray(g.vao); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0); };
  let W = 1, H = 1, fuoco = 1, fogli = false;
  const ZERO4 = new Float32Array(20), ZERO2 = new Float32Array(10);
  // Da scene.js ai numeri per la scheda grafica, una volta sola per tavola.
  function compila(s) {
    if (s.gpu) return s.gpu;
    const g = s.gpu = { A: new Float32Array(20), B: new Float32Array(10), fa: new Float32Array(20), fb: new Float32Array(20), fc: new Float32Array(15), strati: [0, 0] };
    (s.snodi || []).forEach((n, i) => { g.A.set([n[0], n[1], n[2], n[3]], i * 4); g.B.set([n[4], n[5] * Math.PI / 180], i * 2); });
    (s.effetti || []).forEach((e, i) => { g.fa.set([e.tipo, e.x, e.y, e.m], i * 4); g.fb.set([e.a, e.b, e.c, e.dietro], i * 4); g.fc.set(e.colore, i * 3); g.strati[e.dietro]++; });
    return g;
  }
  return {
    prepara,
    misura(w, h, dpr) {
      W = w; H = h; fuoco = Math.max(h, w) * 1.7;
      tela.width = Math.round(w * dpr); tela.height = Math.round(h * dpr);
      gl.viewport(0, 0, tela.width, tela.height);
    },
    trama(img, mappa) {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !mappa);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, mappa ? gl.NONE : gl.BROWSER_DEFAULT_WEBGL);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (mappa) gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      else {
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      }
      return t;
    },
    // profondità già ripulita, con la virgola: niente gradini
    tramaDati(F, w, h) {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.FLOAT, F);
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
      [gl.TEXTURE_MAG_FILTER, gl.TEXTURE_MIN_FILTER].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
      return t;
    },
    libera(t) { gl.deleteTexture(t); },
    pulisci() {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(U.schermo, W, H); gl.uniform1f(U.fuoco, fuoco);
    },
    // c: {x,y,z,rx,ry,w,h,spinta,sagoma,vela,luce,colore,rilievo}
    ombra(c, suolo) {
      gl.disable(gl.DEPTH_TEST);
      gl.uniform1f(U.ombra, 1); gl.uniform1f(U.vela, c.vela);
      gl.uniform2f(U.misura, c.w * 1.15 * (.45 + .55 * Math.cos(c.ry)), c.w * .5); gl.uniform3f(U.pos, c.x, suolo, c.z);
      traccia(lieve);
      gl.enable(gl.DEPTH_TEST);
    },
    carta(c) {
      const s = c.scena, g = s && compila(s), t = c.t;
      if (c.libro) this.albo(c);
      gl.uniform1f(U.libro, c.libro); gl.uniform1f(U.apre, c.apre); gl.uniform3f(U.foglio, 0, 0, 0);
      if (c.sfondo) {
        const f = s.sfondo || [0, 0, 0];
        this.strato(c, c.sfondo, null, null, 0, [f[0] * t, f[1] * t, Math.abs(f[2]) * Math.abs(t) + Math.max(Math.abs(f[0]), Math.abs(f[1])) * 2 * Math.abs(t)]);
        if (g.strati[1]) this.effetti(c, g, 1, c.spinta * .1);
        this.strato(c, c.colore, s, g, c.spinta, [0, 0, 0]);
      } else {
        this.strato(c, c.colore, null, null, c.spinta, [0, 0, 0]);
        if (g && g.strati[1]) this.effetti(c, g, 1, c.spinta * .5);
      }
      if (g && g.strati[0]) this.effetti(c, g, 0, c.spinta * .9);
    },
    // Quarta di copertina, fogli sfalsati e costa, dal fondo verso l'alto.
    albo(c) {
      const chiuso = c.libro === 1, n = chiuso ? 9 : 5, passo = c.w * (chiuso ? .0052 : .004);
      gl.uniform1f(U.libro, c.libro); gl.uniform1f(U.pagina, c.pagina ? 1 : 0); gl.disable(gl.DEPTH_TEST); fogli = true;
      for (let i = n; i >= 1; i--) {
        const k = 1 - i / (n + 1);
        gl.uniform1f(U.apre, chiuso ? c.apre * k * k * .8 : c.apre * (1 - .05 * i));
        gl.uniform3f(U.foglio, chiuso ? (i % 2) * .8 : 0, chiuso ? -(i % 3) * .5 : -i * .7, -i * passo);
        gl.uniform1f(U.carta, i);
        const cc = chiuso ? c : Object.assign({}, c, { w: c.w * (1 + i * .004) });
        this.strato(cc, chiuso && c.pagina || vuota, null, null, 0, [0, 0, 0]);
      }
      gl.uniform1f(U.carta, 0);
      if (chiuso) { gl.uniform1f(U.dorso, n * passo); this.strato(c, c.sfondo || c.colore, null, null, 0, [0, 0, 0]); gl.uniform1f(U.dorso, 0); }
      gl.enable(gl.DEPTH_TEST); fogli = false;
    },
    strato(c, colore, s, g, spinta, scorri) {
      if (!fogli) gl.clear(gl.DEPTH_BUFFER_BIT); // ogni strato copre ciò che sta sotto
      gl.uniform1f(U.ombra, 0); gl.uniform1f(U.vela, c.vela); gl.uniform1f(U.luce, c.luce);
      gl.uniform1f(U.metallo, c.metallo || 0); gl.uniform1f(U.nitido, c.nitido || 0); gl.uniform2f(U.lume, c.lx || 0, c.ly || 0);
      gl.uniform1f(U.cinema, c.cinema || 0); gl.uniform1f(U.pulisci, c.pulisci || 0); gl.uniform3fv(U.bianchi, c.bianchi || [0, 0, 0]); if (c.bianchi) gl.uniform4fv(U.ritagli, c.ritagli); if (c.cinema) { gl.uniform4fv(U.lampade, c.lampade); gl.uniform2fv(U.accese, c.accese); }
      gl.uniform2f(U.misura, c.w, c.h); gl.uniform3f(U.pos, c.x, c.y, c.z); gl.uniform2f(U.rot, c.rx, c.ry);
      const conRilievo = c.rilievo && spinta;
      gl.uniform1f(U.spinta, conRilievo ? spinta : 0); gl.uniform1f(U.sagoma, c.sagoma);
      const m = s && s.muovi || [0, 0, 0, 0];
      gl.uniform1f(U.t, s ? c.t : 0); gl.uniform1f(U.libera, s && s.libera ? 1 : 0); gl.uniform1f(U.orlo, s ? .015 : .09);
      gl.uniform4f(U.muovi, m[0], m[1], m[2], m[3] * Math.PI / 180);
      gl.uniform4fv(U.snodoA, g ? g.A : ZERO4); gl.uniform2fv(U.snodoB, g ? g.B : ZERO2);
      gl.uniform3f(U.scorri, scorri[0], scorri[1], scorri[2]);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, conRilievo ? c.rilievo : vuota);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, colore);
      traccia(s || conRilievo ? fine : lieve);
    },
    effetti(c, g, dietro, alza) {
      const T = Math.abs(c.t); if (T < .03 || T > 1.15) return;
      gl.useProgram(Q); gl.disable(gl.DEPTH_TEST);
      gl.uniform2f(V.schermo, W, H); gl.uniform1f(V.fuoco, fuoco); gl.uniform2f(V.misura, c.w, c.h);
      gl.uniform3f(V.pos, c.x, c.y, c.z); gl.uniform2f(V.rot, c.rx, c.ry); gl.uniform1f(V.alza, alza);
      gl.uniform1f(V.t, c.t); gl.uniform1f(V.r, c.w / c.h); gl.uniform1f(V.vela, c.vela); gl.uniform1f(V.dietro, dietro);
      gl.uniform1f(V.libro, c.libro); gl.uniform1f(V.apre, c.apre); gl.uniform3f(V.foglio, 0, 0, 0);
      gl.uniform4fv(V.fa, g.fa); gl.uniform4fv(V.fb, g.fb); gl.uniform3fv(V.fc, g.fc);
      traccia(lieve);
      gl.enable(gl.DEPTH_TEST); gl.useProgram(P);
    }
  };
};
