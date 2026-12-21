"use client"

/*
 * Mirage: a minimal desert oasis at sundown (mesas, palms around a blue pool, a cactus) where the
 * setting sun is the web itself: a slowly turning wireframe globe. Hot air makes them shimmer, and a squashed, wavering upside-down reflection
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

function drawScene(ctx: CanvasRenderingContext2D, w: number, h: number, horizon: number, rot = 0) {
  ctx.clearRect(0, 0, w, h)
  const gy = h * (1 - horizon) // canvas y of the horizon (canvas y grows downward)
  const u = Math.min(w, h)
  const X = (f: number) => w * f
  const Y = (f: number) => gy - u * f // height above the horizon

  // the setting "sun" is the web: a wireframe globe that turns slowly
  const sx = X(0.6)
  const sy = Y(0.17)
  const sr = u * 0.23
  const glow = ctx.createRadialGradient(sx, sy, sr * 0.9, sx, sy, sr * 1.35)
  glow.addColorStop(0, "rgba(255,255,255,0.35)")
  glow.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(sx, sy, sr * 1.35, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = "rgba(255,255,255,0.93)"
  ctx.beginPath()
  ctx.arc(sx, sy, sr, 0, Math.PI * 2)
  ctx.fill()
  ctx.save()
  ctx.beginPath()
  ctx.arc(sx, sy, sr, 0, Math.PI * 2)
  ctx.clip()
  ctx.strokeStyle = "rgba(255,49,49,0.9)" // the sky's red runs through the globe
  ctx.lineWidth = Math.max(1, u * 0.005)
  // parallels (seen from the equator they are straight lines)
  for (const lat of [-60, -30, 0, 30, 60]) {
    const y = sy + sr * Math.sin((lat * Math.PI) / 180)
    ctx.beginPath()
    ctx.moveTo(sx - sr, y)
    ctx.lineTo(sx + sr, y)
    ctx.stroke()
  }
  // meridians every 30°, front half only, turning with `rot`
  for (let k = 0; k < 12; k++) {
    const lon = (k * Math.PI) / 6 + rot
    if (Math.cos(lon) <= 0) continue
    const rx = sr * Math.abs(Math.sin(lon))
    ctx.beginPath()
    if (Math.sin(lon) >= 0) ctx.ellipse(sx, sy, Math.max(rx, 0.5), sr, 0, -Math.PI / 2, Math.PI / 2)
    else ctx.ellipse(sx, sy, Math.max(rx, 0.5), sr, 0, Math.PI / 2, (3 * Math.PI) / 2)
    ctx.stroke()
  }
  ctx.restore()
  ctx.lineWidth = Math.max(1, u * 0.006)
  ctx.beginPath()
  ctx.arc(sx, sy, sr, 0, Math.PI * 2)
  ctx.stroke()

  // flat-topped mesas: far layer pale, near layer deep red
  const mesa = (pts: [number, number][], color: string) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(X(pts[0][0]), gy)
    for (const [x, y] of pts) ctx.lineTo(X(x), Y(y))
    ctx.lineTo(X(pts[pts.length - 1][0]), gy)
    ctx.closePath()
    ctx.fill()
  }
  mesa([[0.02, 0], [0.07, 0.13], [0.2, 0.135], [0.25, 0.06], [0.33, 0.06], [0.36, 0]], "rgba(150,10,22,0.45)")
  mesa([[0.68, 0], [0.73, 0.1], [0.86, 0.1], [0.89, 0.17], [0.95, 0.17], [1.0, 0]], "rgba(150,10,22,0.45)")
  mesa([[0.12, 0], [0.16, 0.075], [0.27, 0.075], [0.31, 0]], "rgba(120,0,14,0.8)")
  mesa([[0.78, 0], [0.81, 0.05], [0.9, 0.05], [0.94, 0]], "rgba(120,0,14,0.8)")

  // the oasis pool (logo blue), a thin lens on the horizon
  ctx.fillStyle = "#38B6FF"
  ctx.beginPath()
  ctx.ellipse(X(0.5), gy + 1, u * 0.13, u * 0.012, 0, Math.PI, 0)
  ctx.fill()

  // palms
  ctx.fillStyle = "#000"
  ctx.strokeStyle = "#000"
  ctx.lineCap = "round"
  const palm = (bx: number, height: number, lean: number, scale: number) => {
    const x0 = X(bx)
    const top = { x: x0 + u * lean, y: Y(height) }
    ctx.lineWidth = u * 0.011 * scale
    ctx.beginPath()
    ctx.moveTo(x0, gy)
    ctx.quadraticCurveTo(x0 + u * lean * 0.15, gy - u * height * 0.55, top.x, top.y)
    ctx.stroke()
    // fronds: curved leaves arching outward and down
    const L = u * 0.085 * scale
    for (const [ang, len, droop] of [
      [-2.9, 1, 0.55], [-2.35, 0.85, 0.35], [-1.6, 0.6, 0.1], [-0.8, 0.85, 0.35], [-0.25, 1, 0.55], [-3.4, 0.7, 0.6], [0.2, 0.7, 0.6],
    ] as [number, number, number][]) {
      const ex = top.x + Math.cos(ang) * L * len
      const ey = top.y + Math.sin(ang) * L * len * 0.6 + L * droop
      const cx = top.x + Math.cos(ang) * L * len * 0.5
      const cy = top.y + Math.sin(ang) * L * len * 0.9 - L * 0.12
      ctx.beginPath()
      ctx.moveTo(top.x, top.y)
      ctx.quadraticCurveTo(cx, cy - L * 0.07, ex, ey)
      ctx.quadraticCurveTo(cx, cy + L * 0.05, top.x, top.y + L * 0.03)
      ctx.fill()
    }
  }
  palm(0.41, 0.22, -0.035, 1)
  palm(0.455, 0.15, 0.02, 0.8)
  palm(0.585, 0.19, 0.04, 0.92)

  // one saguaro on the right
  const cx = X(0.73)
  const cw = u * 0.022
  ctx.lineWidth = cw
  ctx.beginPath()
  ctx.moveTo(cx, gy)
  ctx.lineTo(cx, Y(0.16))
  ctx.stroke()
  ctx.lineWidth = cw * 0.75
  ctx.beginPath()
  ctx.moveTo(cx, Y(0.06))
  ctx.lineTo(cx - u * 0.035, Y(0.06))
  ctx.lineTo(cx - u * 0.035, Y(0.115))
  ctx.moveTo(cx, Y(0.085))
  ctx.lineTo(cx + u * 0.03, Y(0.085))
  ctx.lineTo(cx + u * 0.03, Y(0.13))
  ctx.stroke()

  // ground line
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
    let tick = 0
    const frame = (now: number) => {
      if (!reduce && tick++ % 2 === 0) {
        drawScene(sctx, w, h, HORIZON, ((now - start) / 1000) * 0.22)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scene)
      }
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
