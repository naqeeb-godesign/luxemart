import type { Review } from "@/types";
import { SEED_PRODUCTS } from "./products";
import { createRandom } from "./random";

type Entry = [title: string, body: string, rating: number];

const BY_CATEGORY: Record<string, Entry[]> = {
  "cat-jewellery": [
    ["Even better in person", "The finish is beautiful and it feels properly made. I have worn it every day since it arrived.", 5],
    ["A lovely gift", "Bought for my sister's fortieth. The box alone made her smile.", 5],
    ["Elegant and light", "Slightly smaller than I pictured, though that suits me. Very comfortable.", 4],
    ["Catches the light", "Simple design, well finished edges and no tarnish so far.", 5],
  ],
  "cat-perfumes": [
    ["My new signature", "Lasts from breakfast to the train home. I have been asked about it twice this week.", 5],
    ["Soft and grown up", "Not too sweet. It changes over the first hour, so give it time.", 4],
    ["Gorgeous bottle", "The scent is subtle on me, but the dry down is lovely.", 4],
    ["Already on my second", "I rarely repurchase perfume. This one earned it.", 5],
  ],
  "cat-watches": [
    ["Understated and accurate", "Clean dial, comfortable strap and it keeps perfect time.", 5],
    ["Smart with everything", "Works with a suit and with a jumper. The clasp is a little stiff at first.", 4],
    ["Looks twice the price", "The case is slimmer than expected, in a good way.", 5],
  ],
  "cat-accessories": [
    ["Ageing beautifully", "Three months in and the leather has softened nicely.", 5],
    ["Good weight, neat stitching", "You can tell someone cared about the details.", 5],
    ["Really useful size", "Fits what I need without looking bulky. Colour is a touch darker than the photo.", 4],
  ],
  "cat-beauty": [
    ["Calm skin at last", "No irritation, no heavy scent. A small amount goes a long way.", 5],
    ["Simple and effective", "It does what it says and looks nice by the sink.", 4],
    ["Repurchased", "My partner keeps borrowing mine, so now we have two.", 5],
  ],
  "cat-gifts": [
    ["Perfect present", "Arrived beautifully wrapped and in one piece.", 5],
    ["Makes the room", "Such a small thing, but I notice it every day.", 5],
    ["Well made", "Solid and simple. Would happily buy again.", 4],
  ],
};

const AUTHORS = ["Hannah P.", "Joe M.", "Aisha K.", "Rebecca L.", "Will T.", "Megan D.", "Samuel O.", "Clare W.", "Anita R.", "George F."];
const REVIEWED_UNTIL = Date.UTC(2026, 11, 20, 10);

export const SEED_REVIEWS: Review[] = SEED_PRODUCTS.flatMap((product, index) => {
  const random = createRandom(500 + index);
  const pool = BY_CATEGORY[product.categoryId];
  const start = random.int(0, pool.length - 1);
  return Array.from({ length: product.status === "draft" ? 0 : random.int(2, 3) }, (_, i) => {
    const [title, body, rating] = pool[(start + i) % pool.length];
    return {
      id: `rev-${product.id}-${i + 1}`,
      productId: product.id,
      author: AUTHORS[(index + i * 3) % AUTHORS.length],
      rating,
      title,
      body,
      createdAt: new Date(REVIEWED_UNTIL - (i * 31 + random.int(0, 25)) * 86_400_000).toISOString(),
    };
  });
});

export const TESTIMONIALS = [
  { quote: "The parcel felt like an occasion. The necklace inside was better still.", name: "Hannah P.", detail: "Ophelia Double Pearl Necklace" },
  { quote: "I asked for help choosing a watch for my father. He has not taken it off.", name: "Samuel O.", detail: "Heritage Numeral" },
  { quote: "Strangers have started asking what I'm wearing. I tell most of them.", name: "Clare W.", detail: "Ashes of Amber" },
];
