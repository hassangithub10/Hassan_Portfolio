"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ScrollTrigger } from "@/lib/gsap";
import { motionState, prefersReducedMotion } from "@/lib/motion";

const SIMPLEX_NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const CORE_VERT = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
${SIMPLEX_NOISE}
float height(vec3 n){
  float a=snoise(n*uFreq+vec3(0.0,uTime*0.18,uTime*0.12));
  float b=snoise(n*uFreq*2.2-vec3(uTime*0.24));
  return (a*0.6+b*0.22)*uAmp;
}
void main(){
  vec3 n=normalize(position);
  vec3 up=abs(n.y)>0.99?vec3(1.0,0.0,0.0):vec3(0.0,1.0,0.0);
  vec3 t=normalize(cross(up,n));
  vec3 b=normalize(cross(n,t));
  float e=0.035;
  vec3 n1=normalize(n+t*e);
  vec3 n2=normalize(n+b*e);
  float h0=height(n);
  vec3 p0=n*(1.0+h0);
  vec3 p1=n1*(1.0+height(n1));
  vec3 p2=n2*(1.0+height(n2));
  vec3 nn=normalize(cross(p1-p0,p2-p0));
  if(dot(nn,n)<0.0) nn=-nn;
  vNoise=h0/max(uAmp,0.001);
  vec4 mv=modelViewMatrix*vec4(p0,1.0);
  vView=normalize(-mv.xyz);
  vNormal=normalize(normalMatrix*nn);
  gl_Position=projectionMatrix*mv;
}`;

const CORE_FRAG = /* glsl */ `
uniform vec3 uEmber;
uniform vec3 uCyan;
uniform float uDim;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
void main(){
  vec3 n=normalize(vNormal);
  vec3 v=normalize(vView);
  float fres=pow(1.0-max(dot(n,v),0.0),2.35);
  float d1=max(dot(n,normalize(vec3(-0.7,0.55,0.8))),0.0);
  float d2=max(dot(n,normalize(vec3(0.8,-0.35,0.55))),0.0);
  vec3 base=vec3(0.025,0.032,0.048)+uCyan*d1*0.28+uEmber*d2*0.48;
  vec3 rim=mix(uCyan,uEmber,smoothstep(-0.6,0.75,vNoise));
  vec3 col=base+fres*rim*1.45;
  gl_FragColor=vec4(col*uDim,0.92);
  #include <colorspace_fragment>
}`;

const FIELD_VERT = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform float uPR;
uniform vec3 uEmber;
uniform vec3 uCyan;
attribute vec3 aSeed;
attribute float aSize;
varying vec3 vColor;
varying float vAlpha;
void main(){
  vec3 p=position;
  float depthFactor=0.4+aSeed.y*2.6;
  p.y=mod(p.y+uTime*0.11*(0.25+aSeed.x)+uScroll*depthFactor+9.0,18.0)-9.0;
  p.x+=sin(uTime*0.22+aSeed.z*6.2831)*0.28;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(aSize*uPR*(16.0/max(-mv.z,1.0)),1.0,14.0);
  vColor=mix(uCyan,uEmber,step(0.48,aSeed.z));
  vAlpha=0.14+0.46*aSeed.y;
}`;

const FIELD_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main(){
  float d=length(gl_PointCoord-0.5);
  float a=smoothstep(0.5,0.04,d);
  gl_FragColor=vec4(vColor,a*vAlpha);
  #include <colorspace_fragment>
}`;

const GRID_VERT = /* glsl */ `
uniform float uTime;
uniform float uScroll;
varying float vDist;
void main(){
  vec3 p=position;
  float wave=sin(p.x*0.42+uTime*0.6)*cos(p.y*0.42+uScroll*0.8)*0.22;
  p.z+=wave;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  vDist=clamp(length(p.xy)/18.0,0.0,1.0);
  gl_Position=projectionMatrix*mv;
}`;

const GRID_FRAG = /* glsl */ `
uniform vec3 uCyan;
uniform float uOpacity;
varying float vDist;
void main(){
  float alpha=(1.0-smoothstep(0.25,1.0,vDist))*uOpacity;
  gl_FragColor=vec4(uCyan,alpha);
  #include <colorspace_fragment>
}`;

type SceneKey = {
    id: string;
    x: number;
    y: number;
    z: number;
    s: number;
    amp: number;
    dim: number;
    ring: number;
    grid: number;
};

const FIELDS = ["x", "y", "z", "s", "amp", "dim", "ring", "grid"] as const;

const KEYS: SceneKey[] = [
    { id: "top", x: 2.15, y: 0.22, z: 0.15, s: 1.06, amp: 0.14, dim: 0.94, ring: 0.58, grid: 0.18 },
    { id: "services", x: -3.05, y: -0.15, z: -1.4, s: 0.78, amp: 0.22, dim: 0.68, ring: 0.38, grid: 0.12 },
    { id: "skills", x: 2.85, y: 0.25, z: -1.6, s: 0.72, amp: 0.19, dim: 0.62, ring: 0.36, grid: 0.14 },
    { id: "work", x: 0.0, y: 2.75, z: -4.2, s: 0.56, amp: 0.12, dim: 0.42, ring: 0.22, grid: 0.09 },
    { id: "process", x: -2.9, y: 0.1, z: -1.8, s: 0.74, amp: 0.24, dim: 0.58, ring: 0.4, grid: 0.15 },
    { id: "experience", x: 2.7, y: -0.2, z: -2.4, s: 0.68, amp: 0.16, dim: 0.52, ring: 0.3, grid: 0.11 },
    { id: "faq", x: -2.6, y: 0.35, z: -2.8, s: 0.62, amp: 0.14, dim: 0.45, ring: 0.25, grid: 0.1 },
    { id: "contact", x: 2.35, y: 0.05, z: -0.5, s: 0.96, amp: 0.16, dim: 0.88, ring: 0.52, grid: 0.18 },
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function FuturisticScene({ paused = false }: { paused?: boolean }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const pausedRef = useRef(paused);

    useEffect(() => {
        pausedRef.current = paused;
        window.dispatchEvent(new CustomEvent("futuristic-scene-sync"));
    }, [paused]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const reduced = prefersReducedMotion();
        const coarse = window.matchMedia("(pointer: coarse)").matches;

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({
                canvas,
                antialias: !coarse,
                alpha: true,
                powerPreference: "high-performance",
            });
        } catch {
            return;
        }

        let pr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2);
        renderer.setPixelRatio(pr);
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
        camera.position.set(0, 0, 9.2);

        const ember = new THREE.Color("#ff4f24");
        const cyan = new THREE.Color("#22d3ee");
        const slate = new THREE.Color("#64748b");

        // Primary 3D cyber-architectural rig
        const rig = new THREE.Group();
        scene.add(rig);

        // 1. Inner GLSL displaced Fresnel core
        const coreGeo = new THREE.IcosahedronGeometry(0.86, coarse ? 16 : 32);
        const coreMat = new THREE.ShaderMaterial({
            vertexShader: CORE_VERT,
            fragmentShader: CORE_FRAG,
            transparent: true,
            uniforms: {
                uTime: { value: 0 },
                uAmp: { value: 0.14 },
                uFreq: { value: 1.65 },
                uEmber: { value: ember },
                uCyan: { value: cyan },
                uDim: { value: 0.92 },
            },
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        rig.add(coreMesh);

        // 2. Outer geodesic wireframe lattice + vertex telemetry nodes
        const cageGeo = new THREE.IcosahedronGeometry(1.42, coarse ? 1 : 2);
        const cageMat = new THREE.MeshBasicMaterial({
            color: cyan,
            wireframe: true,
            transparent: true,
            opacity: 0.24,
        });
        const cageMesh = new THREE.Mesh(cageGeo, cageMat);
        rig.add(cageMesh);

        const nodeGeo = new THREE.BufferGeometry();
        nodeGeo.setAttribute("position", cageGeo.getAttribute("position").clone());
        const nodeMat = new THREE.PointsMaterial({
            color: ember,
            size: coarse ? 0.048 : 0.036,
            transparent: true,
            opacity: 0.92,
            sizeAttenuation: true,
        });
        const nodePoints = new THREE.Points(nodeGeo, nodeMat);
        nodePoints.scale.setScalar(1.015);
        rig.add(nodePoints);

        // 3. Dual gyroscopic orbital rings + segmented satellite points
        const ringGeo = new THREE.TorusGeometry(1, 0.007, 8, 220);
        const ringMatA = new THREE.MeshBasicMaterial({ color: ember, transparent: true, opacity: 0.55 });
        const ringMatB = new THREE.MeshBasicMaterial({ color: cyan, transparent: true, opacity: 0.42 });
        const ringA = new THREE.Mesh(ringGeo, ringMatA);
        const ringB = new THREE.Mesh(ringGeo, ringMatB);
        ringA.scale.setScalar(2.05);
        ringB.scale.setScalar(2.58);
        ringA.rotation.set(1.18, 0.34, 0);
        ringB.rotation.set(0.48, 1.15, 0.38);
        rig.add(ringA, ringB);

        const orbitCount = 72;
        const orbitPos = new Float32Array(orbitCount * 3);
        for (let i = 0; i < orbitCount; i++) {
            const theta = (i / orbitCount) * Math.PI * 2;
            orbitPos[i * 3] = Math.cos(theta) * 2.32;
            orbitPos[i * 3 + 1] = Math.sin(theta * 3) * 0.14;
            orbitPos[i * 3 + 2] = Math.sin(theta) * 2.32;
        }
        const orbitGeo = new THREE.BufferGeometry();
        orbitGeo.setAttribute("position", new THREE.BufferAttribute(orbitPos, 3));
        const orbitMat = new THREE.PointsMaterial({
            color: slate,
            size: 0.028,
            transparent: true,
            opacity: 0.7,
            sizeAttenuation: true,
        });
        const orbitDots = new THREE.Points(orbitGeo, orbitMat);
        orbitDots.rotation.set(0.35, 0, -0.25);
        rig.add(orbitDots);

        // 4. Perspective cybernetic horizon wireframe plane
        const gridGeo = new THREE.PlaneGeometry(36, 36, coarse ? 20 : 36, coarse ? 20 : 36);
        const gridMat = new THREE.ShaderMaterial({
            vertexShader: GRID_VERT,
            fragmentShader: GRID_FRAG,
            wireframe: true,
            transparent: true,
            depthWrite: false,
            uniforms: {
                uTime: { value: 0 },
                uScroll: { value: 0 },
                uCyan: { value: cyan },
                uOpacity: { value: 0.14 },
            },
        });
        const gridMesh = new THREE.Mesh(gridGeo, gridMat);
        gridMesh.rotation.x = -Math.PI / 2.25;
        gridMesh.position.set(0, -3.5, -5.5);
        scene.add(gridMesh);

        // 5. Parallax starfield / floating data particles
        const count = coarse ? 260 : 760;
        const pos = new Float32Array(count * 3);
        const seed = new Float32Array(count * 3);
        const size = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 26;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2.5;
            seed[i * 3] = Math.random();
            seed[i * 3 + 1] = Math.random();
            seed[i * 3 + 2] = Math.random();
            size[i] = 0.7 + Math.random() * 1.9;
        }
        const dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        dustGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));
        dustGeo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
        const dustMat = new THREE.ShaderMaterial({
            vertexShader: FIELD_VERT,
            fragmentShader: FIELD_FRAG,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            uniforms: {
                uTime: { value: 0 },
                uScroll: { value: 0 },
                uPR: { value: pr },
                uEmber: { value: ember },
                uCyan: { value: cyan },
            },
        });
        const dust = new THREE.Points(dustGeo, dustMat);
        dust.frustumCulled = false;
        scene.add(dust);

        let secs: { key: SceneKey; top: number }[] = [];
        const measure = () => {
            secs = KEYS.flatMap((key) => {
                const el = document.querySelector(`[data-scene="${key.id}"]`);
                if (!el) return [];
                return [{ key, top: el.getBoundingClientRect().top + window.scrollY }];
            }).sort((a, b) => a.top - b.top);
        };

        const cur: Record<(typeof FIELDS)[number], number> = {
            x: 2.55,
            y: 0.15,
            z: 0.1,
            s: 1.0,
            amp: 0.14,
            dim: 0.92,
            ring: 0.55,
            grid: 0.16,
        };
        const tgt = { ...cur };
        let localProgress = 0;

        const sample = () => {
            if (!secs.length) return;
            const vh = window.innerHeight;
            const y = window.scrollY + vh * 0.5;
            const w = vh * 0.72;
            const out = {} as Record<(typeof FIELDS)[number], number>;
            for (const f of FIELDS) out[f] = secs[0].key[f];
            for (let k = 1; k < secs.length; k++) {
                const t = smooth(clamp((y - (secs[k].top - w)) / (2 * w), 0, 1));
                for (const f of FIELDS) out[f] += (secs[k].key[f] - secs[k - 1].key[f]) * t;
            }
            let idx = 0;
            for (let k = 0; k < secs.length; k++) if (secs[k].top <= y) idx = k;
            const end = secs[idx + 1]?.top ?? document.documentElement.scrollHeight;
            localProgress = clamp((y - secs[idx].top) / Math.max(end - secs[idx].top, 1), 0, 1);

            const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
            const xs = Math.min(1, aspect / 1.55);
            const portrait = aspect < 0.88;
            tgt.x = out.x * xs + (localProgress - 0.5) * 0.7 * xs;
            tgt.y = out.y + (portrait ? 1.15 : 0);
            tgt.z = out.z;
            tgt.s = out.s * (portrait ? 0.74 : 1);
            tgt.amp = out.amp;
            tgt.dim = out.dim * (portrait ? 0.76 : 1);
            tgt.ring = out.ring;
            tgt.grid = out.grid;
        };

        const resize = () => {
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;
            if (!w || !h) return;
            renderer.setSize(w, h, false);
            camera.aspect = w / Math.max(h, 1);
            camera.updateProjectionMatrix();
            measure();
            sample();
            if (reduced || pausedRef.current) draw(0);
        };

        let lastNow = performance.now();
        let time = 0;
        let raf = 0;
        let running = false;
        let frames = 0;
        let acc = 0;

        function draw(dt: number) {
            time += dt;
            sample();
            const isStatic = reduced || pausedRef.current;
            const k = isStatic ? 1 : 1 - Math.exp(-dt * 3.8);
            for (const f of FIELDS) cur[f] += (tgt[f] - cur[f]) * k;

            const vel = clamp(Math.abs(motionState.velocity) / 2600, 0, 1);
            const sy = motionState.scrollY;

            rig.position.set(
                cur.x + motionState.mouseX * 0.28,
                cur.y + motionState.mouseY * 0.2,
                cur.z
            );
            rig.scale.setScalar(cur.s);

            coreMat.uniforms.uTime.value = time;
            coreMat.uniforms.uAmp.value = cur.amp + vel * 0.1;
            coreMat.uniforms.uDim.value = cur.dim;

            cageMesh.rotation.y += dt * (0.14 + vel * 1.1);
            cageMesh.rotation.x = Math.sin(time * 0.24) * 0.18 + motionState.mouseY * 0.22 + sy * 0.00032;
            coreMesh.rotation.y = -cageMesh.rotation.y * 0.65;
            coreMesh.rotation.x = cageMesh.rotation.x * 0.5;
            nodePoints.rotation.copy(cageMesh.rotation);

            ringA.rotation.z = sy * 0.00075 + time * 0.08;
            ringB.rotation.z = -sy * 0.00055 - time * 0.06;
            orbitDots.rotation.y = time * 0.14 + sy * 0.0004;

            ringMatA.opacity = cur.ring;
            ringMatB.opacity = cur.ring * 0.78;
            cageMat.opacity = 0.16 + cur.dim * 0.16;
            nodeMat.opacity = 0.5 + cur.dim * 0.42;

            gridMat.uniforms.uTime.value = time;
            gridMat.uniforms.uScroll.value = sy * 0.0022;
            gridMat.uniforms.uOpacity.value = cur.grid;
            gridMesh.position.y = -3.6 + Math.min(sy * 0.00025, 0.9);

            dustMat.uniforms.uTime.value = time;
            dustMat.uniforms.uScroll.value = sy * 0.0014;

            camera.position.x = motionState.mouseX * 0.38;
            camera.position.y = motionState.mouseY * 0.22;
            camera.lookAt(0, 0, 0);
            renderer.render(scene, camera);
        }

        const loop = (now: number) => {
            if (!running) return;
            const dt = Math.min(Math.max((now - lastNow) / 1000, 0), 0.05);
            lastNow = now;
            draw(dt);

            frames++;
            acc += dt;
            if (acc >= 1.5) {
                const fps = frames / acc;
                if (fps < 40 && pr > 1) {
                    pr = Math.max(1, pr - 0.25);
                    renderer.setPixelRatio(pr);
                    dustMat.uniforms.uPR.value = pr;
                }
                frames = 0;
                acc = 0;
            }
            raf = requestAnimationFrame(loop);
        };

        const start = () => {
            if (running || reduced || pausedRef.current || document.hidden) return;
            running = true;
            lastNow = performance.now();
            raf = requestAnimationFrame(loop);
        };

        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };

        const syncState = () => {
            if (pausedRef.current || document.hidden || reduced) {
                stop();
                draw(0);
            } else {
                start();
            }
        };

        const onScrollFallback = () => {
            if (reduced || pausedRef.current) {
                draw(0);
            }
        };

        resize();
        for (const f of FIELDS) cur[f] = tgt[f];
        draw(0);
        start();

        window.addEventListener("resize", resize);
        window.addEventListener("scroll", onScrollFallback, { passive: true });
        document.addEventListener("visibilitychange", syncState);
        window.addEventListener("futuristic-scene-sync", syncState);
        ScrollTrigger.addEventListener("refresh", measure);

        return () => {
            stop();
            window.removeEventListener("resize", resize);
            window.removeEventListener("scroll", onScrollFallback);
            document.removeEventListener("visibilitychange", syncState);
            window.removeEventListener("futuristic-scene-sync", syncState);
            ScrollTrigger.removeEventListener("refresh", measure);
            coreGeo.dispose();
            coreMat.dispose();
            cageGeo.dispose();
            cageMat.dispose();
            nodeGeo.dispose();
            nodeMat.dispose();
            ringGeo.dispose();
            ringMatA.dispose();
            ringMatB.dispose();
            orbitGeo.dispose();
            orbitMat.dispose();
            gridGeo.dispose();
            gridMat.dispose();
            dustGeo.dispose();
            dustMat.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <div aria-hidden="true" className="tp-webgl-stage">
            <canvas ref={canvasRef} className="tp-webgl-canvas" />
        </div>
    );
}
