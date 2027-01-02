import metal from './chrome.vert?raw'
import studio from './chrome.frag?raw'
import refract from './refract.frag?raw'
import { schedule, cancel, tiers, exposure } from './score'
import vertex from './particles.vert?raw'
import fragment from './particles.frag?raw'

// A demand-driven renderer. The first entrance and each selection settle to a still frame.
export function createEngine(canvas, fail) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: true,
    powerPreference: 'low-power',
  })
  if (!gl) throw Error('WebGL2 unavailable')
  function compile(vertex, fragment) {
    const program = gl.createProgram()
    try {
      for (const [kind, src] of [
        [gl.VERTEX_SHADER, vertex],
        [gl.FRAGMENT_SHADER, fragment],
      ]) {
        const shader = gl.createShader(kind)
        try {
          gl.shaderSource(shader, src)
          gl.compileShader(shader)
          if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
            throw Error(gl.getShaderInfoLog(shader))
          gl.attachShader(program, shader)
        } finally {
          gl.deleteShader(shader)
        }
      }
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS))
        throw Error(gl.getProgramInfoLog(program))
    } catch (error) {
      gl.deleteProgram(program)
      throw error
    }
    return program
  }
  const programs = []
  function shader(v, f) {
    const program = compile(v, f)
    programs.push(program)
    const loc = new Map()
    return (name) => {
      if (!loc.has(name)) loc.set(name, gl.getUniformLocation(program, name))
      return loc.get(name)
    }
  }
  let mesh, dust, post
  try {
    mesh = shader(metal, studio)
    dust = shader(vertex, fragment)
    post = shader(
      `#version 300 es
 out vec2 uv;
 void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`,
      refract,
    )
  } catch (error) {
    programs.forEach((p) => gl.deleteProgram(p))
    throw error
  }
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  let x = 0,
    y = 0,
    z = 0,
    tx = 0,
    ty = 0,
    tz = 0,
    last = 0,
    time = 0,
    prev = 0,
    next = 0,
    target = 0,
    t = 1,
    day = false,
    playing = false,
    disposed = false,
    slow = 0,
    fast = 0,
    adaptive = false,
    quality = 'High',
    scrub = null,
    velocity = 0,
    pulse = 0,
    allocated = 0
  function wake() {
    if (playing && !disposed) schedule(draw)
  }
  function flash() {
    pulse = 1
    wake()
  }
  function draw(now) {
    if (!playing || disposed) return
    const dt = last ? now - last : 16
    last = now
    if (dt > 34 && dt < 500 && ++slow >= 5) {
      adaptive = true
      slow = 0
    }
    fast = dt < 22 ? fast + 1 : 0
    if (fast > 65) {
      adaptive = false
      slow = 0
    }
    const [size, grid, stride] =
      tiers[adaptive && quality !== 'Low' ? 'Balanced' : quality]
    const resolution = Math.min(size, innerWidth < 741 ? 720 : 1600)
    if (canvas.width !== resolution) {
      canvas.width = canvas.height = resolution
      gl.viewport(0, 0, resolution, resolution)
    }
    const delta = Math.min(65, dt)
    time += delta / 1000
    if (scrub != null) {
      prev = Math.floor(scrub)
      next = Math.ceil(scrub)
      t = scrub - prev
    } else {
      if (t === 1 && target !== next) {
        prev = next
        next = target
        t = 0
      }
      t = Math.min(1, t + delta / (target === next ? 910 : 125))
    }
    x += (tx - x) * 0.18
    y += (ty - y) * 0.18
    z += (tz - z) * 0.21
    const tint = exposure(prev + (next - prev) * t)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.enable(gl.DEPTH_TEST)
    gl.disable(gl.BLEND)
    function bind(loc, i) {
      gl.useProgram(programs[i])
      gl.uniform4f(loc('state'), prev, next, t, time)
      gl.uniform3f(loc('camera'), x, y, z)
      gl.uniform3fv(loc('tint'), tint)
      gl.uniform1f(loc('light'), day ? 1 : 0)
    }
    bind(mesh, 0)
    gl.uniform1f(mesh('detail'), stride <= 2 ? 1 : 0)
    gl.uniform1f(mesh('grid'), grid)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, grid * 6 + 2, grid)
    bind(dust, 1)
    gl.enable(gl.BLEND)
    gl.depthMask(false)
    gl.blendFunc(gl.ONE, day ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE)
    gl.uniform1f(dust('pixel'), resolution / 990)
    gl.uniform1f(dust('stride'), stride)
    gl.drawArrays(gl.POINTS, 0, 115200 / stride)
    gl.depthMask(true)
    pulse = Math.max(0, pulse - delta / 550)
    const wave = Math.min(
      1,
      Math.sin(Math.PI * t) * 0.6 +
        Math.abs(velocity) +
        Math.sin(Math.PI * pulse),
    )
    if (wave > 0.01 && stride < 8) {
      if (allocated !== resolution) {
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          resolution,
          resolution,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          null,
        )
        allocated = resolution
      }
      gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, resolution, resolution)
      gl.disable(gl.BLEND)
      gl.disable(gl.DEPTH_TEST)
      gl.useProgram(programs[2])
      gl.uniform1f(post('wave'), wave)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    velocity *= 0.78
    canvas.dataset.ready = 'true'
    if (
      (scrub == null && (t < 1 || target !== next)) ||
      time < 3 ||
      pulse > 0 ||
      Math.abs(x - tx) +
        Math.abs(y - ty) +
        Math.abs(z - tz) +
        Math.abs(velocity) >
        0.002
    )
      wake()
    else last = 0
  }
  canvas.addEventListener('webglcontextlost', fail)
  canvas.addEventListener('refract', flash)
  return {
    update(index, light, tier, visible) {
      target = index
      day = light
      playing = visible
      if (quality !== tier) {
        adaptive = false
        slow = fast = 0
      }
      quality = tier
      if (!visible) {
        cancel(draw)
        last = 0
      }
      wake()
    },
    move(a, b) {
      tx = a
      ty = b
      wake()
    },
    scroll(value, position = null) {
      velocity = Math.min(0.49, Math.abs(value - tz) * 4)
      tz = value
      scrub = position
      wake()
    },
    dispose() {
      disposed = true
      cancel(draw)
      canvas.removeEventListener('webglcontextlost', fail)
      canvas.removeEventListener('refract', flash)
      gl.useProgram(null)
      gl.deleteTexture(texture)
      programs.forEach((p) => gl.deleteProgram(p))
    },
  }
}
