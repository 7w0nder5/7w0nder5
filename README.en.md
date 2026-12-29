I'm **7w0nder5**, an Electronic Science and Technology student at Shanghai Jiao Tong University. I build interactive experiments in digital receivers, power delivery and sensing. Change a parameter, inspect the waveform and check the result against the source.

**[Explore 20 projects](https://7w0nder5.github.io/7w0nder5/?lang=en)** · [One-page overview](https://7w0nder5.github.io/7w0nder5/projects.html?lang=en) · [Download PDF](https://7w0nder5.github.io/7w0nder5/assets/7w0nder5-projects-en.pdf) · [Offline ZIP](https://github.com/7w0nder5/7w0nder5/archive/refs/heads/main.zip) · [Offline guide](OFFLINE.md#offline-portfolio) · [中文](README.md)

| Open a lab | What to check |
| --- | --- |
| [019 · Does calibration transfer to the next frame?](https://7w0nder5.github.io/019-lanescope/?lang=en#transfer?channel=705) | Using known first-frame payloads, scaling gained 0.004847 bit/UI in mean GMI versus no scaling on 512 held-out simulated channels. It hurt 111. On channel 705 five wrong bits offset the gains on all the others. [Method](https://github.com/7w0nder5/019-lanescope/blob/main/docs/transfer.md) |
| [017 · Can a layout survive two open contacts?](https://7w0nder5.github.io/017-diegrid/?lang=en#pads) | Only one of 12,870 layouts met all three droop budgets of 40, 50 and 61 mV at 68 A and a uniform 35 °C. At 37 °C none passed. [DC checks](https://github.com/7w0nder5/017-diegrid/blob/main/tests/placement.test.mjs) |
| [016 · Does an empty bin mean a missing code?](https://7w0nder5.github.io/016-bitforge/?lang=en#ideal/phases) | Changing from 1,376 to 1,377 sine cycles in 32,768 samples filled all 593 empty bins on the ideal ADC. The [mismatched array](https://7w0nder5.github.io/016-bitforge/?lang=en#gradient/phases) retained six zero-width codes. |
| [018 · Does a fit transfer across an array?](https://7w0nder5.github.io/018-echoloom/?lang=en#steel) | On one public steel scan, fitting the outer elements reduced training error. Arrival RMS error on 100 inner pairs rose from 57.23 to 207.71 ns. [Gates and splits](https://github.com/7w0nder5/018-echoloom/blob/main/docs/formats.md) |
| [020 · How much error lies between samples?](https://7w0nder5.github.io/7w0nder5/labs/020-pullinlab.html?lang=en#experiment) | For a synthetic MEMS trace, sample RMSE is 5.00 nm. Integrating the linear interpolants over 8.125 µs yields 7.53 nm RMS. Tighten the gap limit to see how coverage changes. [Method](https://github.com/7w0nder5/020-pullinlab/blob/main/docs/measurement.en.md) |

### FPGA · iCEBreaker / iCE40UP5K

[Compare five design decisions](https://7w0nder5.github.io/7w0nder5/?lang=en#comparisons) by changing a random seed, holding out an entire frequency band, reducing weight precision, changing the peak gate or tightening the gap limit.

- **LaneScope** · [Overlap two symbols](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/folded_equalizer.sv) to launch one every six clocks. Retraining hurts 24 of 60 simulated frames.
- **DieGrid** · [Reproduce an 8-bit overflow](https://github.com/7w0nder5/017-diegrid/blob/main/rtl/counter_tb.sv) and check the fix on 254 counter pairs.
- **BitForge** · [Compare lookup tables](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md) on held-out RP2040 data. More entries matter more than extra fractional bits in this experiment.

Four designs meet the 12 MHz timing target. RTL and synthesized UART simulations match the software references. Clock estimates come from routing. Physical board tests are pending.

| Digital design | Est. clock | Checked in simulation | Public data |
| --- | ---: | --- | --- |
| [019 · Single-multiplier equalizer](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/README.md) | 19.98 MHz | 1,024 payload symbols | [Insertion loss](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/channels.json) |
| [017 · Four-lane guard](https://github.com/7w0nder5/017-diegrid/blob/main/fpga/README.md) | 35.58 MHz | 128 cycles × 4 lanes | [Impedance](https://github.com/7w0nder5/017-diegrid/blob/main/validation/public-capacitor.json) |
| [016 · 10-bit corrector](https://github.com/7w0nder5/016-bitforge/blob/main/fpga/README.md) | 17.99 MHz | 1,024 input codes | [Carry errors](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md) |
| [020 · Cutoff replay](https://github.com/7w0nder5/020-pullinlab/blob/main/fpga/README.md) | 44.31–45.79 MHz | 5,120 records | [Static pull-in](https://github.com/7w0nder5/020-pullinlab/blob/main/docs/beam.en.md) |

The 12 MHz clock in 020 drives offline replay. All three routing estimates fall below the 51.2 MHz needed to run every model step in real time.

[![LaneScope simulated PAM4 eyes. Equalization reduces the error count from 1,405 to 11 on the same 8,192 bits.](assets/019-lanescope.png)](https://7w0nder5.github.io/019-lanescope/?lang=en#eye)

### [019 · LaneScope](https://github.com/7w0nder5/019-lanescope) · PAM4 serial links

**How many errors can a receiver recover on the same backplane?** On the simulated 370 mm link above, slicing the ADC output gives **1,405** errors in 8,192 bits. Feedforward equalization brings that down to **33**. Adding decision feedback leaves **11**.

At 600 mm on the same payload, feedback **adds 95 errors** compared with feedforward equalization alone. [Reproduce all six lengths](https://github.com/7w0nder5/019-lanescope/blob/main/tests/feedback-crossover.test.mjs).

Across 131,072 simulated channels, feedback helped more channels than it hurt, yet the total error count rose. [Explore the results by rate and length ↗](https://7w0nder5.github.io/019-lanescope/?lang=en#contrast)

I checked six fixed-point formats over [4.25 billion simulated RTL cycles](https://7w0nder5.github.io/019-lanescope/?lang=en#precision). Across 65,536 held-out channels, [12 fractional bits saved 1,355,408 bit errors over 14](https://7w0nder5.github.io/019-lanescope/?lang=en#pairs). Against [10 fractional bits](https://7w0nder5.github.io/019-lanescope/?lang=en#pairs?formatA=12&formatB=10), the difference fell to 157 and the paired 95% interval for the error-rate difference included zero.

**[Inspect the eyes ↗](https://7w0nder5.github.io/019-lanescope/?lang=en#eye)** · [Replay channel 50895](https://7w0nder5.github.io/019-lanescope/?lang=en#replay?channel=50895&replica=0) · [Replay measured channels](https://7w0nder5.github.io/019-lanescope/?lang=en#field) · [Compare with RTL](https://7w0nder5.github.io/019-lanescope/?lang=en#cosim) · [Audit the ten-hour study](https://github.com/7w0nder5/019-lanescope/blob/main/docs/results.md)

### [017 · DieGrid](https://github.com/7w0nder5/017-diegrid) · Chiplet power integrity and electrothermal feedback

[![DieGrid simulation at port 3. Two added capacitors push peak droop past the 80 mV budget.](assets/diegrid.svg)](https://7w0nder5.github.io/017-diegrid/?lang=en#reversal)

The same load draws the same charge in both simulations. Two extra capacitors push the peak from **77.91 to 85.80 mV**. Changing the parts and their placement brings it down to **53.71 mV**. [Replay the transient](https://7w0nder5.github.io/017-diegrid/?lang=en#reversal) · [Choose parts](https://7w0nder5.github.io/017-diegrid/?lang=en#budget) · [Check the numerical evidence](https://github.com/7w0nder5/017-diegrid/blob/main/docs/validation.md)

| [018 · EchoLoom](https://github.com/7w0nder5/018-echoloom) · Ultrasonic imaging | [016 · BitForge](https://github.com/7w0nder5/016-bitforge) · SAR ADC design |
| --- | --- |
| [![EchoLoom](assets/018-echoloom.png)](https://7w0nder5.github.io/018-echoloom/?lang=en#refraction) | [![BitForge](assets/bitforge.png)](https://7w0nder5.github.io/016-bitforge/?lang=en#gradient) |
| [Reconstruct the same echoes twice](https://7w0nder5.github.io/018-echoloom/?lang=en#refraction). Correcting for refraction brings the brightest point back to the simulated reflector at (2, 18) mm. | [Step through a conversion](https://7w0nder5.github.io/016-bitforge/?lang=en#gradient). Calibration raises simulated ENOB from 8.29 to 9.93 bits while six codes remain unreachable. |

### RF and optics

- [014 · WaveBench](https://github.com/7w0nder5/014-wavebench) — [Check a fourth device](https://7w0nder5.github.io/014-wavebench/?lang=en#kit) after a three-standard RF calibration. The residuals on the fitted standards can hide a large error.
- [015 · LumaStack](https://github.com/7w0nder5/015-lumastack) — [Refine a filter spectrum](https://7w0nder5.github.io/015-lumastack/?lang=en#audit) and find a transmission dip missed by all 54 initial samples.

### Evaluation and applications

- [013 · RankLens](https://github.com/7w0nder5/013-ranklens) tracks [queries that gained their first hit or lost their last](https://github.com/7w0nder5/013-ranklens/blob/main/examples/demo.json). [012 · Load Envelope](https://github.com/7w0nder5/012-load-envelope) checks latency targets [at each tested rate](labs/012-sample.csv).
- [011 · ToolScope Audit](https://github.com/7w0nder5/011-toolscope-audit) compares MCP permissions with [recorded tool calls](labs/011-sample.md). [010 · IntentClarify](https://github.com/7w0nder5/10-intentclarify) provides 20 cases for reviewing clarification decisions and changes of permission.
- [002 · Nalmai](https://github.com/7w0nder5/02-Nalmai) synchronizes maimai DX scores and renders B50 cards. [Replay the workflow offline](https://github.com/7w0nder5/02-Nalmai/blob/main/scripts/demo.py).
- [004 · ClaimLineage](https://github.com/7w0nder5/04-claimlineage) saves quotes with exact source offsets. [001 · LogLoom](https://github.com/7w0nder5/01-logloom) merges logs across time zones.

### Development tools

- [003 · Lockfile Sentry](https://github.com/7w0nder5/03-lockfile-sentry) compares npm lockfiles. [009 · PackVow](https://github.com/7w0nder5/09-packvow) checks the paths npm would ship.
- [005 · FixtureMask](https://github.com/7w0nder5/05-fixturemask) redacts selected JSON fields. [007 · EnvStencil](https://github.com/7w0nder5/07-envstencil) reports missing environment keys without displaying values.
- [008 · PathDialect](https://github.com/7w0nder5/08-pathdialect) detects filename collisions. [006 · PathRoster](https://github.com/7w0nder5/06-pathroster) verifies received files against a SHA-256 manifest.
