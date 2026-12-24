[![LaneScope simulated PAM4 eyes. Equalization reduces the error count from 1,405 to 11 on the same 8,192 bits.](https://raw.githubusercontent.com/7w0nder5/019-lanescope/main/docs/overview.png)](https://7w0nder5.github.io/019-lanescope/?lang=en#eye)

I'm **7w0nder5**, an Electronic Science and Technology student at Shanghai Jiao Tong University. I build browser labs for high-speed links, chip power delivery and imaging. [中文](README.md)

### [019 · LaneScope](https://github.com/7w0nder5/019-lanescope) · PAM4 serial links

**How many errors can a receiver recover on the same backplane?** On the simulated 370 mm link above, slicing the ADC output gives **1,405** errors in 8,192 bits. Feedforward equalization brings that down to **33**. Adding decision feedback leaves **11**.

Across 131,072 simulated channels, feedback helped more channels than it hurt, yet the total error count rose. [Explore the results by rate and length ↗](https://7w0nder5.github.io/019-lanescope/?lang=en#contrast)

Six coefficient formats ran through the same SystemVerilog design for **4.25 billion simulated cycles**. [Why did two fewer fractional bits reduce errors?](https://7w0nder5.github.io/019-lanescope/?lang=en#precision)

**[Inspect the eyes ↗](https://7w0nder5.github.io/019-lanescope/?lang=en#eye)** · [Reproduce a trial](https://7w0nder5.github.io/019-lanescope/?lang=en#replay) · [Replay measured channels](https://7w0nder5.github.io/019-lanescope/?lang=en#field) · [Compare with RTL](https://7w0nder5.github.io/019-lanescope/?lang=en#cosim) · [Audit the ten-hour study](https://github.com/7w0nder5/019-lanescope/blob/main/docs/results.md)

### [017 · DieGrid](https://github.com/7w0nder5/017-diegrid) · Chiplet power integrity and electrothermal feedback

[![DieGrid simulation at port 3. Two added capacitors push peak droop past the 80 mV budget.](assets/diegrid.svg)](https://7w0nder5.github.io/017-diegrid/#reversal)

The same load draws the same charge in both simulations. Two extra capacitors push the peak from **77.91 to 85.80 mV**. Changing the parts and their placement brings it down to **53.71 mV**. [Replay the transient](https://7w0nder5.github.io/017-diegrid/#reversal) · [Choose parts](https://7w0nder5.github.io/017-diegrid/#budget) · [Check the numerical evidence](https://github.com/7w0nder5/017-diegrid/blob/main/docs/validation.md)

| [018 · EchoLoom](https://github.com/7w0nder5/018-echoloom) · Ultrasonic imaging | [016 · BitForge](https://github.com/7w0nder5/016-bitforge) · SAR ADC design |
| --- | --- |
| [![EchoLoom](https://raw.githubusercontent.com/7w0nder5/018-echoloom/main/docs/overview.png)](https://7w0nder5.github.io/018-echoloom/#refraction) | [![BitForge](assets/bitforge.png)](https://7w0nder5.github.io/016-bitforge/#gradient) |
| [Reconstruct the same echoes twice](https://7w0nder5.github.io/018-echoloom/#refraction). Correcting for refraction brings the brightest point back to the simulated reflector at (2, 18) mm. | [Step through a conversion](https://7w0nder5.github.io/016-bitforge/#gradient). Calibration raises simulated ENOB from 8.29 to 9.93 bits while six codes remain unreachable. |

### RF and optics

- [014 · WaveBench](https://github.com/7w0nder5/014-wavebench) — [Check a fourth device](https://7w0nder5.github.io/014-wavebench/#kit) after a three-standard RF calibration. The residuals on the fitted standards can hide a large error.
- [015 · LumaStack](https://github.com/7w0nder5/015-lumastack) — [Refine a filter spectrum](https://7w0nder5.github.io/015-lumastack/#audit) and find a transmission dip missed by all 54 initial samples.

### Evaluation and applications

- [013 · RankLens](https://github.com/7w0nder5/013-ranklens) identifies queries that lose their last relevant hit. [012 · Load Envelope](https://github.com/7w0nder5/012-load-envelope) checks inference latency objectives across traffic mixes.
- [011 · ToolScope Audit](https://github.com/7w0nder5/011-toolscope-audit) compares MCP permissions with recorded tool calls. [010 · IntentClarify](https://github.com/7w0nder5/10-intentclarify) provides 18 cases for reviewing clarification decisions.
- [002 · Nalmai](https://github.com/7w0nder5/02-Nalmai) synchronizes maimai DX scores and renders B50 cards. [Replay the workflow offline](https://github.com/7w0nder5/02-Nalmai/blob/main/scripts/demo.py).
- [004 · ClaimLineage](https://github.com/7w0nder5/04-claimlineage) saves quotes with exact source offsets. [001 · LogLoom](https://github.com/7w0nder5/01-logloom) merges logs across time zones.

### Development tools

- [003 · Lockfile Sentry](https://github.com/7w0nder5/03-lockfile-sentry) compares npm lockfiles. [009 · PackVow](https://github.com/7w0nder5/09-packvow) checks the paths npm would ship.
- [005 · FixtureMask](https://github.com/7w0nder5/05-fixturemask) redacts selected JSON fields. [007 · EnvStencil](https://github.com/7w0nder5/07-envstencil) reports missing environment keys without displaying values.
- [008 · PathDialect](https://github.com/7w0nder5/08-pathdialect) detects filename collisions. [006 · PathRoster](https://github.com/7w0nder5/06-pathroster) verifies received files against a SHA-256 manifest.
