# Homepage media

- `*-architecture.webp`: existing author-supplied paper figures with tight whitespace cropping and a white border, exported as WebP. RASAV now uses Figure 1 (the frozen YOLO11 detector and evidential calibration head) from the paper's `figure/figure1.png`, rather than the high-level three-stage diagram.
- `so101-demo.mp4`: complete `rlt_so101_dual/assets/成功.mp4`, 1280 × 720, about 49 seconds. Re-encoded as H.264 with audio removed and fast-start metadata; original speed and frame sequence retained. Poster at 24 seconds.
- `mahjongbot-portrait.mp4`: complete `MahjongBot/live_demo.mp4`, 720 × 1280, about 25 seconds. Original portrait framing, without the blurred landscape background; H.264, silent, original speed. Poster at 20 seconds.
- `aerorefinecity-navigation.mp4`: national-competition `导航演示.mp4`, about 49 seconds, resized proportionally to 1280 pixels wide. Includes the circling failure and recovery sequence; H.264, silent, original speed. Poster at 3 seconds.
- `bank-method.svg`: new explanatory diagram based on the team's bank-document classification technical report. The original report architecture remains linked separately. Test figures are 388/458 (84.72%) and 449/458 (98.03%) for the student before and after distillation.
- `motrix-roles.svg`: new strategy illustration based on the MotrixArena S2 repository's striker/support/goalkeeper roles and ZeroMQ-to-K1 control path. Positions and arrows illustrate responsibilities; they are not measured match trajectories or a simulator screenshot.
- `libero-results.svg`: Matplotlib plot of the existing homepage evaluation table. Official weights: 98.2, 98.8, 96.8, 92.6%; full fine-tuning: 98.4, 98.4, 96.8, 91.8%. Each suite has 500 trials per model. The existing 224 × 224 rollout is retained at its native size alongside this chart.

Regenerate the two explanatory SVGs and the evaluation chart from the repository root:

```bash
uv run --with matplotlib python scripts/render-media-figures.py
```

The source videos and existing figures remain unmodified. Homepage videos load on demand (`preload="none"`); no autoplay is used.
