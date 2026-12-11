// vnlogos for Figma: the plugin's main thread. ui.html finds a logo and fetches its file; this puts it
// on the canvas: an SVG as editable vectors, a PNG as an image fill, in the middle of the view, selected.
figma.showUI(__html__, { width: 380, height: 560, themeColors: true });

figma.ui.onmessage = (msg) => {
  if (msg.type === "close") return figma.closePlugin();
  if (msg.type !== "insert") return;
  try {
    let node;
    if (msg.svg) {
      node = figma.createNodeFromSvg(msg.svg);
    } else {
      const image = figma.createImage(new Uint8Array(msg.png));
      node = figma.createRectangle();
      node.resize(msg.width || 256, msg.height || 256);
      node.fills = [{ type: "IMAGE", imageHash: image.hash, scaleMode: "FIT" }];
    }
    node.name = msg.name;
    // Scale to the size the list asked for (the long side), keeping the shape.
    const size = msg.size || 128, k = size / Math.max(node.width, node.height);
    if (k > 0 && Number.isFinite(k)) node.rescale(k);
    const c = figma.viewport.center;
    node.x = Math.round(c.x - node.width / 2);
    node.y = Math.round(c.y - node.height / 2);
    figma.currentPage.appendChild(node);
    figma.currentPage.selection = [node];
    figma.notify(`${msg.name} ✓`);
  } catch (e) {
    figma.notify(`vnlogos: ${e && e.message ? e.message : e}`, { error: true });
  }
};
