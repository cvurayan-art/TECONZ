var STEPS=[["Discover","We map your goals, customers and constraints in a focused workshop."],["Design","Clickable prototypes you can react to before any code is written."],["Build","Clean, tested releases shipped in short cycles with weekly demos."],["Grow","We measure, refine and scale whatever the data says is working."]];
/* k: u = user, th = thinking, tool = tool call, ai = typed reply. s = which "How we work" step lights up */
var EV=[{k:"u",t:"We need a store that sells while we sleep.",s:0},{k:"th",t:"Thought for 2s ›",s:1},{k:"tool",n:"design_store",m:"Store layout · 12 sections"},{k:"ai",t:"Done. I can set up a store with an AI assistant that answers customers 24/7 and recommends products.",s:2},{k:"u",t:"Can it follow up on abandoned carts?"},{k:"th",t:"Thought for 1s ›"},{k:"tool",n:"build_cart_flow",m:"Email + WhatsApp · live",s:3},{k:"ai",t:"Yes. It sends friendly reminders by email and WhatsApp, and reports the revenue it recovers each week."}];
// Decode the indexed meshes and their ordered point samples. Units are Blender units.
async function decodeMesh([palette, encoded, hull]) {
  const compressed = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
  const raw = await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const data = new DataView(raw);
  const n = data.getUint32(0,true), count = data.getUint32(4,true);
  const vertices = new Float32Array(n*8), ao = new Float32Array(n);
  let offset = 8;
  for (let i=0; i<n; ++i,offset+=12) {
    for (let j=0;j<3;j++) {
      vertices[i*8+j]=data.getInt16(offset+2*j,true)/5000;
      vertices[i*8+3+j]=data.getInt8(offset+6+j)/127;
    }
    vertices[i*8+6]=data.getUint8(offset+9);
    vertices[i*8+7]=data.getUint8(offset+10);
    ao[i]=data.getUint8(offset+11)/255;
  }
  const indices = new Uint16Array(raw,offset,count);
  offset+=count*2;
  const cloud = new Float32Array((data.byteLength-offset)/7*4);
  for(let i=0;i<cloud.length;i+=4,offset+=7) {
    for(let j=0;j<3;j++)cloud[i+j]=data.getInt16(offset+2*j,true)/1000;
    cloud[i+3]=data.getUint8(offset+6);
  }
  const bounds=new Float32Array(8*hull.length);
  for(let i=0;i<hull.length;i++)bounds.set(vertices.subarray(hull[i]*8,hull[i]*8+8),i*8);
  return {vertices,indices,palette,ao,cloud,bounds};
}

// A studio environment with strips, soft boxes, a rim light and baked contact shading.
function createHardware(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,failIfMajorPerformanceCaveat:true,powerPreference:'low-power'});
  if (!gl) return null;
  const program=gl.createProgram();
  function attach(type,source) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER,`#version 300 es
  precision highp float;
  layout(location=0) in vec3 position;
  layout(location=1) in vec3 normal;
  layout(location=2) in vec2 ids;
  layout(location=3) in float occlusion;
  uniform vec3 right,up,eye;
  uniform vec2 origin,scale;
  uniform vec3 stretch[16],offset[16];
  uniform vec4 coats[20];
  uniform vec2 finish[20];
  out vec3 N;
  out float ao;
  flat out vec4 coat;
  flat out vec2 polish;
  void main(){
    int m=int(ids.x),g=int(ids.y);
    vec3 p=position*stretch[g]+offset[g];
    gl_Position=vec4(origin+scale*vec2(dot(p,right),dot(p,up)),-dot(p,eye)*.11,1.);
    N=normalize(normal/stretch[g]);
    ao=occlusion;
    coat=coats[m];
    polish=finish[m];
  }`);
  attach(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;
  uniform vec3 eye;
  in vec3 N;
  in float ao;
  flat in vec4 coat;
  flat in vec2 polish;
  out vec4 outColor;
  float boxLight(float d,float w,float feather){
    return 1.-smoothstep(w,w+feather,abs(d));
  }
  void main(){
    vec3 n=normalize(N);
    vec3 R=reflect(-eye,n);
    float fresnel=pow(1.-clamp(dot(n,eye),0.,1.),4.);
    float rough=polish.x,metal=coat.a,emission=polish.y;
    float diff=.235+.12*n.z+.83*max(0.,dot(n,vec3(-.51,-.54,.67)))+.34*max(0.,dot(n,vec3(.76,-.46,.46)));
    float panel=boxLight(R.z-.68,.095,rough)*(.7+.3*R.x);
    float strips=boxLight(abs(R.x-.15*R.z)-.81,.048,rough*.66);
    float bounce=boxLight(R.z+.45,.04,rough*.85);
    float shine=(.74*panel+strips+.55*bounce)*(1.-rough*.82);
    float key=pow(max(0.,dot(R,normalize(vec3(-.53,-.65,.57)))),mix(155.,10.,rough));
    float env=.145+smoothstep(-.35,.5,R.z)*.32+1.56*shine;
    float power=mix(diff,env,metal);
    vec3 c=coat.rgb*(power*ao+emission);
    c+=vec3(.8,.9,1.)*ao*(.19*fresnel+.16*shine*shine+key*.74);
    vec3 high=1.-.0441/max(c-.58,vec3(.21));
    c=mix(c,high,step(vec3(.79),c));
    outColor=vec4(pow(max(c,vec3(0.)),vec3(.465)),1.);
  }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniforms={};
  for(const key of ['right','up','eye','origin','scale','stretch','offset','coats','finish'])uniforms[key]=gl.getUniformLocation(program,key);
  const cache=new Map();
  function send(target,buffer){
    gl.bindBuffer(target,gl.createBuffer());
    gl.bufferData(target,buffer,gl.STATIC_DRAW);
  }
  function prepare(mesh) {
    const vao=gl.createVertexArray();
    gl.bindVertexArray(vao);
    send(gl.ARRAY_BUFFER,mesh.vertices);
    for(const [location,components,stride,offset] of [[0,3,32,0],[1,3,32,12],[2,2,32,24],[3,1,4,0]]){
      if(location===3)send(gl.ARRAY_BUFFER,mesh.ao);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location,components,gl.FLOAT,false,stride,offset);
    }
    send(gl.ELEMENT_ARRAY_BUFFER,mesh.indices);
    const coats=new Float32Array(mesh.palette.flatMap(m=>m.slice(0,4)));
    const finish=new Float32Array(mesh.palette.flatMap(m=>m.slice(4)));
    cache.set(mesh,{vao,coats,finish});
  }
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0,0,0,0);
  const stretch=new Float32Array(48), offset=new Float32Array(48);
  return (mesh,pose,w,h)=>{
    if(canvas.width!==w)canvas.width=w;
    if(canvas.height!==h)canvas.height=h;
    if(!cache.has(mesh))prepare(mesh);
    const data=cache.get(mesh);
    gl.bindVertexArray(data.vao);
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    for(let j=0;j<pose.transforms.length;j++)for(let k=0;k<3;k++){
      stretch[3*j+k]=pose.transforms[j][k];
      offset[3*j+k]=pose.transforms[j][3+k];
    }
    gl.uniform3fv(uniforms.stretch,stretch);
    gl.uniform3fv(uniforms.offset,offset);
    gl.uniform4fv(uniforms.coats,data.coats);
    gl.uniform2fv(uniforms.finish,data.finish);
    for(const k of ['right','up','eye'])gl.uniform3fv(uniforms[k],pose[k]);
    gl.uniform2f(uniforms.origin,2*pose.cx/w-1,1-2*pose.cy/h);
    gl.uniform2f(uniforms.scale,2*pose.scale/w,2*pose.scale/h);
    gl.drawElements(gl.TRIANGLES,mesh.indices.length,gl.UNSIGNED_SHORT,0);
  };
}

// Canvas fallback for browsers with hardware acceleration disabled.
function createSoftware(canvas) {
  const ctx = canvas.getContext('2d');
  let points = new Float32Array(0), depth = new Float32Array(0), image;

  // Soften highlights before converting linear RGB to display values.
  function tone(c) {
    return 255 * Math.sqrt(c < .79 ? Math.max(0, c) : 1 - .0441 / (c - .58));
  }

  return function render(mesh, pose, w, h) {
    if (!w || !h) return;
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    if (!image || image.width !== w || image.height !== h) image = ctx.createImageData(w, h);
    if (depth.length < w*h) depth = new Float32Array(Math.ceil(w*h/65536)*65536);
    depth.fill(-Infinity, 0, w*h);
    const rgba = image.data;
    rgba.fill(0);
    const {vertices, indices, palette, ao} = mesh;
    const {right, up, eye, scale, cx, cy, transforms} = pose;
    if (points.length < vertices.length / 8 * 6) points = new Float32Array(vertices.length / 8 * 6);
    const p = points;

    // Orthographic projection, inverse-transpose normals, and two studio lights.
    for (let i=0, j=0; i<vertices.length; i+=8, j+=6) {
      const t = transforms[vertices[i+7]], m = palette[vertices[i+6]];
      const x = vertices[i]*t[0]+t[3], y = vertices[i+1]*t[1]+t[4], z = vertices[i+2]*t[2]+t[5];
      p[j]   = cx-.5 + scale*(right[0]*x+right[1]*y+right[2]*z);
      p[j+1] = cy-.5 - scale*(up[0]*x+up[1]*y+up[2]*z);
      p[j+2] = eye[0]*x+eye[1]*y+eye[2]*z;
      let a = vertices[i+3]/(t[0] || .0001), b = vertices[i+4]/(t[1] || .0001), c = vertices[i+5]/(t[2] || .0001);
      const inv = 1 / Math.sqrt(a*a+b*b+c*c || 1);
      a *= inv; b *= inv; c *= inv;
      const diffuse = .21 + .09*c + Math.max(0,-.48*a-.55*b+.68*c) + .34*Math.max(0,.78*a-.41*b+.47*c);
      const facing = Math.max(0, a*eye[0]+b*eye[1]+c*eye[2]);
      const rx = 2*facing*a-eye[0], ry = 2*facing*b-eye[1], rz = 2*facing*c-eye[2];
      // Reflected ceiling and side panels provide moving highlights on the bevels.
      const rough = m[4], metal = m[3], edge = 1-facing;
      const strip = Math.abs(rx+.17*rz)-.78, sky = rz-.67, floor = rz+.49;
      const side = 1/(1+strip*strip*650+ry*ry*1.8);
      const panel = 1/(1+sky*sky*160) + .58/(1+floor*floor*95);
      const shine = (side*1.55+panel)*(1-.95*rough);
      const environment = .11+.48*Math.max(0,rz)+1.36*shine;
      const occlusion = ao ? ao[i/8] : 1;
      const light = occlusion*((1-metal)*diffuse+metal*environment)+(m[5] || 0);
      const gloss = occlusion*(.16*edge*edge*edge+.13*shine*shine);
      p[j+3] = tone(m[0]*light + gloss*.88);
      p[j+4] = tone(m[1]*light + gloss*.96);
      p[j+5] = tone(m[2]*light + gloss);
    }

    // The downward screen Y axis reverses front-face winding. Scan only the
    // covered spans, interpolating depth and shaded RGB from the long edge.
    for (let i=0; i<indices.length; i+=3) {
      let a=indices[i]*6, b=indices[i+1]*6, c=indices[i+2]*6, tmp;
      if ((p[b]-p[a])*(p[c+1]-p[a+1]) >= (p[c]-p[a])*(p[b+1]-p[a+1])) continue;
      if (p[a+1]>p[b+1]) {tmp=a; a=b; b=tmp}
      if (p[b+1]>p[c+1]) {tmp=b; b=c; c=tmp}
      if (p[a+1]>p[b+1]) {tmp=a; a=b; b=tmp}
      const x0=p[a], x1=p[b], x2=p[c], y0=p[a+1], y1=p[b+1], y2=p[c+1];
      const start=Math.max(0,Math.ceil(y0)), end=Math.min(h,Math.ceil(y2));
      if (start>=end) continue;
      const dy=y2-y0, dx=(x2-x0)/dy, ab=(x1-x0)/(y1-y0||1), bc=(x2-x1)/(y2-y1||1);
      const mid=(y1-y0)/dy, invWidth=1/((x1-x0)-(x2-x0)*mid);
      const z0=p[a+2], r0=p[a+3], g0=p[a+4], b0=p[a+5];
      const dz=p[c+2]-z0, dr=p[c+3]-r0, dg=p[c+4]-g0, db=p[c+5]-b0;
      const zx=(p[b+2]-z0-dz*mid)*invWidth, rx=(p[b+3]-r0-dr*mid)*invWidth;
      const gx=(p[b+4]-g0-dg*mid)*invWidth, bx=(p[b+5]-b0-db*mid)*invWidth;
      for (let y=start; y<end; y++) {
        const long=x0+(y-y0)*dx, short=y<y1 ? x0+(y-y0)*ab : x1+(y-y1)*bc;
        const left=Math.max(0,Math.ceil(Math.min(long,short))), rightEdge=Math.min(w,Math.max(long,short));
        if (left>=rightEdge) continue;
        const f=(y-y0)/dy;
        const z=z0+dz*f, red=r0+dr*f, green=g0+dg*f, blue=b0+db*f;
        for (let x=left, k=y*w+left; x<rightEdge; x++, k++) {
          const u=x-long, d=z+zx*u;
          if (d<=depth[k]) continue;
          depth[k]=d;
          const q=k*4;
          rgba[q]=red+rx*u; rgba[q+1]=green+gx*u; rgba[q+2]=blue+bx*u; rgba[q+3]=255;
        }
      }
    }
    ctx.putImageData(image, 0, 0);
  };
}

// Time is measured at the centre of each hand-off. The last hand-off wraps to zero.
const BEAT=4800, DURATION=BEAT*4, HALF_MORPH=950;
function curve(a,b,v) {
  const x=Math.max(0,Math.min(1,(v-a)/(b-a)));
  return x*x*(3-2*x);
}
function lerp(a,b,u){return a+(b-a)*u}
function articulate(index,p) {
  const t=Array.from({length:16},()=>[1,1,1,0,0,0]);
  // All movements are in model space, before camera projection.
  const phase=curve(.13,.87,p);
  if (index===0) {
    const scan=Math.sin(phase*Math.PI*2);
    t[1][3]=t[2][3]=-.25*scan;
    t[1][5]=t[2][5]=.105*Math.sin(phase*4*Math.PI);
    t[2][4]=-.082*Math.sin(Math.PI*phase);
  }
  if (index===1) {
    // Follow the physical spline on the desk, then lift the stylus.
    const d=curve(.12,.63,p);
    t[4][3]=-2.533*(1-d);
    t[4][4]=-.43*Math.sin(d*2*Math.PI);
    t[4][5]=.19*curve(.65,.81,p);
    t[1][4]=-.09*Math.sin(phase*Math.PI);
    t[3][4]=-.065*Math.sin(phase*Math.PI);
  }
  if(index===2){
    // The jaws stay on the workpiece as the shaft retracts into the spindle.
    const lift=.287*(curve(.18,.46,p)-curve(.6,.84,p));
    t[1][5]=lift;
    t[2][2]=1-lift/.329;
    t[2][5]=2.093*(1-t[2][2]);
  }
  if(index===3) {
    for(let k=1;k<=4;k++){
      t[k][2]=.39+.61*curve(.11+.075*k,.37+.075*k,p);
      t[k][5]=.425*(1-t[k][2]);
    }
    t[5][5]=-.59*(1-curve(.19,.68,p));
  }
  return t;
}
function poseAt(mesh,index,p,w,h) {
  const transforms=articulate(index,p);
  const yaw=(p-.5)*Math.PI/4+[.22,.24,.285,.18][index];
  const pitch=.329-.065*Math.sin(p*2*Math.PI);
  const c=Math.cos(yaw), s=Math.sin(yaw), a=Math.sin(pitch), b=Math.cos(pitch);
  const right=[c,s,0], up=[-s*a,c*a,b], eye=[s*b,-c*b,a];
  const v=mesh.bounds;
  let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
  // The selection follows the actual projected extents, including moving parts.
  for(let j=0;j<v.length;j+=8) {
    const t=transforms[v[j+7]];
    const x=v[j]*t[0]+t[3], y=v[j+1]*t[1]+t[4], z=v[j+2]*t[2]+t[5];
    const X=x*c+y*s, Y=(-x*s+y*c)*a+z*b;
    if(X<minX)minX=X;
    if(X>maxX)maxX=X;
    if(Y<minY)minY=Y;
    if(Y>maxY)maxY=Y;
  }
  const width=maxX-minX, height=maxY-minY;
  const scale=Math.min(.923*w/(width+.16),.948*h/(height+.16),
    w/[5.20,5.5,5.28,5.65][index],h/[5.23,3.94,4.03,5.15][index]);
  const cx=(w-scale*(minX+maxX))/2, cy=(h+scale*(minY+maxY))/2;
  return {right,up,eye,cx,cy,scale,transforms,width:(width+.16)*scale,height:(height+.16)*scale};
}
function projectCloud(out,mesh,pose) {
  const {scale,right:r,up:u,transforms,cx,cy}=pose;
  const v=mesh.cloud;
  for (let j=0,k=0;j<v.length;j+=4,k+=2) {
    const t=transforms[v[j+3]];
    const x=v[j]*t[0]+t[3],y=v[j+1]*t[1]+t[4],z=v[j+2]*t[2]+t[5];
    out[k]=cx+scale*(x*r[0]+y*r[1]);
    out[k+1]=cy-scale*(x*u[0]+y*u[1]+z*u[2]);
  }
}
let dotCache;
function morph(meshA,meshB,poseA,poseB,v,w,h) {
  if(!dotCache) {
    const n=meshA.cloud.length/2;
    const noise=new Float32Array(n);
    // Stable offsets across consecutive frames avoid flickering mid-morph.
    let seed=217;
    for(let j=0;j<n;j++){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      noise[j]=seed/4294967296-.5;
    }
    dotCache={a:new Float32Array(n),b:new Float32Array(n),noise};
  }
  const {a,b,noise}=dotCache;
  projectCloud(a,meshA,poseA);
  projectCloud(b,meshB,poseB);
  const radius=.215*Math.min(w,h);
  for(let j=0;j<a.length;j+=2){
    const t=curve(.291,.719,v+.155*noise[j]);
    const wave=t*(1-t)*4;
    const x=lerp(a[j],b[j],t)-w*.5,y=lerp(a[j+1],b[j+1],t)-h*.5;
    a[j]=w*.5+x+wave*(noise[j]*radius-x*.16-y*.23);
    a[j+1]=h*.5+y+wave*(noise[j+1]*radius-y*.16+x*.23);
  }
  return a;
}
function sceneAt(meshes,ms,w,h) {
  const i=Math.floor(ms/BEAT)%4, p=(ms%BEAT)/BEAT;
  const yaw=.127+Math.PI*ms/DURATION;
  const pose=poseAt(meshes[i],i,p,w,h);
  const dist=p<.5?p*BEAT:(p-1)*BEAT;
  const result={i,pose,yaw,width:pose.width,height:pose.height,opacity:1,dust:0,dots:null};
  if(Math.abs(dist)>=HALF_MORPH)return result;
  const v=.5+.5*dist/HALF_MORPH;
  const a=p<.5?(i+3)%4:i, b=(a+1)%4;
  if(!meshes[a]||!meshes[b])return result;
  const from=i===a?pose:poseAt(meshes[a],a,1+dist/BEAT,w,h);
  const to=i===b?pose:poseAt(meshes[b],b,dist/BEAT,w,h);
  const k=curve(.29,.72,v);
  result.width=lerp(from.width,to.width,k);
  result.height=lerp(from.height,to.height,k);
  result.opacity=curve(.37,.93,Math.abs(v*2-1));
  result.dust=curve(1,.57,Math.abs(v*2-1));
  result.dots=morph(meshes[a],meshes[b],from,to,v,w,h);
  return result;
}

const files=['objects/discover.webp','objects/design.webp','objects/build.webp','objects/grow.webp'];
const titles=['Magnifying glass finding a customer','Stylus tracing a website prototype','Robotic arm lifting a cube','Rising bar chart with a growth arrow'];
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const motionSetting=matchMedia('(prefers-reduced-motion: reduce)');
const win=$('.win'),frame=$('#sel'),feed=$('#feed'),stage=$('.stage'),poster=$('#poster');
const floor=$('.floor'),grid=floor.getContext('2d'),sparks=$('#particles'),dust=sparks.getContext('2d');
let model=$('#model'),paint=null,hardware=false,meshes=[null,null,null,null];
let active=-1,time=0,isRunning=false,started=false,inView=false,raf=0,lastTime=0;
let mode='edit',messageRows=[];
const events=[100,2230,4650,6070,9280,10950,12440,14450];
let turns=0,showingDust=false;
let width=0,height=0,cssW=0,cssH=0,baseY=0;
function prepareCanvas(useGL){
  if(useGL) {
    try{paint=createHardware(model)}catch{paint=null}
    hardware=Boolean(paint);
    if(hardware){
      model.addEventListener('webglcontextlost',event=>{
        event.preventDefault();
        prepareCanvas(false);
        resize();
      },{once:true});
      return;
    }
  }
  const replacement=model.cloneNode(false);
  model.replaceWith(replacement);
  model=replacement;
  hardware=false;
  paint=createSoftware(model);
}
function resize(){
  const rect=stage.getBoundingClientRect(), room=floor.getBoundingClientRect();
  if(rect.width<2||rect.height<4)return;
  const compact=rect.width<340;
  const marginY=compact?38:44;
  cssH=Math.max(44,rect.height-marginY);
  cssW=Math.min(rect.width*.98,cssH*1.58);
  const center=compact?8:7;
  const scale=Math.min(compact?2.25:1.8, (hardware?1024:780)/Math.max(cssW,cssH));
  width=Math.max(1,Math.round(cssW*scale));
  height=Math.max(1,Math.round(cssH*scale));
  for(const c of [model,sparks,poster]) {
    c.style.width=cssW+'px';
    c.style.height=cssH+'px';
    c.style.top='calc(50% + '+center+'px)';
  }
  frame.style.top='calc(50% + '+center+'px)';
  sparks.width=width;
  sparks.height=height;
  floor.width=Math.round(room.width*1.5);
  floor.height=Math.round(room.height*1.5);
  baseY=rect.top-room.top+rect.height*.5+center+Math.min(cssH*.335,cssW*.37);
  const fade=baseY-Math.max(room.width,cssH)*.289;
  floor.style.maskImage='linear-gradient(transparent '+fade+'px,black '+baseY+'px)';
  if(active>=0)renderObject(time);
}
// Rotate the ground axes half a turn over four views. At the seam the lines coincide.
function ground(yaw) {
  const W=floor.width/1.5,H=floor.height/1.5;
  const pitch=.365, distance=Math.max(W,cssH)*1.16;
  const gap=Math.max(17,Math.min(54,cssH*.142,cssW*.178));
  const X=Math.cos(yaw),Y=Math.sin(yaw);
  grid.setTransform(1.5,0,0,1.5,0,0);
  grid.clearRect(0,0,W,H);
  const stride=W<320?.76:1;
  function segment(x,y,u,v){
    const z0=Y*x-X*y,z1=Y*u-X*v,limit=distance*.86;
    if(z0>limit&&z1>limit)return;
    if(z0>limit){const f=(limit-z1)/(z0-z1);x=lerp(u,x,f);y=lerp(v,y,f)}
    if(z1>limit){const f=(limit-z0)/(z1-z0);u=lerp(x,u,f);v=lerp(y,v,f)}
    const a=Math.min(limit,z0),b=Math.min(limit,z1);
    const A=distance/(distance-a),B=distance/(distance-b);
    grid.moveTo(W*.5+(X*x+Y*y)*A,baseY+pitch*a*A);
    grid.lineTo(W*.5+(X*u+Y*v)*B,baseY+pitch*b*B);
  }
  const far=distance*2.8,n=Math.ceil(far/gap);
  grid.beginPath();
  for(let j=-n;j<=n;j++){
    segment(-far,j*gap,far,j*gap);
    segment(j*gap,-far,j*gap,far);
  }
  grid.lineWidth=stride;
  grid.strokeStyle='rgba(142,173,222,.44)';
  grid.stroke();
  if(mode!=='preview'){
    grid.beginPath();segment(-far,0,far,0);
    grid.strokeStyle='rgba(44,103,236,.47)';grid.stroke();
    grid.beginPath();segment(0,-far,0,far);
    grid.strokeStyle='rgba(231,95,105,.44)';grid.stroke();
  }
  for(const [key,dx,dy] of [['x',-X,-Y],['y',-Y,X]]){
    const x=25+16*dx,y=27+dy*6;
    $('#axis-'+key).setAttribute('d','M25 27L'+x+' '+y);
    $('#point-'+key).setAttribute('cx',x);
    $('#point-'+key).setAttribute('cy',y);
  }
}
function particles(a){
  if(!a.dots&&!showingDust)return;
  showingDust=Boolean(a.dots);
  dust.clearRect(0,0,width,height);
  if(!a.dots)return;
  const d=a.dots;
  const density=Math.min(1,Math.max(.22,cssW*cssH/115000));
  const total=Math.floor(d.length*density/2);
  const r=Math.max(1.25,Math.min(width,height)*.0043);
  const shades=['#193669','#0c4ee8','#5996fb','#184e9f'];
  for(let layer=0;layer<4;layer++){
    dust.fillStyle=shades[layer];
    dust.globalAlpha=a.dust*[.8,.88,.7,.78][layer];
    const size=r*[.85,1.16,.93,.81][layer];
    for(let j=layer;j<total;j+=4){
      const k=Math.floor(j/density)*2;
      dust.fillRect(d[k]-size*.5,d[k+1]-size*.5,size,size);
    }
  }
}
function renderObject(ms) {
  if(!width||active<0)return;
  let w,h;
  const currentMesh=meshes[active];
  if(currentMesh&&paint) {
    const a=sceneAt(meshes,ms,width,height);
    ground(a.yaw+turns*Math.PI);
    if(a.opacity>.001)paint(meshes[a.i],a.pose,width,height);
    model.style.opacity=a.opacity;
    particles(a);
    w=a.width*cssW/width;
    h=a.height*cssH/height;
    poster.hidden=true;
  } else {
    const ratio=[.94,1.32,1.38,1.086][active];
    w=Math.min(cssH*ratio,cssW)*.94;h=w/ratio;
    if(prepared||inView)ground(.24+ms/DURATION*Math.PI);
    poster.style.width=w+'px';poster.style.height=h+'px';
    poster.hidden=false;
    particles({dots:null,dust:0});
  }
  frame.style.width=w+'px';
  frame.style.height=h+'px';
  const label=Math.round(w)+' × '+Math.round(h);
  if($('#dimensions').textContent!==label)$('#dimensions').textContent=label;
}
function div(cls,value){
  const e=document.createElement('div');e.className=cls;e.textContent=value||'';return e;
}
[[0,0],[50,0],[100,0],[0,50],[100,50],[0,100],[50,100],[100,100]].forEach(([x,y])=>{
  const h=div('hd');h.style.left=x+'%';h.style.top=y+'%';frame.append(h);
});
const stepButtons=STEPS.map(([label,copy],index)=>{
  const li=document.createElement('li'), btn=document.createElement('button'), caption=document.createElement('p');
  btn.className='step';btn.type='button';btn.title='Show '+label+' animation';
  btn.setAttribute('aria-label',label);
  const n=document.createElement('em');n.setAttribute('aria-hidden','true');
  btn.append(n,label);caption.className='caption';caption.textContent=copy;
  li.append(btn,caption);$('#stps').append(li);
  btn.onclick=()=>jump(index);
  return btn;
});
function showStep(i){
  active=i;
  frame.dataset.step=i;
  if(!meshes[i]||!paint)poster.src=files[i];
  if(prepared&&!meshes[i])ensureStep(i);
  $('#keyword').textContent=STEPS[i][0];$('#detail').textContent=STEPS[i][1];
  model.setAttribute('aria-label',STEPS[i][0]+'. '+titles[i]);
  stepButtons.forEach((b,j)=>{
    b.parentNode.classList.toggle('done',j<i);
    b.firstChild.textContent=j<i?'✓':String(j+1);
    if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
  });
}
function chat(ms){
  if(feed.hidden)return;
  let updated=false;
  EV.forEach((e,j)=>{
    const elapsed=ms-events[j];
    if(elapsed<0)return;
    let row=messageRows[j];
    if(!row){
      row=div(e.k);
      if(e.k==='tool'){
        const icon=document.createElement('span'),title=document.createElement('b'),value=document.createElement('span');
        icon.className='ic sp';title.textContent=e.n;value.textContent=e.m;row.append(icon,title,value);
      }else if(e.k!=='ai')row.textContent=e.t;
      if(elapsed>450)row.style.animation='none';
      messageRows[j]=row;feed.append(row);updated=true;
    }
    if(e.k==='tool'&&elapsed>=950&&!row.firstChild.textContent){
      row.firstChild.className='ic ck';row.firstChild.textContent='✓';updated=true;
    }
    if(e.k==='ai'){
      const str=e.t.slice(0,Math.floor(elapsed/20)+1);
      if(row.textContent!==str){row.textContent=str;row.classList.toggle('cur',str.length<e.t.length);updated=true}
    }
  });
  if(updated)feed.scrollTop=feed.scrollHeight;
}
function panel(key){
  all('.stabs button').forEach(b=>{
    const on=b.dataset.p===key;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);
    $('#p-'+b.dataset.p).hidden=!on;
  });
  if(key==='agent'){
    const log=feed.hidden?thread:feed;
    log.scrollTop=log.scrollHeight;
  }else openQuestions(false);
}
function resetChat(){
  messageRows=[];feed.replaceChildren();
}
function draw(){
  const i=Math.floor(time/BEAT);
  if(i!==active)showStep(i);
  renderObject(time);
  chat(motionSetting.matches&&!isRunning?(i+1)*BEAT-1:time);
}
function control(){
  const play=$('#play');
  play.querySelector('span').textContent=isRunning?'Agent is editing':'Paused';
  play.setAttribute('aria-label',isRunning?'Pause animation':'Play animation');
  play.title=play.getAttribute('aria-label');
  play.querySelector('path').setAttribute('d',isRunning?'M2 1h3v10H2zM7 1h3v10H7z':'M2 1L11 6 2 11Z');
  win.classList.toggle('paused',!isRunning);
}
function tick(now){
  if(!isRunning||!inView||document.hidden)return;
  const elapsed=now-lastTime;
  if(elapsed>=(hardware?1000/62:1000/35)){
    time+=Math.min(elapsed,350);
    lastTime=now;
    if(time>=DURATION){
      time%=DURATION;
      turns=1-turns;
      resetChat();
    }
    draw();
  }
  raf=requestAnimationFrame(tick);
}
function schedule(){
  cancelAnimationFrame(raf);lastTime=performance.now();
  if(isRunning&&inView&&!document.hidden)raf=requestAnimationFrame(tick);
  control();
}
function go(i,running){
  started=true;
  resetChat();
  time=i*BEAT+(running?840:2350);
  isRunning=running;
  draw();schedule();
}
function jump(i){ensurePrepared();ensureStep(i);go(i,started?isRunning:!motionSetting.matches)}
$('#play').onclick=()=>{
  started=true;
  if(!isRunning&&motionSetting.matches)resetChat();
  isRunning=!isRunning;schedule();
};
all('.stabs button').forEach((b,i,arr)=>{
  b.onclick=()=>panel(b.dataset.p);
  b.onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
    e.preventDefault();const button=arr[(i+(e.key==='ArrowRight'?1:arr.length-1))%arr.length];button.focus();button.click();
  };
});
all('.it').forEach((x,i)=>{x.onclick=()=>{
  x.parentNode.querySelectorAll('.it').forEach(y=>y.setAttribute('aria-pressed','false'));
  x.setAttribute('aria-pressed','true');
  jump([1,2,1,0,3][i]);
}});
function setView(key){
  mode=key;win.dataset.mode=key;
  stage.setAttribute('aria-pressed',String(key==='preview'));
  stage.setAttribute('aria-label',key==='edit'?'Switch 3D view to Preview mode':'Switch 3D view to Edit mode');
  stage.title=key==='edit'?'Click to switch to Preview view':'Click to switch to Edit view';
  if(width)renderObject(time);
  schedule();
}
function toggleStageView(){
  setView(mode==='edit'?'preview':'edit');
}
stage.onclick=toggleStageView;
stage.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){
    e.preventDefault();
    toggleStageView();
  }
};
let noticeTimer;
function showNotice(t){
  const bar=$('.notice');bar.textContent=t;bar.hidden=false;
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>bar.hidden=true,2700);
}
function stepLink(){return STEPS.findIndex(([key])=>location.hash.toLowerCase()==='#'+key.toLowerCase())}
function enter(){
  if(started||!inView)return;
  go(Math.max(0,stepLink()),!motionSetting.matches);
}
// The example and visitor thread have separate logs. Replaying the model cannot erase a question.
const agentPanel=$('#p-agent'), thread=$('#conversation'), ask=$('#ask-form');
const input=$('#message'), starters=$('#prompts'), resetButton=$('#reset-chat');
const browse=$('#questions'), questionList=$('#question-list');
const defaults=questions('hello','services','pricing');
let threadContext={}, pending=null, lastPrompts=defaults;
function showPrompts(items) {
  lastPrompts=items;
  starters.replaceChildren();
  starters.scrollLeft=0;
  items.forEach(({label,question})=>{
    const b=document.createElement('button');
    b.type='button';b.title=question;b.textContent=label;
    b.onclick=()=>submitQuestion(question,true);
    starters.append(b);
  });
}
function fitMessage(){
  input.style.height='auto';
  if(input.value)input.style.height=input.scrollHeight+'px';
  const hasText=input.value.trim().length>0;
  ask.classList.toggle('has-text',hasText);
  $('#send').title=hasText?'Send message':'Type a message or choose a question';
  if(!thread.hidden && input.value)thread.scrollTop=thread.scrollHeight;
}
function positionQuestions(){
  const distance=Math.ceil(agentPanel.getBoundingClientRect().bottom-ask.getBoundingClientRect().top)+6;
  questionList.style.bottom=distance+'px';
  questionList.style.maxHeight=Math.max(90,Math.min(agentPanel.clientHeight-distance-8,360))+'px';
}
new ResizeObserver(()=>{if(!questionList.hidden)positionQuestions()}).observe(ask);
function openQuestions(on,focus=false){
  browse.setAttribute('aria-expanded',String(on));
  questionList.hidden=!on;
  if(on){
    positionQuestions();
    const body=$('.question-items');
    body.replaceChildren();
    const more=questions('services','web','shop','ai','ads','seo','auto','whatsapp','app','video','brand','pricing','time','process','start');
    const seen=new Set();
    for(const {question} of [...lastPrompts,...more]){
      if(seen.has(question))continue;
      seen.add(question);
      const b=document.createElement('button');
      b.type='button';b.textContent=question;
      b.onclick=()=>submitQuestion(question,true);
      body.append(b);
    }
    body.scrollTop=0;
    if(focus)body.firstElementChild.focus({preventScroll:true});
  }
}
function answerNow(){
  if(!pending)return;
  clearTimeout(pending.timer);
  pending.dots.remove();
  const bubble=div('ai',pending.answer.text);
  thread.append(bubble);
  showPrompts(pending.answer.suggestions);
  // On the shortest phones start at the first line of a long answer.
  thread.scrollTop=thread.scrollHeight-Math.max(thread.clientHeight,bubble.offsetHeight+16);
  pending=null;
}
function submitQuestion(message,suggested=false){
  const text=message.trim();
  const preserveDraft=suggested&&input.value.trim()&&!input.value.trim().startsWith('/');
  if(!text||text==='/'){
    if(text==='/')openQuestions(true,true);
    else input.focus();
    return;
  }
  openQuestions(false);
  if(!preserveDraft)input.value='';
  fitMessage();
  if(thread.hidden){
    feed.hidden=true;
    thread.hidden=false;
    resetButton.hidden=false;
  }
  answerNow();
  const answer=agentReply(text,threadContext);
  threadContext=answer.context;
  const user=div('u',text);
  thread.append(user);
  const dots=div('ai replying');
  dots.setAttribute('aria-hidden','true');
  for(let i=0;i<3;i++)dots.append(document.createElement('i'));
  thread.append(dots);
  thread.scrollTop=thread.scrollHeight;
  pending={dots,answer,timer:setTimeout(answerNow,motionSetting.matches?0:520)};
  // Avoid opening a phone keyboard when a visitor just tapped a suggestion.
  if(suggested)browse.focus({preventScroll:true});
  else if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true});
}
function returnToExample(){
  if(pending)clearTimeout(pending.timer);
  pending=null;threadContext={};
  thread.replaceChildren();thread.hidden=true;
  resetButton.hidden=true;feed.hidden=false;
  input.value='';fitMessage();openQuestions(false);showPrompts(defaults);
  resetChat();chat(time);
  browse.focus({preventScroll:true});
}
resetButton.onclick=returnToExample;
ask.onsubmit=e=>{
  e.preventDefault();
  if(/^\/(reset|clear)$/i.test(input.value.trim())){returnToExample();return}
  submitQuestion(input.value);
};
input.oninput=()=>{
  fitMessage();
  openQuestions(input.value.trim()==='/');
};
input.onkeydown=e=>{
  if(e.isComposing||e.keyCode===229)return;
  if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();ask.requestSubmit()}
  if(e.key==='ArrowDown'&&!questionList.hidden){
    e.preventDefault();$('.question-items button').focus();
  }
};
browse.onclick=()=>openQuestions(questionList.hidden,true);
function closeQuestions(){
  openQuestions(false);
  if(input.value.trim()==='/'){input.value='';fitMessage()}
  browse.focus({preventScroll:true});
}
$('#close-questions').onclick=closeQuestions;
document.addEventListener('pointerdown',e=>{
  if(!questionList.hidden&&!questionList.contains(e.target)&&!browse.contains(e.target)&&e.target!==input)openQuestions(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!questionList.hidden)closeQuestions();
});
questionList.addEventListener('keydown',e=>{
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  const buttons=all('#question-list button'),i=buttons.indexOf(e.target);
  if(i<0)return;
  e.preventDefault();
  buttons[(i+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length].focus();
});
showPrompts(defaults);

const stepPromises=[null,null,null,null];
let prepared=false;
let prefetchStarted=false;

function ensureStep(i){
  if(i<0||i>3)return Promise.resolve(null);
  if(meshes[i])return Promise.resolve(meshes[i]);
  if(stepPromises[i])return stepPromises[i];
  stepPromises[i]=fetch('models/step-'+i+'.json')
    .then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
    .then(decodeMesh)
    .then(mesh=>{meshes[i]=mesh;if(active===i)resize();return mesh;})
    .catch(()=>{showNotice('This browser is showing the still models.');return null;});
  return stepPromises[i];
}

function prefetchRemaining(first){
  if(prefetchStarted)return;
  prefetchStarted=true;
  const order=[0,1,2,3].filter(k=>k!==first);
  let chain=Promise.resolve();
  for(const k of order){
    chain=chain.then(()=>new Promise(r=>setTimeout(r,40))).then(()=>ensureStep(k));
  }
}

function ensurePrepared(){
  if(!paint){
    prepareCanvas(true);
    resize();
  }
  const first=Math.max(0,active);
  if(!prepared){
    prepared=true;
    ensureStep(first).then(()=>prefetchRemaining(first));
  }else if(!meshes[first]){
    ensureStep(first);
  }
}

showStep(Math.max(0,stepLink()));
time=active*BEAT+840;
setView('edit');resize();
new ResizeObserver(resize).observe(stage);
const watch=new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting;
  if(inView){
    ensurePrepared();
    if(!started)enter();
  }
  schedule();
},{threshold:.05});
watch.observe(win);
window.addEventListener('message',e=>{
  if(e.origin===location.origin&&e.data&&e.data.type==='teconz:prepare')ensurePrepared();
});
try{
  if(window.self===window.top||stepLink()>=0)ensurePrepared();
}catch{
  ensurePrepared();
}
document.addEventListener('visibilitychange',schedule);
window.addEventListener('hashchange',()=>{if(stepLink()>=0)jump(stepLink())});
motionSetting.addEventListener('change',()=>go(Math.max(0,active),!motionSetting.matches));
