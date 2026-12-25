"""Draws the chalkboard texture behind the app: slate grain, chalk haze, eraser smears and dust.

The tile repeats without a seam, because every blur and stroke wraps round its edges.
Usage (from the repo root): python scripts/make_board_texture.py   (needs numpy and pillow)
"""
import numpy as np
from PIL import Image

N = 1400
BOARD = np.array([0x17, 0x39, 0x2F], float)  # --board in globals.css
CHALK = np.array([0xE4, 0xEA, 0xDC], float)
rng = np.random.default_rng(11)
fy, fx = np.meshgrid(np.fft.fftfreq(N), np.fft.fftfreq(N), indexing="ij")


def blur(a, along, across=None, angle=0.0):
    """Gaussian blur that wraps round, longer along `angle` (degrees) than across it."""
    across = along if across is None else across
    t = np.radians(angle)
    u, v = fx * np.cos(t) + fy * np.sin(t), -fx * np.sin(t) + fy * np.cos(t)
    return np.fft.ifft2(np.fft.fft2(a) * np.exp(-2 * np.pi**2 * ((u * along) ** 2 + (v * across) ** 2))).real


def unit(a):
    return (a - a.mean()) / a.std()


def noise(*args, **kw):
    return unit(blur(rng.standard_normal((N, N)), *args, **kw))


def smears(count, angle):
    """Wide arcs left by a felt eraser, streaky along the stroke and denser at the edges."""
    out = np.zeros((N, N))
    yy, xx = np.mgrid[0:N, 0:N]
    streaks = np.clip(0.55 + 0.4 * noise(90, 1.3, angle), 0, 1.6)
    for _ in range(count):
        cx, cy = rng.uniform(0, N, 2)
        t = np.radians(angle + rng.normal(0, 9))
        dx, dy = (xx - cx + N / 2) % N - N / 2, (yy - cy + N / 2) % N - N / 2
        u, v = dx * np.cos(t) + dy * np.sin(t), -dx * np.sin(t) + dy * np.cos(t)
        length, width = rng.uniform(170, 330), rng.uniform(34, 58)
        v = v + rng.uniform(-1, 1) * (u / length) ** 2 * 60
        body = 1 / (1 + np.exp((np.abs(v) - width) / 3.5)) * (0.5 + 0.5 * (np.abs(v) / width).clip(0, 1) ** 3)
        ends = 1 / (1 + np.exp((np.abs(u) - length) / 22))
        out += rng.uniform(0.4, 1) * body * ends
    return out * streaks


haze = np.clip(0.5 + 0.32 * noise(120) + 0.2 * noise(38), 0, 1.6)
wiped = np.clip(0.5 + 0.5 * noise(70, 2.2, -14), 0, 2)
grain = noise(0.7)
pits = np.clip(noise(1.1) - 1.7, 0, 2)
dust = np.clip(noise(0.8) - 3.0, 0, 1.2)

chalk = 0.040 * haze + 0.034 * haze * wiped + 0.085 * smears(13, -16) + 0.055 * smears(7, 24)
chalk = chalk * (1 + 0.28 * grain) + 0.16 * dust
shade = 0.90 + 0.035 * noise(200) + 0.028 * grain - 0.05 * pits
chalk = np.clip(chalk, 0, 0.19)[..., None]
rgb = BOARD * shade[..., None] * (1 - chalk) + CHALK * chalk
Image.fromarray(rgb.clip(0, 255).round().astype("uint8")).save("app/public/board.webp", quality=74, method=6)
print("mean colour", rgb.mean((0, 1)).round(), "lightest 1%", np.percentile(rgb.mean(2), 99).round())
