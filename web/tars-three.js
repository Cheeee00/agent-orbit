// Original Gemini TARS model and animation, from the V7 source email.
// Adapter for TriBody Canvas compositor; no changes to the original geometry,
// materials or per-state rotation parameters.
const PROXY_AVATARS = { TARS: 'tars' };
class TarsModel {
  constructor(THREE,renderer) {
    this.renderer=renderer;this.avatarType=PROXY_AVATARS.TARS;
    this.scene=new THREE.Scene();this.modelGroup=new THREE.Group();this.scene.add(this.modelGroup);
    this.camera=new THREE.OrthographicCamera(-.95,.95,.95,-.95,.1,20);
    this.camera.position.set(2,1.25,4);this.camera.lookAt(0,0,0);
    this.scene.add(new THREE.HemisphereLight(0xeaf4ff,0x44566b,2.2));
    const key=new THREE.DirectionalLight(0xffffff,3);key.position.set(-3,4,5);this.scene.add(key);
    const rim=new THREE.DirectionalLight(0x38bdf8,2);rim.position.set(3,1,-3);this.scene.add(rim);
    this._buildTars(THREE);
  }
  _buildTars(THREE) {
const tars = new THREE.Group();
const armorMat = new THREE.MeshStandardMaterial({
color: 0x475569,
metalness: 0.72,
roughness: 0.38,
});
const statusMat = new THREE.MeshStandardMaterial({
color: 0x38bdf8,
emissive: 0x38bdf8,
emissiveIntensity: 0.9,
roughness: 0.25,
});

const slabs = [];
const slabCount = 4;
for (let i = 0; i < slabCount; i++) {
const slabGroup = new THREE.Group();
slabGroup.position.x = (i - (slabCount - 1) / 2) * 0.23;

const bar = new THREE.Mesh(new THREE.BoxGeometry(0.19, 1.05, 0.26), armorMat);
slabGroup.add(bar);

if (i === 1 || i === 2) {
const indicator = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.27), statusMat);
indicator.position.y = 0.24;
slabGroup.add(indicator);
}

tars.add(slabGroup);
slabs.push(slabGroup);
}

this.modelGroup.add(tars);
this._parts = {
tars,
slabs,
stripMat: statusMat,
statusMat,
};
}
  frame(t,activity, yaw=0,pitch=0, demo=false) {
    // The static demo alternates the original thinking and interaction poses.
    const active=activity==='活跃'||activity==='active';
    const isThinking=activity==='思考'||activity==='thinking'||(demo&&active&&t%8<4);
    const isInteract=activity==='交互'||activity==='interact'||active;
    const isError=activity==='异常'||activity==='error';
    if (this.avatarType === PROXY_AVATARS.TARS && this._parts.tars) {
const { slabs, stripMat } = this._parts;
if (slabs) {
slabs.forEach((slab, idx) => {
const offset = idx * 0.55;
const targetRot = isThinking
? Math.sin(t * 4.5 + offset) * 0.22
: isInteract
? Math.sin(t * 2.2 + offset) * 0.1
: Math.sin(t * 1.1 + offset) * 0.04;
slab.rotation.z = targetRot;
});
}
if (stripMat) {
stripMat.emissiveIntensity = isThinking ? 1.8 : isError ? 1.1 : 0.85;
}
}
    this.modelGroup.position.y=Math.sin(t*1.35)*.055;
    this.modelGroup.rotation.y=.15*Math.sin(t*.8)+yaw*.25;
    this.modelGroup.rotation.x=pitch*.15;
    this.renderer.render(this.scene,this.camera);
    return this.renderer.domElement;
  }
}
(async()=>{
  try{
    const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js');
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
    renderer.setSize(256,256,false);renderer.setClearColor(0x000000,0);
    const model=new TarsModel(THREE,renderer);
    window.AgentOrbitTars=model;document.documentElement.dataset.tarsRenderer='three';
    window.dispatchEvent(new Event('agent-orbit-tars-ready'));
  }catch(err){document.documentElement.dataset.tarsRenderer='canvas-fallback';console.warn('TARS WebGL unavailable, using animated Canvas fallback',err);}
})();
