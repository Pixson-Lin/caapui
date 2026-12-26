// PROTOTYPE - NOT FOR PRODUCTION
// Question: 體感傾斜站位加上「卡~~~」集氣與「配！」發射的節奏，搭配高空俯視街道的落點預判，在 60 秒內是否夠欠揍、夠好笑且讓人想再來一局？
// Date: 2026-12-26
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 }, // master Web Audio gain
  round_duration: { value: 60, min: 15, max: 120, step: 5 }, // seconds per match
  player_speed: { value: 72, min: 40, max: 180, step: 4 }, // logical px/s on 180px roof width
  charge_duration: { value: 1.7, min: 0.6, max: 3.0, step: 0.1 }, // seconds to full throat gauge
  min_fire_interval: { value: 1.0, min: 0.3, max: 2.5, step: 0.1 }, // minimum seconds between two spit launches (next charge can start immediately)
  min_flight_time: { value: 0.62, min: 0.25, max: 1.2, step: 0.02 }, // seconds to near sidewalk
  max_flight_time: { value: 1.08, min: 0.5, max: 1.8, step: 0.02 }, // seconds to far curb
  spit_radius: { value: 7, min: 4, max: 14, step: 1 }, // logical px impact radius on 180x320
  mega_radius_mult: { value: 1.85, min: 1.2, max: 2.8, step: 0.05 }, // Mega-Loogie hitbox multiplier
  mega_hits_needed: { value: 10, min: 3, max: 20, step: 1 }, // hits required to arm green Mega-Loogie
  tilt_deadzone: { value: 4, min: 1, max: 12, step: 1 }, // DeviceOrientation gamma deadzone (deg)
  tilt_max_angle: { value: 26, min: 12, max: 45, step: 2 }, // gamma angle for full speed (deg)
  mic_threshold: { value: 0.055, min: 0.015, max: 0.2, step: 0.005 }, // medium sensitivity RMS threshold
  mic_burst_ratio: { value: 1.55, min: 1.15, max: 2.5, step: 0.05 }, // peak ratio for burst release
  mic_release_ms: { value: 250, min: 100, max: 500, step: 25 }, // silence auto-fire timeout (ms)
  spawn_interval_start: { value: 1.75, min: 0.5, max: 3.0, step: 0.05 }, // seconds between spawns at 0s
  spawn_interval_end: { value: 0.95, min: 0.3, max: 2.0, step: 0.05 }, // seconds between spawns at 60s
  speed_ramp_end: { value: 1.28, min: 1.0, max: 2.0, step: 0.02 }, // target speed multiplier at 60s
  splat_fade: { value: 4.5, min: 1.0, max: 10.0, step: 0.5 }, // seconds miss splats stay visible
  speed_principal: { value: 18, min: 10, max: 50, step: 2 }, // logical px/s (1 pt)
  speed_cyclist: { value: 34, min: 18, max: 80, step: 2 }, // logical px/s (2 pt)
  speed_squirrel: { value: 30, min: 14, max: 80, step: 2 }, // logical px/s (5 pt)
  speed_plane: { value: 40, min: 20, max: 100, step: 2 }, // logical px/s (7 pt)
  speed_car: { value: 68, min: 40, max: 160, step: 4 }, // logical px/s (10 pt)
};
