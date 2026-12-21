"use client"

/*
 * Mirage: a small distant skyline (the AIBC mark is one of its towers) and a big pale sun on a
 * horizon. Hot air makes them shimmer, and a squashed, wavering upside-down reflection
 * appears below the horizon, the way a desert mirage does.
 *
 * The scene is drawn once into a 2D canvas, then a small WebGL shader distorts it every frame.
 * Transparent output, so the section colour shows through. Stops when off screen or when the
 * tab is hidden; one still frame for people who prefer reduced motion; the 2D scene alone if
 * WebGL is missing.
 */

import { useEffect, useRef } from "react"

const VERT = `attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`

const FRAG = `precision mediump float;
varying vec2 uv;
uniform sampler2D tex;
uniform float t;
uniform float horizon;
uniform vec2 heat; // pointer x (0..1), extra heat (0..1)

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return n(p)*.6+n(p*2.1+3.7)*.3+n(p*4.3+9.1)*.1;}

void main(){
  vec2 q=uv;
  float d=abs(q.y-horizon);
  // heat rises: thin horizontal layers drift upward, strongest near the ground
  float near=exp(-d*9.);
  float local=1.+heat.y*.8*exp(-abs(q.x-heat.x)*6.);
  float wave=fbm(vec2(q.x*2.5,q.y*28.-t*1.4))-.5;
  float wave2=fbm(vec2(q.x*5.+t*.2,q.y*55.-t*2.4))-.5;
  float amp=(.0012+.022*near)*local;
  vec2 s=q+vec2(wave*amp+wave2*amp*.45,wave2*amp*.25);

  vec4 c;
  if(q.y>=horizon){
    c=texture2D(tex,s);
  }else{
    // reflection: mirrored about the horizon, squashed, wobbling more and fading with depth
    float depth=(horizon-q.y);
    vec2 r=vec2(s.x+wave*amp*1.6,horizon+depth*1.7+wave2*.012);
    c=texture2D(tex,r);
    float fade=clamp(1.-depth*4.2,0.,1.);
    // broken into shimmering bands like hot air
    float bands=.55+.45*smoothstep(.25,.75,fbm(vec2(q.x*2.,q.y*60.+t*1.2)));
    c*=.62*fade*bands;
  }
  gl_FragColor=c; // premultiplied
}`

function drawScene(ctx: CanvasRenderingContext2D, w: number, h: number, horizon: number) {
  ctx.clearRect(0, 0, w, h)
  const gy = h * (1 - horizon) // canvas y of the horizon (canvas y grows downward)
  const u = Math.min(w, h)

  // big pale sun, low on the horizon
  const sx = w * 0.56
  const sy = gy - u * 0.2
  const sr = u * 0.3
  const g = ctx.createRadialGradient(sx, sy, sr * 0.2, sx, sy, sr)
  g.addColorStop(0, "rgba(255,255,255,0.95)")
  g.addColorStop(0.75, "rgba(255,255,255,0.8)")
  g.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(sx, sy, sr, 0, Math.PI * 2)
  ctx.fill()

  // a small, distant skyline of slim towers; the AIBC mark (76 × 170, blue stripe) is one of them
  const towers: [number, number, number][] = [
    // x (share of width), height (share of u), width (share of u)
    [0.2, 0.1, 0.035],
    [0.25, 0.16, 0.03],
    [0.3, 0.08, 0.05],
    [0.47, 0.13, 0.04],
    [0.52, 0.07, 0.06],
    [0.66, 0.11, 0.035],
    [0.71, 0.18, 0.028],
    [0.76, 0.09, 0.045],
  ]
  ctx.fillStyle = "#000"
  for (const [x, th, tw] of towers) ctx.fillRect(w * x, gy - u * th, u * tw, u * th)

  const mh = u * 0.24
  const mw = (mh * 76) / 170
  const mx = w * 0.385
  ctx.fillStyle = "#000"
  ctx.fillRect(mx, gy - mh, mw, mh)
  ctx.fillStyle = "#38B6FF"
  ctx.fillRect(mx + (mw * 26) / 76, gy - mh + (mh * 30) / 170, (mw * 24) / 76, (mh * 110) / 170)

  // horizon line
  ctx.fillStyle = "rgba(0,0,0,0.85)"
  ctx.fillRect(0, gy - 1, w, 2)
}

export function Mirage({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const HORIZON = 0.34 // from the bottom
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const scene = document.createElement("canvas")
    const sctx = scene.getContext("2d")!
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false })

    let w = 0
    let h = 0
    const size = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = Math.max(1, Math.round(r.width * dpr))
      h = Math.max(1, Math.round(r.height * dpr))
      canvas.width = scene.width = w
      canvas.height = scene.height = h
      drawScene(sctx, w, h, HORIZON)
    }

    // No WebGL: show the still scene
    if (!gl) {
      size()
      const c2 = canvas.getContext("2d")
      c2?.drawImage(scene, 0, 0)
      return
    }

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, "p")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v)
    const uT = gl.getUniformLocation(prog, "t")
    const uH = gl.getUniformLocation(prog, "horizon")
    const uHeat = gl.getUniformLocation(prog, "heat")
    gl.uniform1i(gl.getUniformLocation(prog, "tex"), 0)
    gl.uniform1f(uH, HORIZON)

    const upload = () => {
      size()
      gl.viewport(0, 0, w, h)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scene)
    }
    upload()

    // pointer warms the air locally (eased)
    let px = 0.5
    let heat = 0
    let targetX = 0.5
    let targetHeat = 0
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      targetX = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
      targetHeat = e.clientY > r.top && e.clientY < r.bottom ? 1 : 0.3
    }
    const onLeave = () => (targetHeat = 0)

    let raf = 0
    let visible = true
    const start = performance.now()
    const frame = (now: number) => {
      px += (targetX - px) * 0.05
      heat += (targetHeat - heat) * 0.04
      gl.uniform1f(uT, (now - start) / 1000)
      gl.uniform2f(uHeat, px, heat)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(frame)
      else raf = 0
    }
    const play = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) play()
    })
    io.observe(canvas)
    const onVis = () => !document.hidden && visible && play()
    document.addEventListener("visibilitychange", onVis)
    const ro = new ResizeObserver(() => {
      upload()
      play()
    })
    ro.observe(canvas)
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true })
      document.documentElement.addEventListener("pointerleave", onLeave)
    }
    play()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    }
  }, [])

  return <canvas ref={ref} className={`c-mirage ${className}`} aria-hidden="true" />
}
