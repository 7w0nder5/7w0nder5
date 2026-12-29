I'm **7w0nder5**, an Electronic Science and Technology student at Shanghai Jiao Tong University. I build interactive experiments in digital receivers, power delivery and sensing. Change a parameter, inspect the waveform and check the result against the source.

**[Explore 20 projects](https://7w0nder5.github.io/7w0nder5/?lang=en)** · [One-page overview](https://7w0nder5.github.io/7w0nder5/projects.html?lang=en) · [Download PDF](https://7w0nder5.github.io/7w0nder5/assets/7w0nder5-projects-en.pdf) · [Offline ZIP](https://github.com/7w0nder5/7w0nder5/archive/refs/heads/main.zip) · [Offline guide](OFFLINE.md#offline-portfolio) · [中文](README.md)

| Open a lab | What to check |
| --- | --- |
| [020 · Can UART keep up with 51.2 MHz sampling?](https://7w0nder5.github.io/7w0nder5/labs/020-uniform.html?lang=en) | Reduce the baud rate from 6 to 3 Mbaud. A four-clock margin becomes a 337-clock deficit in the shortest replay window. [Timing and replay](https://github.com/7w0nder5/020-pullinlab/blob/main/fpga/uniform/README.en.md) |
| [018 · Where is the second peak in the weld?](https://7w0nder5.github.io/018-echoloom/?lang=en#steel) | A peak at 30 mm lies 12.82 dB down in the middle section of weld B. Lower the threshold from −12 to −18 dB to recover one more nominal depth and ten extra peaks across the three sections. [Data and reconstruction](https://github.com/7w0nder5/018-echoloom/blob/main/docs/interior.md) |
| [019 · Can a byte insertion pass CRC?](https://7w0nder5.github.io/7w0nder5/labs/019-telemetry.html?lang=en) | One altered packet passed framing and CRC in 211,712 single faults. Turn on the Q8 and Gray consistency check to see it rejected. [24-byte frames](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/summary.md) |
| [017 · How much current can shift in any direction?](https://7w0nder5.github.io/7w0nder5/?lang=en#comparison-017) | At 68 A and 35 °C with 40/50/62 mV limits, moving P9 to P13 raises the worst-direction DC margin from 0.2902 A to 0.3401 A. [Placement study](https://github.com/7w0nder5/017-diegrid/blob/main/docs/manual.md) |
| [016 · Why do both frequency limits pass but an interior point fails?](https://7w0nder5.github.io/7w0nder5/?lang=en#comparison-016) | Four consecutive records cover every ideal code at both ±0.2 ppm endpoints. One interior setting misses 122. Try resynchronizing each record. [Sampling phase](https://github.com/7w0nder5/016-bitforge/blob/main/docs/density.md) |

### FPGA · iCEBreaker / iCE40UP5K

[Try five design comparisons](https://7w0nder5.github.io/7w0nder5/?lang=en#comparisons) and inspect the limits behind each result.

- **LaneScope** · [Overlap two symbols](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/folded_equalizer.sv) to launch one every six clocks. Retraining hurts 24 of 60 simulated frames.
- **DieGrid** · [Reproduce an 8-bit overflow](https://github.com/7w0nder5/017-diegrid/blob/main/rtl/counter_tb.sv) and check the fix on 254 counter pairs.
- **BitForge** · [Compare lookup tables](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md) on held-out RP2040 data. More entries matter more than extra fractional bits in this experiment.

The first three designs target 12 MHz. PullInLab needs an external synchronous 51.2 MHz source. The estimates cover internal paths after routing. All four have bitstreams. None has been tested on a board.

| Digital design | Est. clock | Checked in simulation | Public data |
| --- | ---: | --- | --- |
| [019 · Sequenced diagnostics](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/summary.md) | 23.08–25.01 MHz | 24 bytes every 12,293 clocks | [Insertion loss](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/channels.json) |
| [017 · Four-lane guard](https://github.com/7w0nder5/017-diegrid/blob/main/fpga/README.md) | 35.58 MHz | 128 cycles × 4 lanes | [Impedance](https://github.com/7w0nder5/017-diegrid/blob/main/validation/public-capacitor.json) |
| [016 · 10-bit corrector](https://github.com/7w0nder5/016-bitforge/blob/main/fpga/README.md) | 17.99 MHz | 1,024 input codes | [Carry errors](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md) |
| [020 · Uniform input and replay](https://github.com/7w0nder5/020-pullinlab/blob/main/fpga/uniform/README.en.md) | 56.65–58.81 MHz | 262,144 live samples and 5,120 replay windows | [Static pull-in](https://github.com/7w0nder5/020-pullinlab/blob/main/docs/beam.en.md) |

Each input edge carries a 13-bit code. Streaming all samples would take 665.6 Mbit/s before framing. The live design sends one event summary per 512 samples. For the fixed replay, 20,480 bytes and the known case order reconstruct all 81,928 result bytes. [Explore the MEMS model](https://7w0nder5.github.io/7w0nder5/labs/020-pullinlab.html?lang=en#experiment)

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
