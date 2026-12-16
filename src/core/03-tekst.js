// Tekst na płótnie rolki: krój, kolor i wyrównanie w jednym wywołaniu
function txt(ctx, s, x, y, o = {}) {
  ctx.font = o.font || font('sans', 400, 24);
  ctx.fillStyle = o.color || T.c.ink;
  ctx.textAlign = o.align || 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}
