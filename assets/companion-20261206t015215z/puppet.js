const load = url => new Promise((resolve, reject) => {
  const image = new Image();
  image.onload = () => resolve(image);
  image.onerror = reject;
  image.src = url;
});

/**
 * 2.5D Canvas puppet rig for Zoz using the cleaned full-body cutout and closed-eyelid frame.
 * Supports depth scaling (emerging from afar), directional facing, seated edge-perching, and expressive poses.
 */
export async function createPuppet(canvas) {
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) throw new Error('Canvas unavailable');
  const body = await load(new URL('./body.webp', import.meta.url));
  const closed = await load(new URL('./blink.webp', import.meta.url)).catch(() => null);
  let disposed = false;

  function render({
    time = 0,
    stride = 0,
    look = 0,
    pose = 'hello',
    talk = false,
    blink = false,
    facing = 1,
    depthScale = 1,
    seated = 0
  } = {}) {
    if (disposed) return;
    const bounds = canvas.getBoundingClientRect();
    const density = Math.min(window.devicePixelRatio || 1, 1.75);
    const width = Math.max(1, Math.round(bounds.width * density));
    const height = Math.max(1, Math.round(bounds.height * density));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const scaleClamp = Math.max(0.35, Math.min(1.05, Number.isFinite(depthScale) ? depthScale : 1));
    const seatAmt = Math.max(0, Math.min(1, Number.isFinite(seated) ? seated : 0));
    const dir = facing < 0 ? -1 : 1;

    context.setTransform(width / 410, 0, 0, height / 890, 0, 0);
    context.clearRect(0, 0, 410, 890);

    // Ground shadow scales with distance and softens slightly when perched on an edge
    context.save();
    context.translate(205, 858 - seatAmt * 18);
    context.scale(scaleClamp * (1 - seatAmt * 0.14), 0.12 * scaleClamp);
    const shadow = context.createRadialGradient(0, 0, 1, 0, 0, 125);
    shadow.addColorStop(0, `rgba(0,0,0,${(0.34 * scaleClamp).toFixed(2)})`);
    shadow.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = shadow;
    context.beginPath();
    context.arc(0, 0, 125, 0, Math.PI * 2);
    context.fill();
    context.restore();

    // Depth scaling anchored at the feet (205, 858) so Zoz walks cleanly out from the distance
    context.save();
    context.translate(205, 858);
    context.scale(dir * scaleClamp, scaleClamp);
    context.translate(-205, -858);

    const puff = pose === 'puff' ? Math.sin(time * 9) * 1.4 : 0;
    const slipLean = pose === 'slip' ? -0.11 : 0;
    const peekLean = pose === 'peek' ? (look >= 0 ? 0.08 : -0.08) : 0;
    const talkBounce = talk ? Math.abs(Math.sin(time * 8)) * 2.4 : 0;
    const breathY = seatAmt > 0.2 ? Math.sin(time * 2.2) * 1.6 : 0;

    context.translate(18, 8 - Math.abs(Math.sin(time * 14)) * 3.8 * stride + puff - talkBounce + breathY);
    context.translate(187, 810);
    context.rotate((look * 0.014 * stride) + (pose === 'puff' ? 0.028 : 0) + slipLean + peekLean);
    context.translate(-187, -810);

    // Legs: walking stride, seated edge-dangle, or grounded stance
    if (seatAmt > 0.05) {
      for (const side of [-1, 1]) {
        const pivot = side === -1 ? [109, 570] : [248, 570];
        const left = side === -1 ? 0 : 184;
        const legWidth = side === -1 ? 184 : 190;
        const dangle = Math.sin(time * 3.4 + (side === -1 ? 0 : Math.PI)) * 0.075 * seatAmt;
        context.save();
        context.translate(pivot[0], pivot[1] - 14 * seatAmt);
        context.rotate(dangle);
        context.scale(1, 1 - 0.12 * seatAmt);
        context.drawImage(body, left, 552, legWidth, 289, left - pivot[0], 552 - pivot[1], legWidth, 289);
        context.restore();
      }
    } else if (stride > 0.02) {
      for (const side of [-1, 1]) {
        const pivot = side === -1 ? [109, 570] : [248, 570];
        const left = side === -1 ? 0 : 184;
        const legWidth = side === -1 ? 184 : 190;
        context.save();
        context.translate(...pivot);
        context.rotate(Math.sin(time * 14 + (side === -1 ? 0 : Math.PI)) * 0.14 * stride);
        context.drawImage(body, left, 552, legWidth, 289, left - pivot[0], 552 - pivot[1], legWidth, 289);
        context.restore();
      }
    } else {
      context.drawImage(body, 0, 570, 374, 271, 0, 570, 374, 271);
    }

    // Torso
    context.drawImage(body, 0, 143, 374, 461, 0, 143 + seatAmt * 4, 374, 461);

    // Head with pose attitude, pointer tracking, speech cadence, and blink frame
    context.save();
    context.translate(205, 145 + seatAmt * 4);
    const attitude =
      pose === 'waiting' ? -0.065 :
      pose === 'cheeky' ? 0.065 :
      pose === 'point' ? 0.04 :
      pose === 'peek' ? 0.11 :
      pose === 'rest' ? -0.04 :
      pose === 'slip' ? -0.09 : 0;
    context.rotate(look * 0.032 * dir + attitude + (talk ? Math.sin(time * 8.5) * 0.016 : 0));
    if (blink && closed) {
      context.drawImage(closed, 0, 0, 160, 160, -75, -145, 160, 160);
    } else {
      context.drawImage(body, 130, 0, 160, 160, -75, -145, 160, 160);
    }
    context.restore();
    context.restore();
  }

  return {
    render,
    dispose() {
      disposed = true;
      context.clearRect(0, 0, canvas.width, canvas.height);
    }
  };
}
