(() => {
  'use strict';
  // Original, buildless SVG simulations. These visuals model mathematical relations,
  // rather than decorate lessons. All inputs are bounded sliders with explicit units.
  const NS='http://www.w3.org/2000/svg';
  const C={bg:'#f5f9fb',ink:'#18384d',muted:'#526b7a',grid:'#d6e5eb',blue:'#166e93',teal:'#168467',orange:'#b84f12',purple:'#7857a0',red:'#a73535',pale:'#d7edf5'};
  const fmt=(n,p=3)=>Math.abs(n)<1e-10?'0':new Intl.NumberFormat('ro-MD',{maximumFractionDigits:p,useGrouping:false}).format(n);
  const H=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
  const S=(tag,attrs={},txt)=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(txt!==undefined)e.textContent=txt;return e};
  const text=(x,y,str,opt={})=>S('text',{x,y,fill:C.ink,'font-size':14,'text-anchor':'middle',...opt},str);
  const line=(x1,y1,x2,y2,color=C.ink,w=2,extra={})=>S('line',{x1,y1,x2,y2,stroke:color,'stroke-width':w,'stroke-linecap':'round',...extra});
  const rect=(x,y,width,height,fill=C.pale,stroke=C.blue,extra={})=>S('rect',{x,y,width,height,fill,stroke,'stroke-width':1,...extra});
  const circle=(cx,cy,r,fill=C.orange,extra={})=>S('circle',{cx,cy,r,fill,...extra});
  const poly=(pts,fill,stroke=C.ink,extra={})=>S('polygon',{points:pts.map(p=>p.join(',')).join(' '),fill,stroke,'stroke-width':2,...extra});
  function path(svg,pts,color=C.blue,w=2.5){svg.append(S('path',{d:pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' '),fill:'none',stroke:color,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'}));}
  function arrow(svg,x1,y1,x2,y2,co=C.orange,w=3){svg.append(line(x1,y1,x2,y2,co,w));const len=Math.hypot(x2-x1,y2-y1);if(len<1e-6){svg.append(circle(x1,y1,4,co));return}const ax=(x2-x1)/len,ay=(y2-y1)/len,k=Math.min(10,len/2),hx=x2-k*ax,hy=y2-k*ay;svg.append(poly([[x2,y2],[hx+5*ay,hy-5*ax],[hx-5*ay,hy+5*ax]],co,co,{'stroke-width':1}));}
  function reset(svg,label,W=560,Hh=290){svg.setAttribute('viewBox',`0 0 ${W} ${Hh}`);svg.setAttribute('aria-label',label);svg.replaceChildren(rect(0,0,W,Hh,C.bg,'none',{rx:12}));}
  function chart(svg,label,xmin,xmax,ymin,ymax,xtick=1,ytick=1,opt={}){
    const W=560,Hh=opt.square?560:300,p=44;reset(svg,label,W,Hh);
    const X=x=>p+(x-xmin)*(W-2*p)/(xmax-xmin),Y=y=>Hh-p-(y-ymin)*(Hh-2*p)/(ymax-ymin);
    for(let x=Math.ceil(xmin/xtick)*xtick;x<=xmax+1e-8;x+=xtick){svg.append(line(X(x),p,X(x),Hh-p,C.grid,1),text(X(x),Hh-p+19,fmt(x),{'font-size':11,fill:C.muted}));}
    for(let y=Math.ceil(ymin/ytick)*ytick;y<=ymax+1e-8;y+=ytick){svg.append(line(p,Y(y),W-p,Y(y),C.grid,1),text(p-8,Y(y)+4,fmt(y),{'text-anchor':'end','font-size':11,fill:C.muted}));}
    if(xmin<=0&&xmax>=0)svg.append(line(X(0),p,X(0),Hh-p,C.muted,1.7));
    if(ymin<=0&&ymax>=0)svg.append(line(p,Y(0),W-p,Y(0),C.muted,1.7));
    svg.append(text(W-p,Hh-7,opt.xlabel||'x',{'text-anchor':'end',fill:C.muted,'font-size':12}),text(p,22,opt.ylabel||'y',{'text-anchor':'start',fill:C.muted,'font-size':12}));
    return {X,Y};
  }
  function slider(host,label,min,max,step,value,onChange){
    const wrap=H('div'),lab=H('label'),caption=H('span','',label+' '),val=H('output','',fmt(value)),input=H('input');
    input.type='range';input.min=String(min);input.max=String(max);input.step=String(step);input.value=String(value);
    // Nesting makes the accessible label native; output is visual only; aria label remains stable.
    val.setAttribute('aria-hidden','true');input.setAttribute('aria-label',label);
    lab.append(caption,val,input);wrap.append(lab);host.append(wrap);
    input.addEventListener('input',()=>{val.textContent=fmt(Number(input.value));onChange()});
    return ()=>{const n=Number(input.value);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):value};
  }
  function setup(container,title,description,prompt,make){
    const root=H('div','lab'),intro=H('p','muted',description),svg=S('svg',{role:'img','aria-label':title}),controls=H('div'),result=H('div','result');
    root.append(H('h3','',title),intro,svg,controls,result,H('p','muted',prompt));container.append(root);
    result.setAttribute('aria-live','polite');result.setAttribute('aria-atomic','true');
    make(svg,controls,result);
  }

  const models={
    'M06.02':{
      caption:'Temperatura pe axă: deplasările spre dreapta sunt creșteri, spre stânga scăderi.',
      run(root){setup(root,'Termometrul și numerele cu semn','Alege temperatura de dimineață și variația de peste zi.','Predicție: dacă pornești de la −4 °C și temperatura scade cu încă 5 °C, unde ajungi?',
        (svg,controls,out)=>{const a=slider(controls,'Temperatură inițială (°C):',-10,10,1,-4,draw),d=slider(controls,'Variație (°C):',-10,10,1,7,draw);
          function draw(){const A=a(),D=d(),B=A+D,X=x=>35+(x+20)*490/40;reset(svg,`Temperatura merge de la ${fmt(A)} la ${fmt(B)} grade Celsius`,560,190);
            svg.append(line(X(-20),100,X(20),100,C.muted,2));for(let x=-20;x<=20;x++){svg.append(line(X(x),x%5===0?91:96,X(x),x%5===0?109:104,C.muted,1));if(x%5===0)svg.append(text(X(x),128,x));}
            svg.append(circle(X(A),100,6,C.blue),circle(X(B),100,6,C.orange),line(X(A),100,X(A),65,C.blue,1,{'stroke-dasharray':'3 3'}),line(X(B),100,X(B),65,C.orange,1,{'stroke-dasharray':'3 3'}));
            arrow(svg,X(A),65,X(B),65,C.orange,3);svg.append(text(X(A),45,`Start ${fmt(A)}°`,{'font-weight':700,fill:C.blue}),text(X(B),151,`Final ${fmt(B)}°`,{'font-weight':700,fill:C.orange}));
            out.textContent=`${fmt(A)} + (${fmt(D)}) = ${fmt(B)} °C. ${D>0?'Mergi spre dreapta.':D<0?'Mergi spre stânga.':'Rămâi în același punct.'}`;
          }draw();
        });}
    },
    'M06.04':{
      caption:'Reducerea procentuală pe tabla de 100 de pătrate: o pătrățică = 1%.',
      run(root){setup(root,'Reducerea de preț, pe 100 de părți','Prețurile sunt exemple fictive. Colorează procentul redus și vezi câte părți rămân.','Predicție: pentru o reducere de 0%, prețul final se schimbă?',
        (svg,controls,out)=>{const price=slider(controls,'Preț inițial (lei):',50,500,10,200,draw),pc=slider(controls,'Reducere (%):',0,100,1,25,draw);
          function draw(){const P=price(),r=pc(),diff=P*r/100,final=P-diff;reset(svg,`Din 100 de părți, ${r} sunt reduse și ${100-r} rămân`,560,280);
            for(let i=0;i<100;i++){const x=32+(i%10)*22,y=26+Math.floor(i/10)*22;svg.append(rect(x,y,19,19,i<r?'#e6aa80':'#90c9d9',i<r?C.orange:C.blue,{rx:2}));}
            svg.append(rect(282,45,20,20,'#e6aa80',C.orange),text(314,60,`${r}% reducere`,{'text-anchor':'start'}),rect(282,85,20,20,'#90c9d9',C.blue),text(314,100,`${100-r}% rămâne`,{'text-anchor':'start'}),text(395,158,`Preț final: ${fmt(final,2)} lei`,{'font-weight':700,'font-size':18,fill:C.blue}),text(395,188,`Economie: ${fmt(diff,2)} lei`,{fill:C.orange}));
            out.textContent=`${r}/100 × ${P} = ${fmt(diff,2)} lei reducere. ${P} − ${fmt(diff,2)} = ${fmt(final,2)} lei. Dacă reducerea este 100%, prețul final este 0.`;
          }draw();
        });}
    },
    'M06.05':{
      caption:'Suprafața unui dreptunghi ca număr de pătrate unitare; conturul este perimetrul.',
      run(root){setup(root,'Pavaj dreptunghiular','Un pătrat desenat reprezintă o placă de 1 m × 1 m, fără rosturi.','Ce se schimbă dacă dublezi doar lățimea: aria, perimetrul sau ambele?',
        (svg,controls,out)=>{const a=slider(controls,'Lungime (m):',1,12,1,6,draw),b=slider(controls,'Lățime (m):',1,8,1,4,draw);
          function draw(){const A=a(),B=b(),k=Math.min(430/A,205/B),w=A*k,h=B*k,x=280-w/2,y=130-h/2;reset(svg,`Dreptunghi cu ${A} coloane și ${B} rânduri`,560,290);
            for(let i=0;i<A;i++)for(let j=0;j<B;j++)svg.append(rect(x+i*k,y+j*k,k,k,(i+j)%2?'#d6edf3':'#b7dfe9','#739fae'));
            svg.append(rect(x,y,w,h,'none',C.orange,{'stroke-width':3}),text(x+w/2,y+h+25,`${A} m`),text(x-12,y+h/2+5,`${B} m`,{'text-anchor':'end'}));
            out.textContent=`Aria: ${A} × ${B} = ${A*B} m² (${A*B} plăci). Perimetrul: 2 × (${A} + ${B}) = ${2*(A+B)} m.`;
          }draw();
        });}
    },
    'M07.02':{
      caption:'Descompune un dreptunghi în două părți pentru a vedea distributivitatea.',
      run(root){setup(root,'De ce funcționează a(b+c)=ab+ac?','Imaginează-ți un covor împărțit în două porțiuni alăturate. Lungimile a, b și c sunt în aceeași unitate.','Predicție: dacă mărești b cu 1, cu cât crește aria totală?',
        (svg,controls,out)=>{const a=slider(controls,'Înălțime a:',1,7,1,3,draw),b=slider(controls,'Lățime b:',1,8,1,4,draw),c=slider(controls,'Lățime c:',1,8,1,2,draw);
          function draw(){const A=a(),B=b(),D=c(),k=Math.min(470/(B+D),185/A),w=(B+D)*k,h=A*k,x=280-w/2,y=55;reset(svg,`Aria totală ${A*(B+D)}, două arii ${A*B} și ${A*D}`,560,290);svg.append(rect(x,y,B*k,h,'#c4e5ed',C.blue),rect(x+B*k,y,D*k,h,'#f0ceb6',C.orange),text(x+B*k/2,y+h/2+5,`${A*B}`,{'font-weight':700,'font-size':18}),text(x+B*k+D*k/2,y+h/2+5,`${A*D}`,{'font-weight':700,'font-size':18}),text(x+B*k/2,y-12,`b=${B}`),text(x+B*k+D*k/2,y-12,`c=${D}`),text(x-8,y+h/2,`a=${A}`,{'text-anchor':'end'}),text(280,y+h+24,`b+c=${B+D}`));
            out.textContent=`${A} × (${B} + ${D}) = ${A*(B+D)}. Separat: ${A} × ${B} + ${A} × ${D} = ${A*B} + ${A*D} = ${A*(B+D)}. Generalizarea este a(b+c)=ab+ac.`;
          }draw();
        });}
    },
    'M07.04':{
      caption:'Echilibrul ecuației: scade aceeași cantitate din ambele părți și apoi împarte.',
      run(root){setup(root,'Ecuația ca balanță','În acest model, x este o masă necunoscută, iar numărul de pachete și masele cunoscute sunt pozitive. Ambele tăvi au masă totală egală.','Încearcă 3x+2=14. Scade 2 de pe ambele tăvi, apoi împarte la 3.',
        (svg,controls,out)=>{const a=slider(controls,'Pachete identice a:',1,5,1,3,draw),b=slider(controls,'Masă suplimentară b (kg):',0,10,1,2,draw),c=slider(controls,'Masa totală c (kg):',12,30,1,14,draw),s=slider(controls,'Etapă (0 inițial, 1 scădere, 2 împărțire):',0,2,1,0,draw);
          function draw(){const A=a(),B=b(),T=c(),step=s(),x=(T-B)/A;reset(svg,step===2?`Balanță la etapa ${step}, soluția ${fmt(x)} kg`:`Balanță la etapa ${step}, două tăvi echilibrate`,560,275);const n=step===2?1:A;
            svg.append(line(86,202,474,202,C.ink,4),poly([[280,202],[252,246],[308,246]],'#bfd6de',C.muted),line(86,202,86,166,C.muted),line(234,202,234,166,C.muted),line(326,202,326,166,C.muted),line(474,202,474,166,C.muted),rect(86,163,148,8,'#bad4de',C.blue),rect(326,163,148,8,'#bad4de',C.blue));
            const k=Math.min(34,110/n),leftX=160-n*k/2;for(let i=0;i<n;i++)svg.append(rect(leftX+i*k,110,k-3,48,'#c6e4ee',C.blue,{rx:3}),text(leftX+i*k+(k-3)/2,139,'x',{'font-weight':700}));if(step===0&&B>0)svg.append(rect(119,74,82,28,'#f1cfb9',C.orange,{rx:3}),text(160,93,`+${B} kg`,{'font-weight':700}));const mass=step===0?T:step===1?T-B:x;
            svg.append(rect(353,104,94,54,'#d4e9d9',C.teal,{rx:4}),text(400,135,`${fmt(mass)} kg`,{'font-weight':700}),text(160,48,step===0?`${A}x + ${B}`:step===1?`${A}x`:'x',{'font-weight':700,'font-size':19}),text(400,48,step===0?`${T}`:step===1?`${T-B}`:`${fmt(x)}`,{'font-weight':700,'font-size':19}),text(280,48,'=',{'font-weight':700,'font-size':22}));
            out.textContent=step===0?`${A}x+${B}=${T}. Înainte de a schimba modelul, decide ce operație elimină termenul +${B}.`:step===1?`${A}x=${T}−${B}=${T-B}. Acum împarte ambii membri cu ${A}.`:`x=(${T}−${B})/${A}=${fmt(x)} kg${Number.isInteger(x)?'':' (aproximare; fracția afișată este exactă)'}. Verificare: ${A} × ((${T}−${B})/${A}) + ${B} = ${T}.`;
          }draw();
        });}
    },
    'M08.07':{
      caption:'Triunghiuri asemenea: unghiurile rămân, laturile se multiplică cu același factor.',
      run(root){setup(root,'Mărește sau micșorează un desen','Compară triunghiul 3–4–5 cu aceeași formă multiplicată cu factorul k. Toate dimensiunile sunt în centimetri.','Dacă k=2, ce se întâmplă cu aria? Nu confunda raportul laturilor cu raportul ariilor.',
        (svg,controls,out)=>{const k=slider(controls,'Factor de scară k:',.5,3,.25,1.5,draw);
          function draw(){const K=k(),w=4*38,h=3*38,w2=4*K*38,h2=3*K*38,scale=Math.min(1,Math.min(290/w2,205/h2));const a=38*scale,b=38*scale*K;reset(svg,`Laturi originale 3, 4, 5 cm; laturi noi ${fmt(3*K)}, ${fmt(4*K)}, ${fmt(5*K)} cm`,560,290);
            const tri=(x,y,u,co,name,vals)=>{svg.append(poly([[x,y],[x+4*u,y],[x,y-3*u]],co+'22',co),text(x+2*u,y+21,fmt(vals[1])+' cm'),text(x-8,y-1.5*u,fmt(vals[0])+' cm',{'text-anchor':'end'}),text(x+2*u+10,y-1.5*u-9,fmt(vals[2])+' cm'),rect(x,y-11,11,11,'none',C.ink),text(x+2*u,y-3*u-12,name,{'font-size':12,fill:C.muted}));};tri(52,235,a,C.blue,'Original',[3,4,5]);tri(230,235,b,C.orange,'Mărit / micșorat',[3*K,4*K,5*K]);
            out.textContent=`Toate rapoartele laturilor corespondente sunt k=${fmt(K)}. Aria inițială 3×4/2=6 cm²; aria nouă 6k²=${fmt(6*K*K)} cm²; raportul ariilor k²=${fmt(K*K)}.`;
          }draw();
        });}
    },
    'M08.08':{
      caption:'Pitagora ca relație între ariile a trei pătrate construite pe laturi.',
      run(root){setup(root,'Pitagora: pătratele pe laturi','Modifică lungimile catetelor. Fiecare pătrat are exact latura segmentului pe care este construit.','Predicție: pentru catetele de 6 cm și 8 cm, ce lungime trebuie să aibă ipotenuza?',
        (svg,controls,out)=>{const a=slider(controls,'Cateta a (cm):',2,10,1,3,draw),b=slider(controls,'Cateta b (cm):',2,10,1,4,draw);
          function draw(){const A=a(),B=b(),I=Math.hypot(A,B),o=[0,0],p=[A,0],q=[0,B],pa=[o,p,[A,-A],[0,-A]],pb=[o,q,[-B,B],[-B,0]],pc=[p,q,[B,B+A],[A+B,A]],pts=[...pa,...pb,...pc];const mnX=Math.min(...pts.map(t=>t[0])),mxX=Math.max(...pts.map(t=>t[0])),mnY=Math.min(...pts.map(t=>t[1])),mxY=Math.max(...pts.map(t=>t[1])),sc=Math.min(490/(mxX-mnX),240/(mxY-mnY)),X=x=>280+(x-(mnX+mxX)/2)*sc,Y=y=>147-(y-(mnY+mxY)/2)*sc,P=t=>[X(t[0]),Y(t[1])];
            reset(svg,`Triunghi dreptunghic cu catete ${A} cm și ${B} cm. Arii pătrate: ${A*A}, ${B*B}, ${A*A+B*B} centimetri pătrați.`,560,300);
            const drawSq=(arr,co,label)=>{svg.append(poly(arr.map(P),co+'2b',co),text(X(arr.reduce((s,v)=>s+v[0],0)/4),Y(arr.reduce((s,v)=>s+v[1],0)/4)+4,label,{'font-size':Math.min(13,Math.max(9,Math.hypot(arr[1][0]-arr[0][0],arr[1][1]-arr[0][1])*sc/(label.length*.62))),'font-weight':700,fill:co}));};
            drawSq(pa,C.blue,`a²=${A*A}`);drawSq(pb,C.teal,`b²=${B*B}`);drawSq(pc,C.orange,`c²=${A*A+B*B}`);svg.append(poly([o,p,q].map(P),'white',C.ink),rect(X(0),Y(.45),.45*sc,.45*sc,'none',C.ink));
            out.textContent=`a²+b²=${A*A}+${B*B}=${A*A+B*B}=c². Ipotenuza c=√${A*A+B*B}${Number.isInteger(I)?' = ':' ≈ '}${fmt(I)} cm. Relația privește ariile pătratelor (cm²), nu lungimile.`;
          }draw();
        });}
    },
    'M08.10':{
      caption:'Pe o hartă, deplasările se adună pe componente; rezultanta pleacă din origine.',
      run(root){setup(root,'Deplasări pe o hartă','O unitate de pe hartă înseamnă 1 km spre est (x) sau nord (y). Combină două deplasări u și v.','Predicție: când u și v sunt vectori opuși, unde ajunge călătorul?',
        (svg,controls,out)=>{const ux=slider(controls,'u: componenta est (km):',-4,4,1,3,draw),uy=slider(controls,'u: componenta nord (km):',-4,4,1,1,draw),vx=slider(controls,'v: componenta est (km):',-4,4,1,-1,draw),vy=slider(controls,'v: componenta nord (km):',-4,4,1,3,draw);
          function draw(){const a=ux(),b=uy(),c=vx(),d=vy(),x=a+c,y=b+d,g=chart(svg,`Deplasare rezultantă ${x} km est, ${y} km nord`,-8,8,-8,8,2,2,{xlabel:'est (km)',ylabel:'nord (km)',square:true});
            arrow(svg,g.X(0),g.Y(0),g.X(a),g.Y(b),C.blue);arrow(svg,g.X(a),g.Y(b),g.X(x),g.Y(y),C.orange);arrow(svg,g.X(0),g.Y(0),g.X(x),g.Y(y),C.teal,3);svg.append(text((g.X(0)+g.X(a))/2,(g.Y(0)+g.Y(b))/2-10,'u',{fill:C.blue,'font-weight':700}),text((g.X(a)+g.X(x))/2,(g.Y(b)+g.Y(y))/2-10,'v',{fill:C.orange,'font-weight':700}),text(g.X(x),g.Y(y)-10,'u+v',{fill:C.teal,'font-weight':700}));
            out.textContent=`u=(${a}; ${b}), v=(${c}; ${d}). u+v=(${a}+${c}; ${b}+${d})=(${x}; ${y}) km. Distanța în linie dreaptă față de origine: √(${x}²+${y}²) ≈ ${fmt(Math.hypot(x,y))} km.`;
          }draw();
        });}
    },
    'M09.05':{
      caption:'Probabilitatea ca pondere din toate rezultatele echiprobabile.',
      run(root){setup(root,'Extrage o bilă','Un săculeț conține bile identice ca formă și masă, roșii sau albastre. Alegem o bilă uniform la întâmplare.','Ce probabilitate are evenimentul „bilă roșie” dacă nu există bile roșii?',
        (svg,controls,out)=>{const r=slider(controls,'Bile roșii:',0,16,1,5,draw),b=slider(controls,'Bile albastre:',0,16,1,7,draw);
          function draw(){const R=r(),B=b(),N=R+B;reset(svg,`${R} bile roșii și ${B} albastre, total ${N}`,560,260);svg.append(rect(47,24,466,170,'#e9f2f5','#9eb7c3',{rx:18}));
            for(let i=0;i<N;i++)svg.append(circle(78+(i%8)*57,51+Math.floor(i/8)*39,13,i<R?C.red:C.blue,{stroke:'#fff','stroke-width':2}));
            if(!N)svg.append(text(280,115,'Săculeț gol – nu se poate extrage o bilă.'));
            svg.append(circle(112,224,8,C.red),text(130,229,`Roșii: ${R}`,{'text-anchor':'start'}),circle(330,224,8,C.blue),text(348,229,`Albastre: ${B}`,{'text-anchor':'start'}));
            out.textContent=N?`P(roșie)=${R}/${N} ≈ ${fmt(100*R/N,2)}%; P(albastră)=${B}/${N} ≈ ${fmt(100*B/N,2)}%. Suma probabilităților = 1.`:'Experimentul nu este definit când săculețul este gol. Numitorul 0 nu este permis.';
          }draw();
        });}
    },
    'M09.09':{
      caption:'Capacitatea unui vas cilindric: aria bazei înmulțită cu înălțimea.',
      run(root){setup(root,'Rezervor cilindric','Model idealizat: dimensiunile interioare ale rezervorului sunt în decimetri; grosimea pereților nu este inclusă.','Ce se întâmplă cu volumul dacă dublezi raza și păstrezi înălțimea?',
        (svg,controls,out)=>{const r=slider(controls,'Rază r (dm):',1,6,.5,2,draw),h=slider(controls,'Înălțime h (dm):',1,10,.5,4,draw);
          function draw(){const R=r(),H=h(),V=Math.PI*R*R*H,sc=Math.min(185/(2*R),155/H),rx=R*sc,ry=rx*.25,y=66+ry,hh=H*sc,cx=256;
            reset(svg,`Cilindru cu rază ${fmt(R)} și înălțime ${fmt(H)} dm, volum ${fmt(V,2)} litri`,560,290);
            svg.append(S('ellipse',{cx,cy:y+hh,rx,ry,fill:'#a6d8e7',stroke:C.blue,'stroke-width':2}),rect(cx-rx,y,2*rx,hh,'#c4e5ed','none'),line(cx-rx,y,cx-rx,y+hh,C.blue),line(cx+rx,y,cx+rx,y+hh,C.blue),S('ellipse',{cx,cy:y,rx,ry,fill:'#e2f2f6',stroke:C.blue,'stroke-width':2}),line(cx,y,cx+rx,y,C.orange,3),circle(cx,y,3,C.orange),text(cx+rx/2,y-9,`r=${fmt(R)} dm`,{fill:C.orange}),line(cx+rx+25,y,cx+rx+25,y+hh,C.teal,2),line(cx+rx+18,y,cx+rx+32,y,C.teal,2),line(cx+rx+18,y+hh,cx+rx+32,y+hh,C.teal,2),text(cx+rx+34,y+hh/2,`h=${fmt(H)} dm`,{'text-anchor':'start',fill:C.teal}));
            out.textContent=`A_b=πr²=${fmt(R*R)}π dm². Volumul V=πr²h=${fmt(R*R*H)}π dm³ ≈ ${fmt(V,2)} L (1 dm³ = 1 L).`;
          }draw();
        });}
    },
    'M10.06':{
      caption:'Măsurarea indirectă: tangenta unghiului de elevație permite să calculezi înălțimea.',
      run(root){setup(root,'Cât de înalt este un copac?','Măsoară distanța orizontală de la observator la copac și unghiul de elevație. Solul este orizontal; vârful se află vertical deasupra bazei.','De ce trebuie adăugată înălțimea ochilor, nu scăzută?',
        (svg,controls,out)=>{const d=slider(controls,'Distanță orizontală (m):',2,25,1,12,draw),a=slider(controls,'Unghi de elevație (grade):',15,70,1,35,draw),e=slider(controls,'Înălțime ochi (m):',1.2,2,.1,1.6,draw);
          function draw(){const D=d(),A=a(),E=e(),delta=D*Math.tan(A*Math.PI/180),hh=E+delta,k=Math.min(360/D,220/hh),x0=85,y0=248,x1=x0+D*k,eye=y0-E*k,top=y0-hh*k;
            reset(svg,`Distanță ${D} metri, elevație ${A} grade, înălțime copac aproximativ ${fmt(hh,2)} metri`,560,300);
            svg.append(line(30,y0,530,y0,C.muted,2),line(x1,y0,x1,top,C.teal,4),poly([[x0,eye],[x1,eye],[x1,top]],'#d8edf5',C.blue),line(x0,eye,x1,top,C.orange,3),line(x0,y0,x0,eye,C.ink,3),circle(x0,eye,5,C.orange),circle(x1,top,5,C.teal),line(x0,y0,x1,y0,C.blue,2),text((x0+x1)/2,y0+20,`d=${D} m`),text(x1+9,(top+eye)/2,`Δh≈${fmt(delta,1)} m`,{'text-anchor':'start',fill:C.teal}),text(x0-6,eye-11,`${fmt(E)} m ochi`,{'text-anchor':'start','font-size':12}),S('path',{d:`M ${x0+Math.min(24,D*k*.4)} ${eye} A ${Math.min(24,D*k*.4)} ${Math.min(24,D*k*.4)} 0 0 0 ${x0+Math.min(24,D*k*.4)*Math.cos(A*Math.PI/180)} ${eye-Math.min(24,D*k*.4)*Math.sin(A*Math.PI/180)}`,fill:'none',stroke:C.orange,'stroke-width':2}),text(x0+17,eye-12,`${A}°`,{'text-anchor':'start',fill:C.orange,'font-weight':700}));
            out.textContent=`tan θ=Δh/d ⇒ Δh=d·tan θ. Așadar h=${fmt(E)}+${D}·tan(${A}°)≈${fmt(hh,2)} m. Model aproximativ: teren plat și măsurători ideale.`;
          }draw();
        });}
    },
    'M10.04':{
      caption:'Compară f(x)=|x| și g(x)=|x−h|+k; observă simetria și translația.',
      run(root){setup(root,'Funcția valoare absolută în oglindă','Model: |x| este distanța de la zero pe axă. Mută punctul de minim prin h și k.','Când h=0, ce se observă pentru valorile lui g(x) și g(−x)?',
        (svg,controls,out)=>{const h=slider(controls,'Deplasare orizontală h:',-3,3,1,2,draw),k=slider(controls,'Deplasare verticală k:',-3,3,1,-1,draw);
          function draw(){const H=h(),K=k(),g=chart(svg,`Graficele funcțiilor modul și modul translatat, vârf ${H};${K}`,-6,6,-4,12,2,2);path(svg,[-6,0,6].map(x=>[g.X(x),g.Y(Math.abs(x))]),C.muted,2.4);path(svg,[-6,H,6].map(x=>[g.X(x),g.Y(Math.abs(x-H)+K)]),C.orange,3);svg.append(line(g.X(H),g.Y(-4),g.X(H),g.Y(12),C.orange,1.4,{'stroke-dasharray':'4 5'}),circle(g.X(H),g.Y(K),5,C.orange),text(g.X(H)+9,g.Y(K)-10,`(${H}; ${K})`,{'text-anchor':'start',fill:C.orange,'font-weight':700}));
            out.textContent=`g(x)=|x−(${H})|+${K}. Minim: ${K} la x=${H}; axă de simetrie x=${H}. g ${H===0?'este pară (simetrică față de Oy)':'nu este pară (axa sa de simetrie nu este Oy)'}. f(x)=|x| este graficul gri.`;
          }draw();
        });}
    },
    'M11.01':{
      caption:'O progresie aritmetică a economiilor lunare: termenii și suma lor nu sunt același lucru.',
      run(root){setup(root,'Economii lunare planificate','Model fictiv: economisești o anumită sumă în prima lună, iar în fiecare lună următoare adaugi aceeași sumă la contribuția lunară. Nu se calculează dobândă.','Ce înseamnă d=0 pentru șir și pentru suma economisită?',
        (svg,controls,out)=>{const a=slider(controls,'Prima contribuție a₁ (lei):',50,500,50,100,draw),d=slider(controls,'Creștere lunară d (lei):',0,100,10,20,draw),n=slider(controls,'Număr de luni n:',1,12,1,6,draw);
          function draw(){const A=a(),D=d(),N=n(),last=A+(N-1)*D,total=N*(A+last)/2,W=480/N;reset(svg,`Contribuții lunare: de la ${A} la ${last} lei, ${N} luni`,560,280);
            svg.append(line(40,238,520,238,C.muted));for(let i=0;i<N;i++){const v=A+i*D,h=180*v/last,x=40+i*W+4;svg.append(rect(x,238-h,W-8,h,'#b6dfe9',C.blue,{rx:2}),text(x+(W-8)/2,238-h-6,fmt(v),{'font-size':N>8?10:12,'font-weight':700}),text(x+(W-8)/2,255,i+1,{'font-size':12}));}
            out.textContent=`aₙ=${A}+(${N}−1)·${D}=${last} lei în ultima lună. Totalul Sₙ=${N}·(${A}+${last})/2=${fmt(total)} lei. Barele reprezintă contribuțiile lunare, nu totalul acumulat.`;
          }draw();
        });}
    },
    'M11.03':{
      caption:'Derivata prin secantă: apropie al doilea punct și compară panta cu tangenta.',
      run(root){setup(root,'Panta instantanee: de la secantă la tangentă','Pentru f(x)=x², alegem un punct a și un al doilea punct a+h. Secanta trece prin ele; tangenta este limita când h tinde la zero.','Alege a=1 și apropie h de zero din ambele sensuri. La ce valoare tinde raportul?',
        (svg,controls,out)=>{const a=slider(controls,'Punct a:',-2,2,.25,.75,draw),h=slider(controls,'Deplasare h:',-1.5,1.5,.1,.7,draw);
          function draw(){const A=a(),H=h(),b=A+H,g=chart(svg,`Parabolă la a=${fmt(A)}, secantă pentru h=${fmt(H)}`,-4,4,-4,16,1,4),pts=Array.from({length:161},(_,i)=>-4+i/20);path(svg,pts.map(t=>[g.X(t),g.Y(t*t)]),C.blue,3);
            const curveSegment=(m,k,color,dash=false)=>{const pts=[];for(const x of [-4,4]){const y=m*x+k;if(y>=-4&&y<=16)pts.push([x,y])}if(Math.abs(m)>1e-10)for(const y of [-4,16]){const x=(y-k)/m;if(x>=-4&&x<=4)pts.push([x,y]);}if(pts.length>=2){const p=pts[0],q=pts.find(v=>Math.hypot(v[0]-p[0],v[1]-p[1])>1e-7);if(q)svg.append(line(g.X(p[0]),g.Y(p[1]),g.X(q[0]),g.Y(q[1]),color,2.8,dash?{'stroke-dasharray':'5 5'}:{}));}};
            curveSegment(2*A,-A*A,C.teal,true);
            if(Math.abs(H)>1e-9){curveSegment(2*A+H,-A*(A+H),C.orange);svg.append(circle(g.X(b),g.Y(b*b),5,C.orange));}
            svg.append(circle(g.X(A),g.Y(A*A),5,C.blue),text(g.X(A),g.Y(A*A)-10,'A',{fill:C.blue,'font-weight':700}));
            out.textContent=Math.abs(H)<1e-9?`h=0: raportul secantei nu este definit (0/0). Tangenta are panta-limită f′(${fmt(A)})=2a=${fmt(2*A)}. Verde punctat = tangentă.`:`[f(a+h)−f(a)]/h = 2a+h = ${fmt(2*A+H)}. Panta tangentei = ${fmt(2*A)}. Diferența dintre pante = h=${fmt(H)}. Portocaliu = secantă; verde punctat = tangentă.`;
          }draw();
        });}
    },
    'M12.02':{
      caption:'Integrala semnată poate fi zero deși aria geometrică este pozitivă.',
      run(root){setup(root,'Arie orientată ≠ arie geometrică','Considerăm f(x)=x, de la x=−a la x=b, a,b≥0. Porțiunea sub Ox are integrală negativă, însă arie pozitivă.','Alege a=b. De ce se anulează integrala, dar nu și aria?',
        (svg,controls,out)=>{const a=slider(controls,'Lungime la stânga a:',0,4,.5,2,draw),b=slider(controls,'Lungime la dreapta b:',0,4,.5,2,draw);
          function draw(){const A=a(),B=b(),g=chart(svg,`Arie sub zero ${fmt(A*A/2)}, deasupra zero ${fmt(B*B/2)}`,-4,4,-4,4,1,1);svg.append(poly([[g.X(-A),g.Y(0)],[g.X(-A),g.Y(-A)],[g.X(0),g.Y(0)]],'#edc8bd',C.orange),poly([[g.X(0),g.Y(0)],[g.X(B),g.Y(B)],[g.X(B),g.Y(0)]],'#b9dfd0',C.teal));path(svg,[[g.X(-4),g.Y(-4)],[g.X(4),g.Y(4)]],C.blue,3);if(A>0)svg.append(text(g.X(-A),g.Y(0)-10,`−${fmt(A)}`,{fill:C.orange}));if(B>0)svg.append(text(g.X(B),g.Y(0)+17,`+${fmt(B)}`,{fill:C.teal}));
            out.textContent=`Integrală ∫₋ₐᵇ x dx=(b²−a²)/2=${fmt((B*B-A*A)/2)}. Arie geometrică A=(a²+b²)/2=${fmt((A*A+B*B)/2)} unități pătrate. Zona portocalie contribuie cu semn minus doar la integrală; zona verde contribuie cu plus.`;
          }draw();
        });}
    },
    'M12.04':{
      caption:'Probabilitatea condiționată: restrânge spațiul rezultatelor în tabelul 2×2.',
      run(root){setup(root,'Un tabel de probabilități condiționate','Sondaj fictiv: o persoană aleasă uniform dintr-un grup. Evenimentul A: merge cu autobuzul; evenimentul B: pleacă înainte de ora 8.','Compară P(A|B) cu P(A). Când informația B schimbă probabilitatea?',
        (svg,controls,out)=>{const ab=slider(controls,'A și B (persoane):',0,20,1,12,draw),an=slider(controls,'A și nu B:',0,20,1,4,draw),nb=slider(controls,'Nu A și B:',0,20,1,3,draw),nn=slider(controls,'Nu A și nu B:',0,20,1,9,draw);
          function draw(){const X=ab(),Y=an(),Z=nb(),W=nn(),B=X+Z,N=B+Y+W;reset(svg,`Tabel cu patru categorii: ${X}, ${Y}, ${Z}, ${W}; total ${N}`,560,280);
            svg.append(text(232,38,'B: înainte de 8',{'font-weight':700}),text(400,38,'Nu B',{'font-weight':700}),text(75,103,'A: autobuz',{'text-anchor':'start'}),text(75,186,'Nu A',{'text-anchor':'start'}));
            [[X,158,57,'#b7dbd1'],[Y,325,57,'#e7eef0'],[Z,158,140,'#b7dbd1'],[W,325,140,'#e7eef0']].forEach(([v,x,y,c])=>svg.append(rect(x,y,148,70,c,C.muted,{rx:4}),text(x+74,y+42,v,{'font-size':22,'font-weight':700})));
            svg.append(rect(148,48,168,171,'none',C.teal,{'stroke-width':3,'stroke-dasharray':'5 4',rx:9}),text(232,240,`Total B = ${B}`,{'font-weight':700,fill:C.teal}),text(400,240,`Total = ${N}`));
            out.textContent=N?`P(A)=${X+Y}/${N} ≈ ${fmt(100*(X+Y)/N,2)}%. ${B?`P(A|B)=${X}/${B} ≈ ${fmt(100*X/B,2)}%. Numitorul se restrânge la persoanele din B (coloana verde).`:'P(A|B) nu este definită: B este imposibil în acest grup.'}`:'Grupul este gol: nu există experiment aleatoriu definit.';
          }draw();
        });}
    }
  };
  // API: metadata for navigation and a renderer that appends one original lab model.
  window.MATH_VISUALS=new Map(Object.entries(models).map(([id,m])=>[id,m.caption]));
  window.renderMathVisual=function(id,container){const m=models[id];if(!m||!container)return false;m.run(container);return true;};
})();
