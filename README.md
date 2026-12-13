# Lantern shop

A tiny Canvas 2D example for a game shop. Switch the weather over a still cabin and hear three separate UI cues. Plain JavaScript, no packages, no server.

![Lantern shop with a transparent rain layer over a cabin](preview.png)

## Run locally

Choose **Code → Download ZIP**, extract the folder and open **index.html** in Chrome or Edge. Click **Embers** to change the layer. **Buy tea** plays local sounds only. No account or payment is involved.

## How it works

* Each transparent PNG sheet has 8 columns and 4 rows. The source rectangle for frame `n` starts at `(128 * (n % 8), 128 * Math.floor(n / 8))`.
* At 16 fps the 32 frames repeat every two seconds. Use elapsed time instead of advancing on every browser repaint. All six tiles share a clock. The canvas clips the bottom row.
* **Pause** holds the current frame. A system preference for reduced motion starts the demo paused.
* The three WAVs play from one button click. Adjust the 480 ms spacing in `shop.js` to match the rhythm of your menu.

To use your own work, replace `cabin.png` with a 384 × 216 background and swap either sheet for a transparent 1024 × 512 PNG with the same frame layout. Replace the short WAV files using their original names.

## Assets and usage

This example uses the free samples from two tools by the same publisher, who sells the full versions.

* [Weather Forge](https://mibukit.itch.io/weather-forge) provides Drizzle and Embers. The paid editor includes 12 effects.
* [Chime Cart](https://mibukit.itch.io/chime-cart) provides the shop, coin and purchase cues. The paid editor includes 72 sounds.

[Get both editors in Lantern Shop Kit on Gumroad](https://kittster14.gumroad.com/l/lantern-shop-kit) for $7.90. It includes all 72 sounds, all 12 effects and this free example in one ZIP. If you already own both editors, you have all the paid content.

You may use, modify and share the HTML and JavaScript, including in commercial games. You may use the bundled weather sheets and WAVs inside personal and commercial projects without credit. Do not resell or redistribute them as standalone assets. The cabin and screenshot are for demonstrating this example only. You may fork and share this complete example with this notice intact. Provided as is, without warranty.

Generative AI wrote the code, copy and procedural designs. The sound cues were synthesized programmatically.