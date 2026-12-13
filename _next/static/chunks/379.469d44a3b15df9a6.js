"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[379],{7379:(e,t,o)=>{o.r(t),o.d(t,{mountPoints:()=>s});var n=o(5269),i=o(9625),a=o(9001);let r=`
attribute vec3 measured;
uniform float size;
uniform float mode;
uniform vec3 tint;
varying vec3 ink;
varying float f;
void main(){
  vec4 world=modelMatrix*vec4(position,1.);
  vec4 view=viewMatrix*world;
  gl_Position=projectionMatrix*view;
  float alt=world.z+.712;
  float u=smoothstep(-.16,.09,alt);
  float brightness=dot(measured,vec3(.27,.61,.12));
  vec3 low=mix(vec3(.34,.1,.92),vec3(.13,.32,1.),smoothstep(-.82,-.04,alt));
  vec3 sea=mix(vec3(.03,.7,1.),vec3(.18,1.,.78),smoothstep(.0,.15,alt));
  vec3 peak=mix(vec3(.8,1.,.53),vec3(1.,.43,.21),smoothstep(.17,.42,alt));
  vec3 height=mix(mix(low,sea,u),peak,smoothstep(.06,.18,alt));
  f=.24+.71*smoothstep(-.80,-.1,alt);
  f*=1.-.72*smoothstep(1.54,2.26,world.y);
  f*=1.-.48*smoothstep(.69,1.4,abs(world.x));
  ink=mode<.5 ? height*(.5+.69*brightness) : mode<1.5 ? measured*1.25+.08 : tint*(.57+.62*brightness);
  gl_PointSize=clamp(size*(.84+.38*f),1.,6.);
}`,l=`
varying vec3 ink;
varying float f;
void main(){
  float r=length(gl_PointCoord-.5);
  if(r>.5)discard;
  gl_FragColor=vec4(ink,f*(1.-smoothstep(.22,.5,r)));
}`;async function s(e,t){let o,s,m,c=await fetch("/lab/rgbd/cloud.bin",{signal:t});if(!c.ok||!c.body)throw Error("Missing RGB-D sample");let d=await new Response(c.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();t.throwIfAborted();let p=new i.JeP({canvas:e,alpha:!0,antialias:!0}),w=Math.min(2,Math.max(1.6,window.devicePixelRatio||1));p.setPixelRatio(w);let f=new n.Z58,u=new n.qUd(-1,1,1,-1,.01,10),v=new n.YJl;v.matrixAutoUpdate=!1,v.matrix.copy((o=new n.Pq0().fromArray(a.poses[0].world_T_camera[2]).normalize(),s=new n.Pq0(0,0,1).cross(o).normalize(),m=o.clone().cross(s).normalize(),new n.kn4().makeBasis(s,m,o).transpose())),f.add(v);let h=new n.kn4().fromArray(a.T.flat()).transpose().invert(),g=new n.PTz().setFromRotationMatrix(h),b=new n.Pq0().setFromMatrixPosition(h),x=new Uint32Array(d,0,2),y=8,P=[0,1].map(e=>{let t=x[e],o=new Float32Array(3*t),i=new DataView(d,y,6*t);for(let e=0;e<o.length;e++)o[e]=25e-5*i.getInt16(2*e,!0);y+=6*t;let a=new n.LoY;a.setAttribute("position",new n.THS(o,3)),a.setAttribute("measured",new n.THS(new Uint8Array(d,y,3*t),3,!0)),y+=3*t;let s=new n.BKk({vertexShader:r,fragmentShader:l,transparent:!0,depthWrite:!1,blending:n.EZo,uniforms:{mode:{value:0},tint:{value:e?new n.Pq0(1,.41,.15):new n.Pq0(.24,.9,1)},size:{value:2}}}),m=new n.ONl(a,s);return v.add(m),m}),M=new n.Pq0(.025,1.34,-.54),k=function(){let e=new n.YJl,t=a.motion.map(e=>new n.Pq0(e[2],e[3],e[4])),o=(t,o)=>{e.add(new n.N1A(new n.LoY().setFromPoints(t),new n.mrM({color:o})))},i=new n.eaF(new n.j6(new n.B6O(t),60,.0048,6,!1),new n.V9B({color:0xffed9d}));for(let r of(e.add(i),[0,10,20,30])){let i=t[r],l=new n.PTz().fromArray(a.motion[r],5),s=0===r?3860991:30===r?0xff8e42:0xd4d9da,m=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([e,t])=>new n.Pq0(.072*e,.054*t,.119).applyQuaternion(l).add(i));for(let e of(o([...m,m[0]],s),m))o([i,e],s);let c=new n.eaF(new n.Gu$(r%30?.01:.017,12,10),new n.V9B({color:s}));c.position.copy(i),e.add(c)}return e.visible=!1,e}();v.add(k);let A=[-.37,.6],z=A[0],q=A[1],F=1,_=1,B=1,S=0;function R(){let e=3.5*Math.cos(q);u.position.set(e*Math.sin(z),-e*Math.cos(z),3.5*Math.sin(q)).add(M),u.up.set(0,0,1),u.lookAt(M);let t=(k.visible?Math.max(.98,1.28/_):Math.max(.76,1.07/_))/F;u.top=t,u.bottom=-t,u.left=-t*_,u.right=t*_,u.updateProjectionMatrix();let o=B/(2*_*t);for(let e of P)e.material.uniforms.size.value=w*n.cj9.clamp(o/250,.92,2.2)*Math.pow(F,-.25);p.render(f,u)}function T(){let{width:t,height:o}=e.getBoundingClientRect();t&&o&&(_=t/o,B=t,p.setSize(B,o,!1),R())}let Y=new ResizeObserver(T);Y.observe(e);let j={rotate(e,t){z+=e,q=n.cj9.clamp(q+t,.01,1.56),cancelAnimationFrame(S),S=requestAnimationFrame(R)},zoom(e){F=n.cj9.clamp(F+e,.65,2.65),R()},reset(){[z,q]=A,F=1,R()},update(e,t,o,n=!1){k.visible!==n&&(z=n?-.61:A[0],q=n?.22:A[1],F=1),k.visible=n,n?M.set(.02,.91,-.38):M.set(.025,1.34,-.54);let i=e/100;P[1].quaternion.identity().slerp(g,i),P[1].position.copy(b).multiplyScalar(i);for(let e=0;e<2;e++)P[e].visible=2===o||o===e,P[e].material.uniforms.mode.value=t;R()}};j.update(100,0,2),T();let C=null;return e.onpointerdown=t=>{0===t.button&&(e.setPointerCapture(t.pointerId),C=[t.clientX,t.clientY])},e.onpointermove=e=>{C&&(j.rotate((C[0]-e.clientX)*.008,(e.clientY-C[1])*.006),C=[e.clientX,e.clientY])},e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>{C=null},t.addEventListener("abort",()=>{for(let e of(cancelAnimationFrame(S),Y.disconnect(),P))e.material.dispose(),e.geometry.dispose();k.traverse(e=>{(e instanceof n.eaF||e instanceof n.N1A)&&(e.geometry.dispose(),e.material.dispose())}),e.onpointerdown=e.onpointerup=e.onpointermove=e.onlostpointercapture=e.onpointercancel=null,p.dispose()},{once:!0}),j}}}]);