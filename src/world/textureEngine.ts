import * as THREE from 'three'

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return [canvas, canvas.getContext('2d')!]
}

/**
 * Island ground diffuse + subtle hex-slate grain & glowing circuit traces
 */
export function createGroundTextures(): {
  map: THREE.CanvasTexture
  bumpMap: THREE.CanvasTexture
  emissiveMap: THREE.CanvasTexture
} {
  const size = 512
  const [albedoCanvas, aCtx] = makeCanvas(size, size)
  const [bumpCanvas, bCtx] = makeCanvas(size, size)
  const [emissiveCanvas, eCtx] = makeCanvas(size, size)

  // Procedural basalt rock grain using fast pixel buffer
  const aImg = aCtx.createImageData(size, size)
  const bImg = bCtx.createImageData(size, size)
  const aData = aImg.data
  const bData = bImg.data

  for (let i = 0; i < aData.length; i += 4) {
    const n = (Math.random() * 22) | 0
    const fine = (Math.random() * 14) | 0
    aData[i] = 16 + n
    aData[i + 1] = 24 + n + 4
    aData[i + 2] = 44 + n + 10
    aData[i + 3] = 255

    const bh = 110 + n * 4 + fine
    bData[i] = bh
    bData[i + 1] = bh
    bData[i + 2] = bh
    bData[i + 3] = 255
  }
  aCtx.putImageData(aImg, 0, 0)
  bCtx.putImageData(bImg, 0, 0)

  // Subtle architectural tile seams in albedo & bump
  aCtx.strokeStyle = 'rgba(148, 163, 184, 0.08)'
  aCtx.lineWidth = 1
  bCtx.strokeStyle = 'rgb(70, 70, 70)'
  bCtx.lineWidth = 2

  const step = 64
  for (let x = 0; x <= size; x += step) {
    aCtx.beginPath()
    aCtx.moveTo(x, 0)
    aCtx.lineTo(x, size)
    aCtx.stroke()
    bCtx.beginPath()
    bCtx.moveTo(x, 0)
    bCtx.lineTo(x, size)
    bCtx.stroke()
  }
  for (let y = 0; y <= size; y += step) {
    aCtx.beginPath()
    aCtx.moveTo(0, y)
    aCtx.lineTo(size, y)
    aCtx.stroke()
    bCtx.beginPath()
    bCtx.moveTo(0, y)
    bCtx.lineTo(size, y)
    bCtx.stroke()
  }

  // Emissive cybernetic circuit veins (dark background + glowing nodes)
  eCtx.fillStyle = '#000000'
  eCtx.fillRect(0, 0, size, size)
  eCtx.strokeStyle = '#0ea5e9'
  eCtx.lineWidth = 1.5
  eCtx.globalAlpha = 0.45

  for (let i = 0; i < 14; i++) {
    let cx = Math.floor(Math.random() * 8) * step
    let cy = Math.floor(Math.random() * 8) * step
    eCtx.beginPath()
    eCtx.moveTo(cx, cy)
    for (let j = 0; j < 4; j++) {
      if (j % 2 === 0) cx += ((Math.random() > 0.5 ? 1 : -1) * (1 + ((Math.random() * 2) | 0))) * step
      else cy += ((Math.random() > 0.5 ? 1 : -1) * (1 + ((Math.random() * 2) | 0))) * step
      eCtx.lineTo(cx, cy)
    }
    eCtx.stroke()
    eCtx.fillStyle = '#38bdf8'
    eCtx.beginPath()
    eCtx.arc(cx, cy, 3, 0, Math.PI * 2)
    eCtx.fill()
  }

  const configure = (canvas: HTMLCanvasElement, isColor: boolean) => {
    const tex = new THREE.CanvasTexture(canvas)
    tex.wrapS = THREE.RepeatWrapping
    tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(10, 10)
    tex.anisotropy = 4
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }

  return {
    map: configure(albedoCanvas, true),
    bumpMap: configure(bumpCanvas, false),
    emissiveMap: configure(emissiveCanvas, true),
  }
}

/**
 * Futuristic highway texture with brushed asphalt grain, side safety stripes & chevron markings
 */
export function createRoadAsphaltTexture(): THREE.CanvasTexture {
  const width = 256
  const height = 512
  const [canvas, ctx] = makeCanvas(width, height)

  const imgData = ctx.createImageData(width, height)
  const data = imgData.data
  for (let i = 0; i < data.length; i += 4) {
    const v = (Math.random() * 18) | 0
    data[i] = 11 + v
    data[i + 1] = 15 + v
    data[i + 2] = 28 + v + 4
    data[i + 3] = 255
  }
  ctx.putImageData(imgData, 0, 0)

  // Subtle metallic lane shoulders
  ctx.fillStyle = 'rgba(148, 163, 184, 0.35)'
  ctx.fillRect(16, 0, 5, height)
  ctx.fillRect(width - 21, 0, 5, height)

  // Inner dashed lane lines
  ctx.fillStyle = 'rgba(56, 189, 248, 0.32)'
  for (let y = 16; y < height; y += 64) {
    ctx.fillRect(62, y, 3, 32)
    ctx.fillRect(width - 65, y, 3, 32)
  }

  // Soft center glow spine
  const grad = ctx.createLinearGradient(width / 2 - 22, 0, width / 2 + 22, 0)
  grad.addColorStop(0, 'rgba(0, 212, 255, 0)')
  grad.addColorStop(0.5, 'rgba(0, 212, 255, 0.25)')
  grad.addColorStop(1, 'rgba(0, 212, 255, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(width / 2 - 22, 0, 44, height)

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1, 5)
  texture.anisotropy = 4
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/**
 * Sleek dark obsidian cyber-compass plaza inlay texture (replaces flat bright blue circle)
 */
export function createPlazaCompassTexture(): THREE.CanvasTexture {
  const size = 512
  const [canvas, ctx] = makeCanvas(size, size)
  const cx = size / 2
  const cy = size / 2

  // Deep obsidian metallic gradient
  const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, size / 2)
  bg.addColorStop(0, '#0a1935')
  bg.addColorStop(0.55, '#070f24')
  bg.addColorStop(1, '#040816')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, size, size)

  // Concentric technical rings
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.45)'
  ctx.lineWidth = 2
  ;[70, 130, 195, 232].forEach((r, idx) => {
    ctx.beginPath()
    ctx.setLineDash(idx % 2 === 1 ? [10, 8] : [])
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.stroke()
  })
  ctx.setLineDash([])

  // Compass degree ticks around outer perimeter
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)'
  for (let deg = 0; deg < 360; deg += 10) {
    const rad = (deg * Math.PI) / 180
    const inner = deg % 30 === 0 ? 206 : 218
    const outer = 230
    ctx.lineWidth = deg % 30 === 0 ? 2.5 : 1
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner)
    ctx.lineTo(cx + Math.cos(rad) * outer, cy + Math.sin(rad) * outer)
    ctx.stroke()
  }

  // Cardinal axis crosshairs
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.25)'
  ctx.lineWidth = 1.5
  for (let a = 0; a < 4; a++) {
    const rad = (a * Math.PI) / 2
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(rad) * 45, cy + Math.sin(rad) * 45)
    ctx.lineTo(cx + Math.cos(rad) * 232, cy + Math.sin(rad) * 232)
    ctx.stroke()
  }

  // Center octagonal cyber emblem
  ctx.strokeStyle = '#38bdf8'
  ctx.lineWidth = 2.5
  ctx.beginPath()
  for (let i = 0; i <= 8; i++) {
    const rad = (i * Math.PI) / 4
    const px = cx + Math.cos(rad) * 44
    const py = cy + Math.sin(rad) * 44
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.stroke()

  ctx.fillStyle = 'rgba(56, 189, 248, 0.85)'
  ctx.font = 'bold 28px monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('RS', cx, cy + 1)

  const tex = new THREE.CanvasTexture(canvas)
  tex.anisotropy = 4
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Architectural glass curtain-wall + lit window facade textures for futuristic buildings
 */
export function createBuildingFacadeTextures(accentHex = '#00d4ff'): {
  map: THREE.CanvasTexture
  emissiveMap: THREE.CanvasTexture
} {
  const w = 256
  const h = 256
  const [albedoCanvas, aCtx] = makeCanvas(w, h)
  const [emissiveCanvas, eCtx] = makeCanvas(w, h)

  aCtx.fillStyle = '#0a1224'
  aCtx.fillRect(0, 0, w, h)
  eCtx.fillStyle = '#000000'
  eCtx.fillRect(0, 0, w, h)

  const cols = 8
  const rows = 8
  const cellW = w / cols
  const cellH = h / rows

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cellW + 4
      const y = r * cellH + 5
      const ww = cellW - 8
      const wh = cellH - 10

      // Dark tinted glass pane in albedo
      aCtx.fillStyle = '#111d38'
      aCtx.fillRect(x, y, ww, wh)

      // Subtle reflective highlight band across top of pane
      aCtx.fillStyle = 'rgba(148, 163, 184, 0.14)'
      aCtx.fillRect(x, y, ww, wh * 0.35)

      // Emissive illuminated office/lab windows (selective pattern)
      const litSeed = Math.sin(r * 12.9898 + c * 78.233) * 43758.5453
      const frac = litSeed - Math.floor(litSeed)
      if (frac > 0.38) {
        eCtx.fillStyle = accentHex
        eCtx.globalAlpha = frac > 0.78 ? 0.85 : 0.35
        eCtx.fillRect(x + 1, y + 1, ww - 2, wh - 2)
      }
    }
  }
  eCtx.globalAlpha = 1

  // Horizontal floor spandrel bands
  aCtx.fillStyle = '#050914'
  for (let r = 0; r <= rows; r++) {
    aCtx.fillRect(0, r * cellH - 2, w, 4)
  }

  const setup = (canvas: HTMLCanvasElement) => {
    const tex = new THREE.CanvasTexture(canvas)
    tex.wrapS = THREE.RepeatWrapping
    tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(2, 2)
    tex.anisotropy = 4
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }

  return {
    map: setup(albedoCanvas),
    emissiveMap: setup(emissiveCanvas),
  }
}

/**
 * Soft radial gradient texture for zero-cost fake ground light pools / halos
 */
export function createRadialGlowTexture(): THREE.CanvasTexture {
  const size = 128
  const [canvas, ctx] = makeCanvas(size, size)
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
  grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.38)')
  grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.1)')
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}
