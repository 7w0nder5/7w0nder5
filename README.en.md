I'm **7w0nder5**, an Electronic Science and Technology student at Shanghai Jiao Tong University. I build interactive experiments in digital receivers, power delivery and sensing. Change a parameter, inspect the waveform and check the result against the source.

**[Explore 20 projects](https://7w0nder5.github.io/7w0nder5/?lang=en)** · [One-page overview](https://7w0nder5.github.io/7w0nder5/projects.html?lang=en) · [Download PDF](https://7w0nder5.github.io/7w0nder5/assets/7w0nder5-projects-en.pdf) · [Offline ZIP](https://github.com/7w0nder5/7w0nder5/archive/refs/heads/main.zip) · [Offline guide](OFFLINE.md#offline-portfolio) · [中文](README.md)

| Open a lab | What to check |
| --- | --- |
| [020 · Can cutoff miss a deadline?](https://7w0nder5.github.io/7w0nder5/labs/020-rate.html?lang=en) | Case 23248 has 10.053 ns to spare on the ideal grid and 2.675 ns after rounding to clock edges. Try adding 3 ns. [Clock and replay checks](https://github.com/7w0nder5/020-pullinlab/blob/main/fpga/rate/README.en.md) |
| [018 · Does a probe calibration transfer?](https://7w0nder5.github.io/018-echoloom/?lang=en#steel) | On two public immersion specimens, reusing pose A on B gives 843.34 ns front-wall RMS error. Fitting 64 pulse echoes on B cuts this to 19.86 ns on 2,080 disjoint pairs. [Both directions](https://github.com/7w0nder5/018-echoloom/blob/main/validation/pose-transfer.json) |
| [019 · What slows down self-test?](https://7w0nder5.github.io/7w0nder5/?lang=en#comparison-019) | During training, send a 24-byte summary. The simulated TX period falls from 42.2352 to 1.0244 ms at 12 MHz. Keep the full trace for individual decisions. [UART design](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/summary.md) |
| [017 · Can we move 2 A without changing the layout?](https://7w0nder5.github.io/017-diegrid/?lang=en#pads) | At 68 A and 35 °C, moving 2 A to another compute region leaves no layout meeting 40/50/61 mV under both loads. Moving it to I/O preserves one. [DC checks](https://github.com/7w0nder5/017-diegrid/blob/main/tests/placement.test.mjs) |
| [016 · Why do 593 bins stay empty?](https://7w0nder5.github.io/016-bitforge/?lang=en#ideal/phases) | Four repeats at 0° miss 593 ideal codes. At the same frequency and sample count, stepping by 0.087890625° covers all 1,024. [Mismatch case](https://7w0nder5.github.io/016-bitforge/?lang=en#gradient/phases) |

### FPGA · iCEBreaker / iCE40UP5K

[Try five comparisons](https://7w0nder5.github.io/7w0nder5/?lang=en#comparisons) covering UART traffic, regional current shifts, probe pose, trigger phase and cutoff delay.

- **LaneScope** · [Overlap two symbols](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/folded_equalizer.sv) to launch one every six clocks. Retraining hurts 24 of 60 simulated frames.
- **DieGrid** · [Reproduce an 8-bit overflow](https://github.com/7w0nder5/017-diegrid/blob/main/rtl/counter_tb.sv) and check the fix on 254 counter pairs.
- **BitForge** · [Compare lookup tables](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md) on held-out RP2040 data. More entries matter more than extra fractional bits in this experiment.

The first three designs target 12 MHz. PullInLab uses a 54 MHz PLL. The table reports estimated limits after routing and functional simulation coverage. No physical board was tested.

| Digital design | Est. clock | Checked in simulation | Public data |
| --- | ---: | --- | --- |
| [019 · Equalizer diagnostics](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/summary.md) | 25.01–25.22 MHz | 1,024 payload symbols | [Insertion loss](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/channels.json) |
| [017 · Four-lane guard](https://github.com/7w0nder5/017-diegrid/blob/main/fpga/README.md) | 35.58 MHz | 128 cycles × 4 lanes | [Impedance](https://github.com/7w0nder5/017-diegrid/blob/main/validation/public-capacitor.json) |
| [016 · 10-bit corrector](https://github.com/7w0nder5/016-bitforge/blob/main/fpga/README.md) | 17.99 MHz | 1,024 input codes | [Carry errors](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md) |
| [020 · Cutoff replay](https://github.com/7w0nder5/020-pullinlab/blob/main/fpga/rate/README.en.md) | 56.85–58.53 MHz | 5,120 records | [Static pull-in](https://github.com/7w0nder5/020-pullinlab/blob/main/docs/beam.en.md) |

Within each 020 replay window, 128 steps in 135 clocks average **51.2 million model steps/s**. Steps are one or two clocks apart. Input codes come from ROM. The UART can stall the next window. [Explore the MEMS model](https://7w0nder5.github.io/7w0nder5/labs/020-pullinlab.html?lang=en#experiment)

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
