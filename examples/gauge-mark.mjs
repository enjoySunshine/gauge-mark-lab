function el(name) {
  const node = {
    nodeType: 1, nodeName: name, tagName: name, attrs: {}, children: [], style: {}, parentNode: null,
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    setAttributeNS(_n, k, v) { this.attrs[k] = String(v); },
    removeAttribute(k) { delete this.attrs[k]; },
    getAttribute(k) { return this.attrs[k]; },
    querySelector() { return null; },
    get childNodes() { return this.children; },
    get lastChild() { return this.children[this.children.length - 1] || null; },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; },
    getContext() { return null; },
  };
  return node;
}
globalThis.document = { createElementNS: (_n, n) => el(n), createElement: (n) => el(n), body: el('body') };
globalThis.window = globalThis;
const Two = (await import('../src/two.js')).default;
function cell(v) { return v === undefined || v === null ? '' : String(v); }
function row(name, x, y, w, h, mark) {
  const two = new Two({ width: 300, height: 200 });
  const rect = two.makeRectangle(x, y, w, h);
  const grad = two.makeLinearGradient(0, 0, 1, 0, new Two.Stop(0, '#224466'), new Two.Stop(1, '#dd7711'));
  rect.fill = grad;
  if (mark !== undefined) rect.mark = mark;
  rect._update();
  const frac = cell(rect.markFrac);
  two.update();
  const a = rect._renderer.elem.attrs;
  const stops = grad.stops.map((s) => cell(s._renderer.elem && s._renderer.elem.attrs.offset));
  process.stdout.write([
    name, cell(rect.mark), frac, stops[0], stops[1], cell(a.d), cell(a.transform),
  ].join('\t') + '\n');
}
row('bare', 10, 6, 100, 40);
row('zero', 10, 6, 100, 40, 0);
row('mid', 10, 6, 100, 40, 25);
row('over', 10, 6, 100, 40, 120);
row('chip', 0, 0, 80, 20, 25);
row('neg', 10, 6, 100, 40, -10);
