// Nhóm ngành: one icon per industry in the library (every brand category, plus banks and tech),
// drawn as "siêu mini DOT": round pixels on a 20 × 20 grid, the language of "Logos in dots".
//   node scripts/nganh-dots.mjs   → web/src/content/nganh-dots.json
// Each icon is a little scene of shapes in grid units (0…20, painted in order, `null` cuts a hole).
// Every cell is sampled 5 × 5 times: coverage sets the dot's size, so curved edges stay smooth on a
// coarse grid; the covered samples set its colour. Cells under 25% coverage stay empty, and the page
// draws a faint dot there instead. Colours come from the material: steel, coffee, crust, brick, gold.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const N = 20, SAMPLES = 5, CUT = 0.25, R0 = 0.2, R1 = 0.47;

// ---- Shapes: (x, y) → inside?
const rad = (d) => (d * Math.PI) / 180;
const rect = (x, y, w, h, r = 0) => (px, py) => {
  if (px < x || px > x + w || py < y || py > y + h) return false;
  if (!r) return true;
  const cx = Math.min(Math.max(px, x + r), x + w - r), cy = Math.min(Math.max(py, y + r), y + h - r);
  return (px - cx) ** 2 + (py - cy) ** 2 <= r * r;
};
const circ = (cx, cy, r) => (px, py) => (px - cx) ** 2 + (py - cy) ** 2 <= r * r;
const ell = (cx, cy, rx, ry, a = 0) => (px, py) => {
  const c = Math.cos(rad(a)), s = Math.sin(rad(a)), dx = px - cx, dy = py - cy;
  const u = dx * c + dy * s, v = -dx * s + dy * c;
  return (u / rx) ** 2 + (v / ry) ** 2 <= 1;
};
const poly = (...pts) => (px, py) => {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
/** A line (or polyline) with a round pen of width w. */
const seg = (w, ...pts) => (px, py) => {
  for (let k = 0; k + 1 < pts.length; k++) {
    const [ax, ay] = pts[k], [bx, by] = pts[k + 1], dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
    if ((px - ax - t * dx) ** 2 + (py - ay - t * dy) ** 2 <= (w / 2) ** 2) return true;
  }
  return false;
};
/** A ring, or an arc of one between two angles (degrees, 0 = right, 90 = down). */
const ring = (cx, cy, r1, r2, a0 = -180, a1 = 180) => (px, py) => {
  const d = Math.hypot(px - cx, py - cy), a = (Math.atan2(py - cy, px - cx) * 180) / Math.PI;
  return d >= r1 && d <= r2 && a >= a0 && a <= a1;
};
const and = (...fs) => (px, py) => fs.every((f) => f(px, py));
const below = (y) => (_, py) => py >= y;
const above = (y) => (_, py) => py <= y;
const cells = (list) => (px, py) => list.some(([i, j]) => px >= i && px < i + 1 && py >= j && py < j + 1);

// ---- Materials
const C = {
  steel: "#C9CED4", steelD: "#8C949D", glass: "#A9CBD8", coffee: "#7A4A2E", milkCoffee: "#C08C5E",
  paper: "#F1E9DA", cream: "#F6E7B8", red: "#D9493A", redD: "#A8382D", gold: "#E8B33C", goldL: "#F6D87E",
  green: "#3FA76A", greenD: "#2E7F52", blue: "#3D7FD9", blueL: "#8DB8EE", navy: "#3C4F8F", navyD: "#2D3C70",
  orange: "#F07A2E", crust: "#D9963F", crustD: "#B06E2A", brick: "#C4623C", brickD: "#A54E2E",
  wood: "#A8723F", teal: "#2F8F86", tealL: "#46AFA4", coral: "#E86A5A", purple: "#8B6CD9", pink: "#E37FA5",
  ink: "#59606A", inkL: "#767E88", yellow: "#F2C230", yellowD: "#D3A21E", porcelain: "#ECE6DA", porcelainB: "#3F6FB8",
  leather: "#B8553C", leatherD: "#8A3D2C", chili: "#E8553A",
};

// ---- The icons. Keys are the category names used by the Logos browser chips.
const ICONS = {
  // Cà phê & trà: a phin dripping onto a glass, the way coffee is made at every corner.
  "Coffee & tea": [
    // The phin sits wider than the glass, squat, with its lid: a tall narrow one reads as a tower.
    [rect(5.6, 9.8, 8.8, 8.4, 0.8), C.glass],
    [rect(6.6, 12, 6.8, 4.2, 0.3), C.coffee],
    [rect(6.6, 15.6, 6.8, 1.8, 0.6), C.cream],
    [rect(3, 8.4, 14, 1.4, 0.6), C.steelD],
    [poly([5, 4.6], [15, 4.6], [14, 8.6], [6, 8.6]), C.steel],
    [rect(5.6, 3, 8.8, 1.8, 0.8), C.steelD],
    [rect(9, 1.4, 2, 1.8, 0.5), C.steelD],
  ],
  // Cà phê & đồ ăn nhanh: a take-away iced cup with a lid and a straw.
  "Coffee & fast food": [
    [poly([5.6, 6.8], [14.4, 6.8], [13, 18.4], [7, 18.4]), C.milkCoffee],
    [circ(10, 12.4, 2.3), C.paper],
    [rect(5, 5.2, 10, 1.9, 0.8), C.paper],
    [seg(1.6, [12.6, 5.4], [14.4, 1.4]), C.red],
  ],
  // Đồ ăn nhanh: a fried drumstick.
  "Fast food": [
    [ell(8.2, 8.4, 6.4, 4.8, -45), C.crust],
    [ell(6.9, 7.1, 3, 1.8, -45), C.goldL],
    [seg(2, [11.6, 11.6], [15.4, 15.4]), C.paper],
    [circ(16.6, 15.2, 1.45), C.paper],
    [circ(15.2, 16.6, 1.45), C.paper],
  ],
  // Nhà hàng: a porcelain bowl with a blue band, steam rising.
  Restaurants: [
    [and(ell(10, 10.4, 7.8, 6.8), below(10.4)), C.porcelain],
    [and(ell(10, 10.4, 7.8, 6.8), below(12.6), above(14)), C.porcelainB],
    [rect(7.4, 16.4, 5.2, 1.6, 0.4), C.porcelain],
    [ell(10, 10.4, 7.8, 1.5), C.crust],
    [seg(1.5, [7.6, 8], [6.4, 6.2], [7.6, 4.4], [6.4, 2.6]), C.steelD],
    [seg(1.5, [12.8, 8], [11.6, 6.2], [12.8, 4.4], [11.6, 2.6]), C.steelD],
  ],
  // Lẩu & nướng: a hotpot of red broth on a flame.
  "Hotpot & BBQ": [
    [rect(3.6, 7.6, 12.8, 7.4, 1.6), C.steel],
    [rect(1.6, 8.8, 2.6, 1.6, 0.6), C.steelD],
    [rect(15.8, 8.8, 2.6, 1.6, 0.6), C.steelD],
    [ell(10, 7.8, 6.4, 1.3), C.red],
    [ell(6.4, 17.4, 1.6, 2.4), C.orange],
    [ell(10, 17.1, 1.8, 2.7), C.yellow],
    [ell(13.6, 17.4, 1.6, 2.4), C.orange],
    [seg(1.5, [7.8, 5.6], [6.8, 4], [7.8, 2.4]), C.steelD],
    [seg(1.5, [12.6, 5.6], [11.6, 4], [12.6, 2.4]), C.steelD],
  ],
  // Tiệm bánh: a bánh mì loaf with its slashes.
  Bakeries: [
    [ell(10, 10.6, 8.8, 3.9, -24), C.crust],
    [and(ell(10, 10.6, 8.8, 3.9, -24), (x, y) => y > 13.4 - 0.45 * x), C.crustD],
    [seg(1.2, [5.6, 10.4], [7.4, 8.2]), C.goldL],
    [seg(1.2, [9, 9], [10.8, 6.8]), C.goldL],
    [seg(1.2, [12.4, 7.6], [14.2, 5.4]), C.goldL],
  ],
  // Bar & karaoke: a microphone.
  "Bars & karaoke": [
    [seg(2.6, [10.6, 9.6], [4.6, 17]), C.gold],
    [circ(12.6, 6.6, 3.9), C.steel],
    [and(circ(12.6, 6.6, 3.9), seg(1.2, [9.4, 9.2], [15.6, 3.6])), C.steelD],
    [seg(1.4, [9.6, 10.8], [11.2, 12.4]), C.steelD],
  ],
  // Cửa hàng tiện lợi: a corner shop with a striped awning.
  Convenience: [
    [rect(3.8, 7.6, 12.4, 10, 0.4), C.paper],
    [rect(8.4, 11.4, 3.2, 6.2), C.blue],
    [rect(5.2, 9.4, 2.4, 2.8, 0.3), C.blueL],
    [rect(12.4, 9.4, 2.4, 2.8, 0.3), C.blueL],
    [rect(2.6, 4, 14.8, 3.6, 0.4), C.paper],
    [(x, y) => rect(2.6, 4, 14.8, 3.6, 0.4)(x, y) && Math.floor((x - 2.6) / 2) % 2 === 0, C.red],
  ],
  // Siêu thị: a shopping cart.
  Supermarkets: [
    [seg(1.4, [1.4, 3.2], [4, 3.6], [6, 13.6], [16, 13.6]), C.steelD],
    [poly([4.6, 5], [17.4, 5], [15.8, 11.6], [5.8, 11.6]), C.green],
    [rect(8.6, 5, 1, 6.6), C.greenD],
    [rect(12.6, 5, 1, 6.6), C.greenD],
    [circ(7.4, 16.4, 1.6), C.ink],
    [circ(14.6, 16.4, 1.6), C.ink],
  ],
  // Gọi xe: a pick-up pin over a dotted route (a helmet in profile read as a turtle).
  "Ride-hailing": [
    [seg(1.1, [1.6, 18.2], [4.4, 18.2]), C.steelD],
    [seg(1.1, [15.6, 18.2], [18.4, 18.2]), C.steelD],
    [circ(10, 7.4, 5.6), C.green],
    [poly([5.2, 10.2], [14.8, 10.2], [10, 18.4]), C.green],
    [circ(10, 7.4, 2.3), C.paper],
  ],
  // Thương mại điện tử: a shopping bag.
  "E-commerce": [
    [ring(10, 7, 2.4, 3.6, -180, 0), C.orange],
    [rect(4.2, 7, 11.6, 11.2, 0.8), C.orange],
    [rect(4.2, 7, 11.6, 2, 0.4), C.goldL],
  ],
  // Mạng xã hội & quảng cáo: a speech bubble with a heart.
  "Social & ads": [
    [rect(2.4, 3.2, 15.2, 10.8, 3), C.blue],
    [poly([5.4, 12.8], [9.4, 12.8], [4.6, 17.8]), C.blue],
    [circ(8.2, 7.4, 1.8), C.paper],
    [circ(11.8, 7.4, 1.8), C.paper],
    [poly([6.5, 8], [13.5, 8], [10, 11.6]), C.paper],
  ],
  // Ví điện tử: a wallet with a coin.
  "E-wallets": [
    [circ(7.4, 5, 2.8), C.gold],
    [rect(2.6, 6, 14.8, 11, 1.6), C.leather],
    [rect(10.8, 9, 6.8, 5, 1.2), C.leatherD],
    [circ(14.2, 11.5, 1.1), C.gold],
  ],
  // Ô tô & xe máy: a scooter, the vehicle of the country.
  "Cars & motorbikes": [
    [circ(4.8, 15.4, 2.7), C.ink],
    [circ(15.4, 15.4, 2.7), C.ink],
    [circ(4.8, 15.4, 1), C.steel],
    [circ(15.4, 15.4, 1), C.steel],
    [ell(13.6, 11.4, 4.3, 2.6), C.red],
    [rect(6.4, 12.2, 5, 1.6, 0.6), C.red],
    [seg(1.9, [6.6, 12.8], [5, 5.6]), C.red],
    [seg(1.5, [10.4, 8.6], [16, 8.6]), C.coffee],
    [seg(1.2, [3.2, 4.8], [7.2, 4.8]), C.steelD],
    [circ(4.4, 7.4, 0.95), C.yellow],
  ],
  // Giao hàng & vận chuyển: a delivery truck.
  "Delivery & logistics": [
    [rect(1.6, 4.4, 10.8, 9.6, 0.5), C.orange],
    [rect(12.4, 7.6, 5.8, 6.4, 1), C.blue],
    [rect(13.4, 8.6, 3.6, 2.2, 0.3), C.blueL],
    [circ(5.4, 15.6, 2), C.ink],
    [circ(14.8, 15.6, 2), C.ink],
    [circ(5.4, 15.6, 0.75), C.steel],
    [circ(14.8, 15.6, 0.75), C.steel],
  ],
  // Điện máy & bán lẻ: a television.
  "Electronics & retail": [
    [rect(2, 3.6, 16, 11, 1), C.ink],
    [rect(3.2, 4.8, 13.6, 8.6, 0.4), C.blue],
    [seg(1.2, [5, 11], [9, 6.4]), C.blueL],
    [seg(1.5, [10, 14.6], [10, 16.6]), C.steelD],
    [seg(1.3, [6.2, 17.2], [13.8, 17.2]), C.steelD],
  ],
  // Nhà thuốc & làm đẹp: a capsule and a cross.
  "Pharmacy & beauty": [
    [seg(5.2, [4.6, 13.6], [9.6, 8.6]), C.red],
    [seg(5.2, [9.6, 8.6], [13.4, 4.8]), C.paper],
    [rect(13.6, 13.2, 4.6, 1.6), C.green],
    [rect(15.1, 11.7, 1.6, 4.6), C.green],
  ],
  // Giải trí: a striped popcorn box at the cinema.
  Entertainment: [
    [circ(6.6, 7, 1.9), C.cream],
    [circ(9.2, 5.6, 2.1), C.cream],
    [circ(11.8, 5.8, 2), C.cream],
    [circ(14, 7.2, 1.8), C.cream],
    [circ(10.2, 7.6, 1.8), C.cream],
    [poly([4.8, 8.2], [15.2, 8.2], [13.6, 18.4], [6.4, 18.4]), C.paper],
    [(x, y) => poly([4.8, 8.2], [15.2, 8.2], [13.6, 18.4], [6.4, 18.4])(x, y) && Math.floor((x - 10 + 100) / 2) % 2 === 1, C.red],
  ],
  // Xăng dầu & đi lại: a fuel pump.
  "Fuel & travel": [
    [rect(3.6, 3, 9, 14.4, 1), C.red],
    [rect(5, 4.6, 6.2, 3.6, 0.4), C.paper],
    [rect(2.6, 16.8, 11, 1.8, 0.4), C.steelD],
    [seg(1.3, [12.6, 11], [16, 12.6], [16, 7]), C.steelD],
    [seg(2, [16, 7.4], [16, 3.8]), C.steel],
  ],
  // Xây dựng: a hard hat.
  Construction: [
    // A taller crown with a raised ridge and a brim that sticks out: a low dome read as a cake.
    [and(ell(10, 12.6, 6.4, 8), above(12.6)), C.yellow],
    [rect(8.9, 4.4, 2.2, 8.2, 0.6), C.yellowD],
    [and(ell(10, 12.6, 6.4, 8), above(12.6), (x) => x < 6.4), C.goldL],
    [rect(1.4, 12.2, 17.2, 2, 0.9), C.orange],
  ],
  // Vật liệu xây dựng: a brick wall, mortar left as gaps.
  "Building materials": [
    [cells([[2, 4], [3, 4], [4, 4], [5, 4], [2, 5], [3, 5], [4, 5], [5, 5], [7, 4], [8, 4], [9, 4], [10, 4], [7, 5], [8, 5], [9, 5], [10, 5], [12, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [12, 5], [13, 5], [14, 5], [15, 5], [16, 5], [17, 5]]), C.brick],
    [cells([[2, 7], [3, 7], [2, 8], [3, 8], [5, 7], [6, 7], [7, 7], [8, 7], [5, 8], [6, 8], [7, 8], [8, 8], [10, 7], [11, 7], [12, 7], [13, 7], [10, 8], [11, 8], [12, 8], [13, 8], [15, 7], [16, 7], [17, 7], [15, 8], [16, 8], [17, 8]]), C.brickD],
    [cells([[2, 10], [3, 10], [4, 10], [5, 10], [2, 11], [3, 11], [4, 11], [5, 11], [7, 10], [8, 10], [9, 10], [10, 10], [7, 11], [8, 11], [9, 11], [10, 11], [12, 10], [13, 10], [14, 10], [15, 10], [16, 10], [17, 10], [12, 11], [13, 11], [14, 11], [15, 11], [16, 11], [17, 11]]), C.brick],
    [cells([[2, 13], [3, 13], [2, 14], [3, 14], [5, 13], [6, 13], [7, 13], [8, 13], [5, 14], [6, 14], [7, 14], [8, 14], [10, 13], [11, 13], [12, 13], [13, 13], [10, 14], [11, 14], [12, 14], [13, 14], [15, 13], [16, 13], [17, 13], [15, 14], [16, 14], [17, 14]]), C.brickD],
  ],
  // Kiến trúc: a drafting compass and the arc it draws.
  Architecture: [
    [and(ring(10, 3.4, 13.4, 14.6), below(15.8), (x) => x > 2.4 && x < 17.6), C.blue],
    [seg(1.5, [10, 3.4], [5.4, 16.6]), C.steel],
    [seg(1.5, [10, 3.4], [13.6, 13.6]), C.steel],
    [seg(1.5, [13.6, 13.6], [14.6, 16.6]), C.yellow],
    [circ(10, 3.2, 1.7), C.gold],
  ],
  // Nội thất: an armchair.
  Furniture: [
    [rect(4, 3.6, 12, 7.6, 2), C.teal],
    [rect(3.4, 10, 13.2, 4.2, 1.4), C.tealL],
    [rect(1.6, 8, 3.2, 7, 1.3), C.teal],
    [rect(15.2, 8, 3.2, 7, 1.3), C.teal],
    [seg(1.2, [4, 15.2], [4, 17.8]), C.wood],
    [seg(1.2, [16, 15.2], [16, 17.8]), C.wood],
  ],
  // Điện tử & gia dụng: a rice cooker, in every kitchen.
  "Electronics & appliances": [
    [rect(3.6, 8.2, 12.8, 9.4, 3), C.porcelain],
    [and(ell(10, 8.8, 6.8, 3.4), above(8.8)), C.paper],
    [seg(1, [3.6, 8.8], [16.4, 8.8]), C.steelD],
    [rect(9, 4.4, 2, 1.4, 0.4), C.ink],
    [rect(7.8, 11.2, 4.4, 2.8, 0.6), C.red],
  ],
  // Máy tính: a laptop.
  Computers: [
    [rect(3.8, 3.8, 12.4, 9, 0.8), C.steelD],
    [rect(4.9, 4.9, 10.2, 6.8, 0.3), C.blue],
    [poly([1.8, 13.4], [18.2, 13.4], [17, 15.8], [3, 15.8]), C.steel],
    [seg(1, [8.6, 14.6], [11.4, 14.6]), C.steelD],
  ],
  // Chuỗi điện máy: a smartphone.
  "Electronics chains": [
    [rect(5.6, 1.8, 8.8, 16.4, 1.6), C.ink],
    [rect(6.8, 3.4, 6.4, 12.4, 0.5), C.tealL],
    [rect(7.6, 4.8, 2, 2, 0.4), C.paper],
    [rect(10.4, 4.8, 2, 2, 0.4), C.paper],
    [rect(7.6, 7.8, 2, 2, 0.4), C.paper],
    [rect(10.4, 7.8, 2, 2, 0.4), C.paper],
    [rect(7.6, 10.8, 2, 2, 0.4), C.paper],
    [rect(10.4, 10.8, 2, 2, 0.4), C.paper],
    [circ(10, 16.9, 0.6), C.steel],
  ],
  // Viễn thông: a transmission tower sending waves.
  Telecom: [
    [seg(1.2, [10, 5.4], [6.4, 18.2]), C.steel],
    [seg(1.2, [10, 5.4], [13.6, 18.2]), C.steel],
    [seg(1, [8.2, 11.4], [11.8, 11.4]), C.steelD],
    [seg(1, [7.2, 15], [12.8, 15]), C.steelD],
    [circ(10, 4.6, 1.4), C.red],
    [ring(10, 4.6, 3, 4.1, 140, 180), C.blue], [ring(10, 4.6, 3, 4.1, -180, -140), C.blue],
    [ring(10, 4.6, 3, 4.1, -40, 40), C.blue],
    [ring(10, 4.6, 5.4, 6.5, 145, 180), C.blueL], [ring(10, 4.6, 5.4, 6.5, -180, -145), C.blueL],
    [ring(10, 4.6, 5.4, 6.5, -35, 35), C.blueL],
  ],
  // Cơ quan nhà nước: a public building, columns under a pediment, the red flag with its star on top.
  Government: [
    [rect(9.6, 1.2, 0.9, 5), C.steelD],
    [rect(10.4, 1.2, 5.2, 3.2), C.red],
    [circ(13, 2.8, 0.75), C.gold],
    [poly([10, 5.4], [18.4, 9.4], [1.6, 9.4]), C.gold],
    [rect(3.4, 9.4, 13.2, 6.8), C.cream],
    [rect(4, 9.6, 1.9, 6.4), C.crust], [rect(7.4, 9.6, 1.9, 6.4), C.crust],
    [rect(10.7, 9.6, 1.9, 6.4), C.crust], [rect(14.1, 9.6, 1.9, 6.4), C.crust],
    [rect(1.6, 16, 16.8, 2.2), C.crustD],
  ],
  // Đại học: a graduation cap.
  Universities: [
    [poly([5.6, 9.6], [14.4, 9.6], [14.4, 13.4], [10, 15], [5.6, 13.4]), C.navyD],
    [poly([10, 3.6], [18.6, 7.8], [10, 12], [1.4, 7.8]), C.navy],
    [seg(0.9, [10, 7.8], [16.2, 9.6], [16.2, 13.4]), C.gold],
    [rect(15.3, 13.2, 1.8, 2.8, 0.4), C.gold],
  ],
  // Thời trang: a T-shirt.
  Fashion: [
    [poly([6.4, 3.4], [8.4, 3.4], [10, 4.9], [11.6, 3.4], [13.6, 3.4], [18.2, 7], [16.2, 10.2], [14.6, 9.2], [14.6, 17.6], [5.4, 17.6], [5.4, 9.2], [3.8, 10.2], [1.8, 7]), C.coral],
    [seg(1, [5.4, 9.2], [6.2, 7.4]), C.redD],
    [seg(1, [14.6, 9.2], [13.8, 7.4]), C.redD],
  ],
  // Vàng bạc & trang sức: gold bars, stacked.
  Jewelry: [
    [poly([3, 12.4], [8.8, 12.4], [9.8, 17.2], [2, 17.2]), C.gold],
    [poly([11.2, 12.4], [17, 12.4], [18, 17.2], [10.2, 17.2]), C.gold],
    [poly([7.1, 6.4], [12.9, 6.4], [13.9, 11.2], [6.1, 11.2]), C.gold],
    [rect(3, 12.4, 5.8, 1.2), C.goldL],
    [rect(11.2, 12.4, 5.8, 1.2), C.goldL],
    [rect(7.1, 6.4, 5.8, 1.2), C.goldL],
  ],
  // Trung tâm thương mại: a mall, glass floors over the entrance.
  Malls: [
    [rect(2.4, 5.8, 15.2, 12.6, 0.3), C.paper],
    [rect(1.8, 4, 16.4, 2.2, 0.4), C.purple],
    [(x, y) => rect(3.8, 7.6, 12.4, 5.4)(x, y) && Math.floor(x - 3.8) % 3 !== 2 && Math.floor(y - 7.6) !== 2, C.blueL],
    [rect(7.8, 14.2, 4.4, 4.2), C.blue],
  ],
  // Mắt kính: a pair of glasses.
  Eyewear: [
    [circ(6, 11.4, 2.6), C.glass],
    [circ(14, 11.4, 2.6), C.glass],
    [ring(6, 11.4, 2.5, 3.7), C.wood],
    [ring(14, 11.4, 2.5, 3.7), C.wood],
    [seg(1.1, [9.4, 10.4], [10.6, 10.4]), C.wood],
    [seg(1.1, [2.6, 10], [1.2, 7.6]), C.wood],
    [seg(1.1, [17.4, 10], [18.8, 7.6]), C.wood],
  ],
  // Mẹ & bé: a baby bottle.
  "Mom & baby": [
    [ell(10, 4.2, 1.7, 2.2), C.crust],
    [rect(6.8, 5.8, 6.4, 2.2, 0.5), C.pink],
    [rect(6.4, 8, 7.2, 10.2, 1.8), C.blueL],
    [rect(6.4, 12.2, 7.2, 6, 1.8), C.paper],
    [seg(1, [7.4, 10], [9, 10]), C.blue],
    [seg(1, [7.4, 13.4], [9, 13.4]), C.blue],
  ],
  // Thú cưng: a paw print.
  Pets: [
    [ell(10, 13.2, 4.2, 3.5), C.wood],
    [ell(5.3, 8.6, 1.6, 2), C.wood],
    [ell(8.4, 5.6, 1.7, 2.1), C.wood],
    [ell(11.6, 5.6, 1.7, 2.1), C.wood],
    [ell(14.7, 8.6, 1.6, 2), C.wood],
  ],
  // Tài chính & đầu tư: bars and a rising line.
  "Finance & investing": [
    [rect(3.4, 13.4, 3, 4.8, 0.3), C.greenD],
    [rect(8.5, 10.4, 3, 7.8, 0.3), C.green],
    [rect(13.6, 7.4, 3, 10.8, 0.3), C.green],
    [seg(1.2, [2.6, 10.2], [7.6, 6.2], [10.6, 7.8], [15.6, 3.2]), C.gold],
    [poly([17.6, 1.6], [13.8, 2.2], [17, 5.4]), C.gold],
  ],
  // Bảo hiểm: a shield with a tick, what a policy promises.
  Insurance: [
    [poly([10, 1.6], [17, 4.2], [16.6, 10.4], [10, 18.4], [3.4, 10.4], [3, 4.2]), C.blue],
    [poly([10, 1.6], [17, 4.2], [16.6, 10.4], [10, 18.4]), C.navy],
    [seg(1.6, [6.4, 9.8], [9, 12.4], [13.8, 6.8]), C.paper],
  ],
  // Chứng khoán: candlesticks on the price board, green up and red down.
  Securities: [
    [seg(0.5, [4.4, 7.4], [4.4, 16.6]), C.greenD],
    [rect(3, 9.4, 2.8, 5.6, 0.3), C.green],
    [seg(0.5, [10, 3.6], [10, 13.8]), C.redD],
    [rect(8.6, 5.6, 2.8, 6, 0.3), C.red],
    [seg(0.5, [15.6, 2], [15.6, 11.6]), C.greenD],
    [rect(14.2, 3.6, 2.8, 6.2, 0.3), C.green],
    [rect(1.8, 17.6, 16.4, 1, 0.4), C.ink],
  ],
  // Phần mềm & ứng dụng: a grid of app icons.
  "Software & apps": [
    [rect(2.6, 2.6, 6.6, 6.6, 1.8), C.blue],
    [rect(10.8, 2.6, 6.6, 6.6, 1.8), C.coral],
    [rect(2.6, 10.8, 6.6, 6.6, 1.8), C.green],
    [rect(10.8, 10.8, 6.6, 6.6, 1.8), C.gold],
  ],
  // Ngân hàng: a bank card with its chip.
  Banks: [
    [rect(1.8, 4.6, 16.4, 11, 1.4), C.blue],
    [rect(1.8, 6.6, 16.4, 1.8), C.navy],
    [rect(4, 9.6, 3.6, 2.8, 0.5), C.gold],
    [seg(1, [4.2, 13.8], [12.4, 13.8]), C.blueL],
  ],
  // Công nghệ: a terminal window with a prompt.
  Tech: [
    [rect(1.8, 3.2, 16.4, 13.6, 1.2), C.ink],
    [rect(1.8, 3.2, 16.4, 2.4, 1.2), C.inkL],
    [circ(3.9, 4.4, 0.65), C.red],
    [circ(5.9, 4.4, 0.65), C.yellow],
    [circ(7.9, 4.4, 0.65), C.green],
    [seg(1.2, [4.8, 8.4], [7.4, 10.6], [4.8, 12.8]), C.green],
    [seg(1.1, [9, 12.8], [12.8, 12.8]), C.paper],
  ],
};

// ---- Sample every scene onto the grid.
const palette = [];
const colourIndex = (c) => { let k = palette.indexOf(c); if (k < 0) { k = palette.length; palette.push(c); } return k; };
const icons = {};
for (const [name, layers] of Object.entries(ICONS)) {
  const dots = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    let hit = 0; const count = new Map();
    for (let v = 0; v < SAMPLES; v++) for (let u = 0; u < SAMPLES; u++) {
      const x = i + (u + 0.5) / SAMPLES, y = j + (v + 0.5) / SAMPLES;
      let c = null;
      for (const [f, col] of layers) if (f(x, y)) c = col;
      if (c) { hit++; count.set(c, (count.get(c) || 0) + 1); }
    }
    const a = hit / SAMPLES ** 2;
    if (a < CUT) continue;
    // The colour most samples agree on: averaging two materials would make a muddy edge.
    const c = [...count].sort((p, q) => q[1] - p[1])[0][0];
    const r = R0 + (R1 - R0) * Math.min(1, (a - CUT) / (1 - CUT));
    dots.push([i, j, Math.round(r * 100) / 100, colourIndex(c)]);
  }
  icons[name] = dots;
}

const out = join(root, "web/src/content/nganh-dots.json");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify({ size: N, palette, icons }) + "\n");
console.log(`nganh: ${Object.keys(icons).length} icons, ${Object.values(icons).reduce((n, d) => n + d.length, 0)} dots, ${palette.length} colours → ${out.slice(root.length + 1)}`);
