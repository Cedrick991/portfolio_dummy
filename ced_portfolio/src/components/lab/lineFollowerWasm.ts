// Loads the line-follower simulator, written in Rust and compiled to WebAssembly.
// Source: wasm/line-follower/src/lib.rs. Build with `npm run build:wasm`.
export interface LineFollower {
  memory: WebAssembly.Memory
  init(): void
  set_gains(kp: number, ki: number, kd: number, speed: number): void
  step(dt: number): void
  reset(): void
  track_ptr(): number
  track_len(): number
  sensor_count(): number
  robot_x(): number
  robot_y(): number
  robot_heading(): number
  line_error(): number
  sensor_mask(): number
  is_lost(): number
  lap_time(): number
  last_lap(): number
  best_lap(): number
  laps(): number
  off_track_count(): number
  lap_progress(): number
}

let pending: Promise<LineFollower> | null = null

export function loadLineFollower(): Promise<LineFollower> {
  if (pending) return pending
  const url = `${import.meta.env.BASE_URL}wasm/line_follower.wasm`
  pending = (async () => {
    let instance: WebAssembly.Instance
    if ('instantiateStreaming' in WebAssembly) {
      try {
        instance = (await WebAssembly.instantiateStreaming(fetch(url), {})).instance
        return finish(instance)
      } catch {
        // Some servers send the wrong content type; fall back to bytes.
      }
    }
    const bytes = await (await fetch(url)).arrayBuffer()
    instance = (await WebAssembly.instantiate(bytes, {})).instance
    return finish(instance)
  })()
  pending.catch(() => (pending = null))
  return pending
}

function finish(instance: WebAssembly.Instance): LineFollower {
  const sim = instance.exports as unknown as LineFollower
  sim.init()
  return sim
}

/** The track's points, copied out of WebAssembly memory as [x0, y0, x1, y1, ...]. */
export function readTrack(sim: LineFollower): Float32Array {
  const n = sim.track_len()
  return new Float32Array(sim.memory.buffer, sim.track_ptr(), n * 2).slice()
}
