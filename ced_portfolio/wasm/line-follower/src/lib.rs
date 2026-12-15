//! A small line-follower robot simulation, written in Rust and compiled to
//! WebAssembly for the portfolio. It mirrors how my competition robots work:
//! a differential-drive chassis, a bar of IR sensors ahead of the wheels and
//! a PID loop that turns the line position into a steering correction.
//!
//! The page talks to it through plain exported functions, so no bindings
//! crate is needed and the .wasm stays a few kilobytes.

use std::f32::consts::PI;
use std::sync::Mutex;

const TRACK_POINTS: usize = 720;
const SENSORS: usize = 8;
const SENSOR_PITCH: f32 = 0.012; // metres between sensors
const SENSOR_AHEAD: f32 = 0.07; // sensor bar distance ahead of the axle
const WHEEL_BASE: f32 = 0.10;
const LINE_HALF_WIDTH: f32 = 0.009;
const MOTOR_LAG: f32 = 0.07; // seconds for a wheel to reach a new speed
const D_FILTER: f32 = 0.012; // low-pass on the derivative term, seconds

struct Sim {
    track: Vec<f32>, // x0, y0, x1, y1, ...
    length: f32,
    x: f32,
    y: f32,
    heading: f32,
    idx: usize, // nearest track point to the sensor bar, tracked over time
    kp: f32,
    ki: f32,
    kd: f32,
    speed: f32,
    integral: f32,
    last_error: f32,
    d_filtered: f32,
    left: f32,
    right: f32,
    error: f32,
    sensors: u32, // bit mask of sensors that see the line
    lost: bool,
    distance: f32, // along the track since the lap started
    lap_time: f32,
    last_lap: f32,
    best_lap: f32,
    laps: u32,
    off_track: u32,
}

static SIM: Mutex<Option<Sim>> = Mutex::new(None);

/// A figure-eight with a tighter loop on one side, like a practice track.
fn track_point(t: f32) -> (f32, f32) {
    let x = 0.95 * t.sin() + 0.06 * (3.0 * t).sin();
    let y = 0.48 * (2.0 * t).sin() * (1.0 - 0.18 * t.cos());
    (x, y)
}

fn build_track() -> (Vec<f32>, f32) {
    let mut pts = Vec::with_capacity(TRACK_POINTS * 2);
    let mut length = 0.0;
    let mut prev = track_point(0.0);
    for i in 0..TRACK_POINTS {
        let t = i as f32 / TRACK_POINTS as f32 * 2.0 * PI;
        let p = track_point(t);
        if i > 0 {
            length += ((p.0 - prev.0).powi(2) + (p.1 - prev.1).powi(2)).sqrt();
        }
        pts.push(p.0);
        pts.push(p.1);
        prev = p;
    }
    (pts, length)
}

impl Sim {
    fn new() -> Self {
        let (track, length) = build_track();
        let mut sim = Sim {
            track,
            length,
            x: 0.0,
            y: 0.0,
            heading: 0.0,
            idx: 0,
            kp: 0.0,
            ki: 0.0,
            kd: 0.0,
            speed: 0.0,
            integral: 0.0,
            last_error: 0.0,
            d_filtered: 0.0,
            left: 0.0,
            right: 0.0,
            error: 0.0,
            sensors: 0,
            lost: false,
            distance: 0.0,
            lap_time: 0.0,
            last_lap: 0.0,
            best_lap: 0.0,
            laps: 0,
            off_track: 0,
        };
        sim.set_gains(28.0, 0.0, 1.4, 0.8);
        sim.reset();
        sim
    }

    fn point(&self, i: usize) -> (f32, f32) {
        let i = i % TRACK_POINTS;
        (self.track[i * 2], self.track[i * 2 + 1])
    }

    fn set_gains(&mut self, kp: f32, ki: f32, kd: f32, speed: f32) {
        self.kp = kp;
        self.ki = ki;
        self.kd = kd;
        self.speed = speed;
    }

    fn reset(&mut self) {
        let (x0, y0) = self.point(0);
        let (x1, y1) = self.point(1);
        self.heading = (y1 - y0).atan2(x1 - x0);
        // Start with the axle a little behind the line start.
        self.x = x0 - SENSOR_AHEAD * self.heading.cos();
        self.y = y0 - SENSOR_AHEAD * self.heading.sin();
        self.idx = 0;
        self.integral = 0.0;
        self.last_error = 0.0;
        self.d_filtered = 0.0;
        self.left = self.speed;
        self.right = self.speed;
        self.error = 0.0;
        self.distance = 0.0;
        self.lap_time = 0.0;
        self.last_lap = 0.0;
        self.best_lap = 0.0;
        self.laps = 0;
        self.off_track = 0;
        self.lost = false;
    }

    /// Signed lateral offset of the sensor bar centre from the line,
    /// searching only near the last match so crossings stay on the right branch.
    fn line_offset(&mut self) -> f32 {
        let sx = self.x + SENSOR_AHEAD * self.heading.cos();
        let sy = self.y + SENSOR_AHEAD * self.heading.sin();
        let mut best = self.idx;
        let mut best_d = f32::MAX;
        for k in 0..60 {
            let i = (self.idx + TRACK_POINTS - 10 + k) % TRACK_POINTS;
            let (px, py) = self.point(i);
            let d = (px - sx).powi(2) + (py - sy).powi(2);
            if d < best_d {
                best_d = d;
                best = i;
            }
        }
        let step = (best + TRACK_POINTS - self.idx) % TRACK_POINTS;
        if step < TRACK_POINTS / 2 {
            self.distance += step as f32 * self.length / TRACK_POINTS as f32;
        }
        if best < self.idx && self.idx - best > TRACK_POINTS / 2 {
            self.finish_lap();
        }
        self.idx = best;
        let (px, py) = self.point(best);
        // Positive when the line is to the robot's left.
        let nx = -self.heading.sin();
        let ny = self.heading.cos();
        (px - sx) * nx + (py - sy) * ny
    }

    fn finish_lap(&mut self) {
        self.laps += 1;
        self.last_lap = self.lap_time;
        if self.best_lap == 0.0 || self.lap_time < self.best_lap {
            self.best_lap = self.lap_time;
        }
        self.lap_time = 0.0;
        self.distance = 0.0;
    }

    /// What the IR bar reads: which sensors sit over the line, and the
    /// weighted position the firmware would compute from them.
    fn read_sensors(&mut self, offset: f32) -> Option<f32> {
        let mut mask = 0u32;
        let mut sum = 0.0;
        let mut count = 0.0;
        for s in 0..SENSORS {
            let pos = (s as f32 - (SENSORS as f32 - 1.0) / 2.0) * SENSOR_PITCH;
            if (pos - offset).abs() <= LINE_HALF_WIDTH {
                mask |= 1 << s;
                sum += pos;
                count += 1.0;
            }
        }
        self.sensors = mask;
        if count > 0.0 { Some(sum / count) } else { None }
    }

    fn step(&mut self, dt: f32) {
        let offset = self.line_offset();
        let reading = self.read_sensors(offset);
        // Like the real firmware: if the line is lost, steer hard toward
        // the side it was last seen on.
        let error = match reading {
            Some(e) => {
                self.lost = false;
                e
            }
            None => {
                if !self.lost {
                    self.off_track += 1;
                }
                self.lost = true;
                let edge = (SENSORS as f32 / 2.0) * SENSOR_PITCH;
                if self.last_error >= 0.0 { edge } else { -edge }
            }
        };
        self.integral = (self.integral + error * dt).clamp(-0.05, 0.05);
        let raw_d = (error - self.last_error) / dt;
        let a = dt / (D_FILTER + dt);
        self.d_filtered += a * (raw_d - self.d_filtered);
        self.last_error = error;
        self.error = error;
        let correction = self.kp * error + self.ki * self.integral + self.kd * self.d_filtered;
        let left_cmd = (self.speed - correction).clamp(-0.4, 2.0);
        let right_cmd = (self.speed + correction).clamp(-0.4, 2.0);
        // Motors do not change speed instantly.
        let m = dt / (MOTOR_LAG + dt);
        self.left += m * (left_cmd - self.left);
        self.right += m * (right_cmd - self.right);
        let v = (self.left + self.right) / 2.0;
        let w = (self.right - self.left) / WHEEL_BASE;
        self.heading += w * dt;
        self.x += v * self.heading.cos() * dt;
        self.y += v * self.heading.sin() * dt;
        self.lap_time += dt;
    }
}

fn with_sim<T>(f: impl FnOnce(&mut Sim) -> T) -> T {
    let mut guard = SIM.lock().unwrap();
    let sim = guard.get_or_insert_with(Sim::new);
    f(sim)
}

#[no_mangle]
pub extern "C" fn init() {
    with_sim(|s| s.reset());
}

#[no_mangle]
pub extern "C" fn set_gains(kp: f32, ki: f32, kd: f32, speed: f32) {
    with_sim(|s| s.set_gains(kp, ki, kd, speed));
}

/// Advance the simulation by `dt` seconds in small fixed steps.
#[no_mangle]
pub extern "C" fn step(dt: f32) {
    // A zero, negative or NaN step would break the physics; skip it.
    if !(dt > 0.0) {
        return;
    }
    let dt = dt.min(0.1);
    with_sim(|s| {
        let n = (dt / 0.002).ceil().max(1.0) as u32;
        let h = dt / n as f32;
        for _ in 0..n {
            s.step(h);
        }
    });
}

#[no_mangle]
pub extern "C" fn reset() {
    with_sim(|s| s.reset());
}

#[no_mangle]
pub extern "C" fn track_ptr() -> *const f32 {
    with_sim(|s| s.track.as_ptr())
}

#[no_mangle]
pub extern "C" fn track_len() -> u32 {
    TRACK_POINTS as u32
}

#[no_mangle]
pub extern "C" fn sensor_count() -> u32 {
    SENSORS as u32
}

#[no_mangle]
pub extern "C" fn robot_x() -> f32 { with_sim(|s| s.x) }
#[no_mangle]
pub extern "C" fn robot_y() -> f32 { with_sim(|s| s.y) }
#[no_mangle]
pub extern "C" fn robot_heading() -> f32 { with_sim(|s| s.heading) }
#[no_mangle]
pub extern "C" fn line_error() -> f32 { with_sim(|s| s.error) }
#[no_mangle]
pub extern "C" fn sensor_mask() -> u32 { with_sim(|s| s.sensors) }
#[no_mangle]
pub extern "C" fn is_lost() -> u32 { with_sim(|s| s.lost as u32) }
#[no_mangle]
pub extern "C" fn lap_time() -> f32 { with_sim(|s| s.lap_time) }
#[no_mangle]
pub extern "C" fn last_lap() -> f32 { with_sim(|s| s.last_lap) }
#[no_mangle]
pub extern "C" fn best_lap() -> f32 { with_sim(|s| s.best_lap) }
#[no_mangle]
pub extern "C" fn laps() -> u32 { with_sim(|s| s.laps) }
#[no_mangle]
pub extern "C" fn off_track_count() -> u32 { with_sim(|s| s.off_track) }
#[no_mangle]
pub extern "C" fn lap_progress() -> f32 { with_sim(|s| (s.distance / s.length).min(1.0)) }

#[cfg(test)]
mod tests {
    use super::*;

    fn run(kp: f32, kd: f32, speed: f32, seconds: f32) -> Sim {
        let mut s = Sim::new();
        s.set_gains(kp, 0.0, kd, speed);
        s.reset();
        let mut t = 0.0;
        while t < seconds {
            s.step(0.002);
            t += 0.002;
        }
        s
    }

    #[test]
    fn tuned_pd_holds_the_line_at_race_speed() {
        let s = run(45.0, 1.0, 1.4, 30.0);
        assert!(s.laps >= 5, "laps {}", s.laps);
        assert_eq!(s.off_track, 0, "lost the line {} times", s.off_track);
    }

    #[test]
    fn p_only_loses_the_line_at_race_speed() {
        let p_only = run(30.0, 0.0, 1.4, 30.0);
        assert!(p_only.off_track > 20, "off track {}", p_only.off_track);
    }

    #[test]
    fn slow_and_safe_never_leaves_the_line() {
        let s = run(20.0, 1.0, 0.8, 30.0);
        assert_eq!(s.off_track, 0);
    }
}
