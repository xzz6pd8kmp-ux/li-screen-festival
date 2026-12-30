// Label and optional pixel rows, using the palette in pixels.js.
const iconGroups={
 '游戏':{
 game:['手柄'],duel:['对战'],cup:['奖杯'],
 dice:['骰子','.wwwwwwww./wwwwwwwwws/wwkkwwkkws/wwkkwwkkws/wwwwwwwwws/wwwwkkwwws/wwwwwwwwws/wwkkwwkkws/wwkkwwkkws/.ssssssss.'],
 sword:['宝剑','.........ww/........wcw/.......wcws/......wcws/.....wcws/..y.wcws/..oycws/...oyy/..hooyy/.hh...o/yh'],
 gem:['宝石','..cccccccc./.cwwccwcccb/cwwccwwcccb/ccccbbbbbbb/.bcbbccbbb/..bcbbbbb/...bcbbb/....bba/.....a'],
 ghost:['幽灵','...pppp../..pwwwpp./.pwwwwwpp/pwwwwwwwpp/pwkkwwkkwp/pwkkwwkkwp/pwwwwwwwwp/ppwwwwwwpp/pvpppppppv/vv.vvvv.vv'],
 coin:['金币','...yyyy../.yyffffyo/.yfooooyo/yfoyyoyyoo/yfofyoyyoo/yfoyyoyyoo/yfoyyoyyoo/.yfooooyo/.oyyyyyo/...oooo']
 },
 '出行':{
 rocket:['火箭'],
 racer:['赛车','....tttttt/...tccnccnr/..tcccncccnr/.trrrrrrrrrrrr/trrnnrrrrnnrrry/rrnssnrrnssnrrd/..nlln..nlln/...nn....nn'],
 bus:['巴士','.yyyyyyyyyy/yffffffyyyyo/yccnccnccnco/ycbncbncbnbo/ycbncbncbnbo/yyyyyyyyyyyo/oyyyyyyyyyyf/oonnoooonnoo/..ss....ss'],
 ufo:['飞碟','.....cc/....cwwc/...cwbcbc/..bbbbbbaa/.pppppppppv/vvyvvyvvyvvv/..vvvvvvvv/....m..m/...m....m'],
 plane:['飞机','.....ww/.....ws/.....ws/....wwss/..wwwbsss/wwwwwbssssss/ss...ba...ss/.....ws/....wbbb/...bb..aa'],
 sail:['帆船','.....y/....wyc/...wwycc/..wwwyccb/.wwwsyccbb/wwsssybbbba/.....y/rrrrrrrrrrr/.drrrrrrrd/..ddddddd/cc..ccc..cc/..bbb..bbb'],
 tent:['露营','.....h.h/......y/.....yfo/....yffoo/...yfhhhoo/..yfhkkhroo/.yfhkkkkhroo/yfhkkkkkkhroo/ggggggggggggg'],
 traffic:['信号灯','..lllll/.lrrrrrn/.lrwttrn/.lrrrrrn/.lnnnnnn/.lyfffyn/.lyyyyyn/.lnnnnnn/.lgmmmgn/.lgggggn/..nnnnn/...ll']
 },
 '节庆':{
 fireworks:['烟花'],snow:['雪屋'],
 tree:['圣诞树','.....y/....yfy/.....g/....mgg/...mgygg/....ggg/...grggg/..mgggygg/...ggggg/..mgyggrg/.mgggrgggg/gggygggggyg/....hhh'],
 gift:['礼盒','..yy...yy/.y..y.y..y/..yyyyyyy/tttttyttttt/rrrrryrrrrr/.ddddydddd/.rtrryrrrd/.rtrryrrrd/.rtrryrrrd/.ddddydddd'],
 lantern:['灯笼','....yy/...hhhh/..yyyyyy/.rrtttrrr/rrttrrrrdd/rrttryyrrd/rrttryyrrd/rrttrrrrdd/.rrrrrrdd/..yyyyyy/....rr/...ryyr'],
 envelope:['红包','.yyyyyyy/yrrrrrrry/rrtttrrrd/rdrrrrrdd/rrdyyyddd/rryffyyrd/rrryyyrrd/rrrrrrrrd/rrrrrrrrd/rrrrrrrrd/.ddddddd'],
 star:['星星','.....y/....yfy/....yfy/yyyffffyyyy/oyffyyyyyyo/.oyyyyyyyo/..oyyyyyo/..yyyyyyy/.yyyyoyyyy/.yyo...oyy/.o.......o'],
 heart:['爱心','.ttt...ttt/twrrt.trrrt/twrrrtrrrrr/trrrrrrrrrr/rrrrrrrrrrd/.rrrrrrrrd/..rrrrrrd/...rrrrd/....rrd/.....d']
 },
 '自然':{
 sun:['太阳','.....y/.y...y...y/..y.....y/....yyy/...yfffy/yy.yffoy.yy/...yyooy/....ooo/..y.....y/.y...y...y/.....y'],
 moon:['月亮','....ff/...fy/..fy.....y/.ffy....ywy/.ffy.....y/.ffyo/.ffyyo...f/.yffyyyfy/..yyyyyy/...oooo'],
 planet:['行星','....pppp/...ppvvvp..cc/..ppvvvvvcc.c/..pvppvccvv.c/.pvvvccvvvvc/.vvccvvvvc/.ccvvvvccv/c.vvvccvv/c.ccvvva/cc..aaa'],
 rainbow:['彩虹','....rrrrrr/...roooooor/..royyyyyyor/.royggggggyor/roygbbbbbbgyor/oygbvvvvvvbgyo/ygbv......vbgy/gbv........vbg/bv..........vb'],
 flower:['花朵','....ttt/...ttttt/.ttttttttt/twtttyytttt/ttttyfyyttr/.rrttyyttr/...rtttr/....rgr/..mm.g.mm/...mgggm/.....g'],
 snowflake:['雪花','..c..w..c/...c.w.c/.c..cwc..c/..c..w..c/...c.w.c/wwwwwwwwwww/...c.w.c/..c..w..c/.c..cwc..c/...c.w.c/..c..w..c'],
 mountain:['雪山','....w/...www/..wwwww..w/.wwbwbs.www/.bbaabsswwww/bbaaaabssbsbb/baaanaabsbbba/aaannnaabsbaa/ggggggggggggg'],
 cactus:['仙人掌','....tt/....gg/...mggg/.g.mggg/mg.mggg.gg/mg.mggg.mg/gggmggg.mg/.ggmgggggg/...mggggg/...mggg/..oooooo/..hrrrrh/...hhhh']
 },
 '趣味':{
 smile:['笑脸'],
 cat:['小猫','o.........o/oyo.....oyo/oyyyyyyyyyo/yoyyyoyyyoy/yyykyyykyyy/yyykyyykyyy/yttwwwwwtty/yywwwhwwwyy/.yywwwwwyo/..ooooooo'],
 bunny:['小兔','..ww...ww/.wtw...wtw/.wtw...wtw/.www...www/.wwwwwwwww/wwwwwwwwwww/wwkwwwwwkww/wwkwwwwwkww/wttwwtwwttw/.wwwwwwwww/..sssssss'],
 robot:['机器人','.....y/.....l/..sssssss/.swwwwwwss/.snnnnnnns/asnccnccnsa/asnccnccnsa/.snnnnnnns/.sswwwwwss/..lllllll'],
 camera:['相机','....llll/.yy.lssl/sssssssssss/wllllllllls/lllncccnlll/llncwwbcnll/llncbbbcnll/lllncccnlll/nnnnnnnnnnn'],
 music:['音符','....ppppppp/....pvvvvvv/....pv...pv/....pv...pv/....pv...pv/....pv...pv/....pv.pppv/..pppv.pvvv/.ppvvv..vv/.pvvv/..vv'],
 burger:['汉堡','...yyyyy/..yfyyffy/.yfyyyyyfy/yyyyyyyyyyy/ooooooooooo/.ggmgggmgg/rrrrrrrrrrr/hhhhyyhhhhh/hhhhhyhhhhh/.ooooooooo'],
 bulb:['灯泡','....yyy/..yyfffyy/.yfffffffy/.yffyyyyyy/.yfyoyoyyy/.yyyoyoyyo/..oyoyoyo/...oyyyo/...sssss/...lllll/....sss']
 }
};
const iconSet=Object.assign(Object.create(null),...Object.values(iconGroups));

function pixel(id){
  const colors={k:'#120f1e',w:'#fff9e6',o:'#ff9c25',y:'#ffdb52',f:'#fff4a3',r:'#ec4933',t:'#ff7363',d:'#a63248',b:'#408bff',c:'#5ee7ff',a:'#255493',g:'#2cd3a1',m:'#70ffc1',v:'#8662e6',p:'#d4b2ff',s:'#a9c7e7',n:'#27405d',l:'#506685',i:'#f5d6be',h:'#664049'};
  let paths={},view='0 0 32 32';
  function block(c,x,y,w=1,h=1){paths[c]=(paths[c]||'')+'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z'}
  function art(rows,x=0,y=0){rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')block(c,i+x,y+j)}))}
  function tw(x,y,c='y'){block(c,x-1,y,3,1);block(c,x,y-1,1,3);block('w',x,y)}
  function pad(c1,c2,c3,dx,dy){
   let rows=['..kkkkk......kkkkk..','.k11111kkkkkk11111k.', '.k1232222222222222k.','k12223222222222w222k','k1222322222222222w2k','k122333222222w22222k','k12223222222222w222k','k122232333333222223k','k12223kkkkkkkk32223k','k223k..........k233k','.kkk............kkk.'];
   art(rows.map(row=>row.replaceAll('1',c1).replaceAll('2',c2).replaceAll('3',c3)),dx,dy)
  }
  if(iconSet[id]?.[1]){
    const rows=iconSet[id][1].split('/'),width=Math.max(...rows.map(r=>r.length)),side=Math.max(width,rows.length)+2;
    view='0 0 '+side+' '+side;art(rows,(side-width)/2,(side-rows.length)/2)
  }else if(id==='rocket'){
    art([
     '...............kkkkkk','............kkkwwwwtk','...........kwwwwttrrk','.........kkwwwtttrrdk','........kwwwwttrrrddk','.......kwkkkwwrrddssk','......kwkccckwwdsssk.','...kkkkwkcbakwwssssk.','.kkttrkwkbbakwsassk..','kttrrdkwwkkkwwsssk...','krrddskwwwwwsssskk...','kkkkkskkwwwsssskdk...','......kakwwsssktrk...','....kykkaksaskttrk...','...kofykakkkktrrdk...','..kofwfykk..krrdk....','..kofyyk...kdrdk.....','.ktyook....kddk......','.krrok.....kkk.......','krok.................','kk...................'
    ],5,4);tw(6,8);tw(26,21,'c');tw(14,27,'t');block('y',3,23,1,2);block('o',7,27,2);block('r',4,28,1);block('s',15,4);block('s',28,13);
  }else if(id==='fireworks'){
    function burst(x,y,r,c1,c2,c3){
      for(let i=0;i<16;i++){
        const ang=i*Math.PI/8, len=i%2?r*.73:r;
        for(let j=3;j<=len;j+=1){
          if(j===len-2||j===4&&i%2)continue;
          block(j<=4?c3:j>len-2?c1:c2,Math.round(x+j*Math.cos(ang)),Math.round(y+j*Math.sin(ang)));
        }
      }tw(x,y,c3)
    }
    burst(12,12,10,'t','r','y');burst(23,20,8,'p','v','w');
    tw(25,6,'y');tw(7,25,'y');block('t',11,25);block('o',11,27,1,3);block('p',22,28,1,2);block('w',4,5);block('y',2,17);block('t',19,2)
  }else if(id==='duel'){
    pad('p','v','a',10,6);pad('w','m','b',2,17);
    block('k',6,20,2,5);block('k',5,22,5,1);block('k',16,20,2,2);block('k',18,22,2,2);
    art(['...yy','..yyo','.yyyo','yyyyyy','..yyo','..yo','.yo','yo'],12,12);tw(5,9);tw(26,24,'p');tw(11,3,'m')
  }else if(id==='snow'){
    function tree(x,y){art(['....w....','...wws...','...wss...','..wmgss..','..sggns..','.wwsssss.','.wmgggns.','..ggngn..','.wwwssws.','wwsmmgnss','smmggngns','gggnannna','...hhh...','...hhh...'],x,y)}
    tree(23,11);tree(0,9);
    art(['..............rrh....','..............rrh....','......wwwwwwwwwss....','.....wwsssssssssss...','....wwhhhbbbbbbaass..','...wwhiohhbbbbbaaass.','..wwhiioohhabbbbaaass','.wwhiiooohhhaaaaaaaas','wwhiooooohhhhaaaaaaaa','ssiioooooohhsssssssss','.hoooooiioohhddddddh.','.hofyohhwhohhyfyhyyh.','.hofyohhwhohhyfyhyyh.','.hoooohhhhohhddddddh.','.hddddhhhhhhhhhhhhhh.','wwwwwwwwwwwwwwwwsssss'],5,10);
    block('s',2,26,27,1);block('a',6,27,17,1);block('s',20,7,2,1);block('w',18,5,3,1);block('s',16,3,2,1);tw(7,6,'c');tw(26,5,'w');block('w',11,9);block('c',28,12)
  }else if(id==='pad'||id==='game'){
    view='0 0 24 16';art(['....kkkkk......kkkkk....','...kfffffkkkkkkfffffk...','..kfyyyyyyyyyyyyyyyyfk..','..kyyyyyyyyyyyyyyyyyyk..','.kfyykkyyyyyyyyykkyyyyk.','.kyyykkyyyyyyyyykkyyyyk.','.kykkkkkkyyyyyyyyyykkyk.','kyykkkkkkyyyyyyyyyykkyyk','kyyyykkyyyyyyyyykkyyyyyk','kyyyykkyooooooooookyyyyk','koyyyyoookkkkkkoooyyyyok','koyyyookk......kkooyyyok','koyyook..........kooyyok','.koook............koook.','..kkk..............kkk..']);block('k',5,4,2,5);block('k',3,6,6,2);if(id==='game'){colors.y='#af8bff';colors.o='#734ed3';colors.f='#efddff'}
  }else if(id==='flag'){
    view='0 0 16 16';colors.k='currentColor';art(['kk..............','kk.kkkkkk.......','kkkkkkkkkkkkkkk.','kkk..kk..kkkkkk.','kkk..kk..kk..kk.','kkkkk..kk..kkkk.','kkkkk..kk..kkkk.','kkk..kk..kk..kk.','kkkkkkk..kk..kk.','kk....kkkkkkkkk.','kk.........kkkk.','kk..............','kk..............','kk..............','kk..............'])
  }else if(id==='book'){
    view='0 0 18 18';colors.k='currentColor';art(['..................','..kkkkkk..kkkkkk..','kk......kk......kk','kk......kk......kk','kk......kk......kk','kk......kk......kk','kk......kk......kk','kk......kk......kk','kk......kk......kk','kk......kk......kk','kk......kk......kk','kk......kk......kk','kkkkkk..kk..kkkkkk','......kkkkkk......','........kk........'])
  }else if(id==='scroll'){
    view='0 0 18 18';art(['..ooooooooooooo...','.offfffffffffffy..','ofywwwwwwwwwwyofy.','oyywwwwwwwwwwyoyy.','oooooorrrrrrwyooo.','.oywwwwwwwwwwyo...','.oywhhhhhhhwwyo...','.oywwwwwwwwwwyo...','.oywhhhhhwwwwyo...','.oywwwwwwwwwwyo...','.oywhhhhhhhwwyo...','.oywwwwwwwwwwyo...','.oywwoyyyyyyyyyyo.','.oywoyffffffffffyo','.oyyoyyyyyyyyyyyyo','..ooooooorrrrrrrr.'])
  }else if(id==='cup'){
    view='0 0 16 16';art(['...yyyyyyyyyy...','...yffffyyooo...','yyyyffyyyyoooyyy','y..yfyyyyyooo..y','y..yyyyyyyooo..y','.y.yyyyyyyoo.oy.','..oyyyyyyyoooo..','....oyyyyooo....','.....oyyyoo.....','.......yy.......','.......yo.......','......oyyo......','....hooooooh....','...hhhhhhhhhh...','...hhyffffyhh...','...hhhhhhhhhh...'])
  }else{
    art(['....yyyyy....','..yyfffffyy..','.yfyyyyyyyyy.','yfyykkyykkyyo','yfyykkyykkyyo','yyyyyyyyyyyyo','yykkkkkkkkkyo','yykwwwwwwwkyo','.yykwwwwwkyo.','..yykkkkkyo..','....ooooo....'],9,10);tw(5,9);tw(24,21,'t')
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+view+'" shape-rendering="crispEdges">'+Object.entries(paths).map(([k,p])=>'<path fill="'+colors[k]+'" d="'+p+'"/>').join('')+'</svg>'
}

function cleanCatalog(data){
  if(!data||!Array.isArray(data.rows)||typeof data.demos!=='boolean')throw Error('作品数据格式错误');
  const urls=new Set();
  const rows=data.rows.map((row,i)=>{
    const name=String(row.name||'').trim(),author=String(row.author||'').trim();
    const problem=msg=>{throw Error('第 '+(i+1)+' 行'+msg)};
    if(!name||name.length>60)problem('请填写作品名称，最多 60 个字符');
    if(!author||author.length>40)problem('请填写创作者，最多 40 个字符');
    if(!['scene','game'].includes(row.kind))problem('请选择作品分类');
    let link;
    try{link=new URL(String(row.url||'').trim())}catch{problem('请填写完整的 H5 网址')}
    if(!/^https?:$/.test(link.protocol)||!link.hostname||link.username||link.password||link.href.length>4096)problem('仅支持完整的 http 或 https 网址');
    if(urls.has(link.href))problem('的 H5 网址重复了');
    urls.add(link.href);
    const icon=row.icon??'';
    if(typeof icon!=='string'||icon.length>220000||(icon&&!iconSet[icon]&&!/^data:image\/(?:webp;base64,UklGR|png;base64,iVBORw0KGgo)[A-Za-z0-9+/]+={0,2}$/.test(icon)))problem('图标无效，请重新选择');
    return {name,author,icon,kind:row.kind,url:link.href,live:row.live===true,award:row.award===true,added:Number.isFinite(row.added)?row.added:Date.now()}
  });
  return {demos:data.demos,rows}
}
function visibleData(catalog){return {demos:catalog.demos,rows:catalog.rows.filter(w=>w.live)}}
function jsonForPage(value){return JSON.stringify(value).replace(/</g,'\\u003c').replace(/&/g,'\\u0026').replace(/>/g,'\\u003e')}

function autoIcon(kind){return kind==='game'?'game':'smile'}
function iconLabel(key){return !key?'跟随分类默认图标':iconSet[key]?.[0]||'自定义图片'}
function paintIcon(box,key){
 box.replaceChildren();
 if(key.startsWith('data:')){
  const img=make('img');img.alt='';img.src=key;box.append(img)
 }else box.innerHTML=pixel(key)
}

const $=id=>document.getElementById(id);
const seed=JSON.parse($('snapshot').textContent);
const demos=[];
const names={game:'互动游戏',scene:'氛围场景'};
const stages=Array.from(document.querySelectorAll('.timeline li'));
const current=stages.find(item=>Date.now()<Date.parse(item.dataset.end+'T00:00:00+08:00'));
if(current)current.setAttribute('aria-current','step');
let catalog=cleanCatalog(seed.catalog),kind='all',etag=seed.etag||'',cleanup=null,timeout,stored='';
function tell(t){clearTimeout(timeout);$('toast').textContent=t;$('toast').hidden=false;timeout=setTimeout(()=>$('toast').hidden=true,2900)}
function make(tag,cls,label){
  const e=document.createElement(tag);if(cls)e.className=cls;if(label!==undefined)e.textContent=label;return e
}
function draw(){
  const grid=$('cards');grid.replaceChildren();
  const items=[...visibleData(catalog).rows,...(catalog.demos?demos:[])].filter(w=>kind==='all'||kind===w.kind);
  delete grid.dataset.columns;grid.dataset.count=items.length;grid.scrollLeft=0;
  for(const w of items){
    const icon=w.icon||(w.kind==='game'?'game':'smile');
    const card=make(w.demo?'button':'a','work');card.dataset.icon=icon.startsWith('data:')?'upload':icon;
    if(w.demo){card.type='button';card.onclick=()=>launch(w)}
    else{card.href=w.url;card.target='_blank';card.rel='noopener noreferrer'}
    card.setAttribute('aria-label',w.name+'，'+names[w.kind]+(w.demo?'，示例':'')+'，作者 '+w.author+'，立即体验');
    const pic=make('span','sprite');paintIcon(pic,icon);card.append(pic);
    if(w.demo)card.append(make('span','badge','示例'));
    else if(w.award){const mark=make('span','badge winner');mark.innerHTML=pixel('cup')+'获奖';card.append(mark)}
    else if(Date.now()-w.added<604800000)card.append(make('span','badge new','NEW'));
    const info=make('span','info'),meta=make('span','meta');
    const title=make('span','name',w.name);title.title=w.name;
    const by=make('span','by','@'+w.author);by.title=by.textContent;
    meta.append(title,by);
    const play=make('span','try');play.innerHTML='<svg viewBox="0 0 10 12" aria-hidden="true"><path fill="currentColor" d="M0 0h2v1h2v2h2v1h2v1h2v2H8v1H6v1H4v2H2v1H0Z"/></svg>立即体验';
    info.append(meta,play);card.append(info);grid.append(card)
  }
  $('result').textContent='共 '+items.length+' 件作品';
  if(!items.length){
    const blank=make('div','empty');blank.innerHTML=pixel('smile');
    blank.append(make('span','',kind==='all'?'作品征集中，期待你的创意！':'这一分类还没有上架作品'));grid.append(blank)
  }
  layoutWall();
  document.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===kind)))
}
function layoutWall(){
 const g=$('cards'),n=+g.dataset.count;
 if(!g.clientWidth||!n){$('pager').hidden=true;return}
 const cols=parseInt(getComputedStyle(g).getPropertyValue('--cols'),10)||4;
 g.dataset.rows=n>cols?2:1;
 // Fill each screen left to right, then start its second row.
 if(+g.dataset.columns!==cols){
   g.dataset.columns=cols;
   Array.from(g.children).forEach((card,i)=>{
     const page=Math.floor(i/(2*cols));
     card.style.gridColumnStart=String(page*cols+i%cols+1);
     card.style.gridRowStart=String(1+Math.floor(i/cols)%2);
   });
   g.scrollLeft=0;
 }
 const limit=g.scrollWidth-g.clientWidth;
 $('pager').hidden=limit<=2;
 if(limit<=2)return;
 const step=g.firstElementChild.offsetWidth+parseFloat(getComputedStyle(g).columnGap);
 const start=Math.round(g.scrollLeft/step);
 const visible=Array.from(g.children).filter(card=>{
   const col=+card.style.gridColumnStart;
   return col>start && col<=start+cols;
 }).length;
 $('range').textContent='当前显示 '+visible+' / '+n;
 $('prev').disabled=g.scrollLeft<=2;$('next').disabled=g.scrollLeft>=limit-2;
 const slide=dir=>g.scrollBy({left:dir*cols*step,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 $('prev').onclick=()=>slide(-1);$('next').onclick=()=>slide(1)
}
$('cards').addEventListener('scroll',layoutWall,{passive:true});
window.addEventListener('resize',layoutWall);
document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{kind=b.dataset.kind;draw()});
if(Date.now()>=Date.parse('2027-01-26T00:00:00+08:00')){
  $('date').textContent='作品展映';
  document.querySelector('.enroll').setAttribute('href','#works');document.querySelector('.enroll').removeAttribute('target');
  document.querySelector('.enroll span').textContent='探索作品';document.querySelector('.bottom').hidden=true
}
draw();