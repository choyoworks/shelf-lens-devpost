---
status: approved
---

# Design brief — Shelf Lens

## The one spatial moment
The learner wants real-time translation and price comparison. In the default shopping scenario, the shopper selects two foreign-language shelf tags and reads each translation next to its product. Once both are selected, the Lens shows which pack costs less per 100 g.

## Why it belongs on glasses
- The overlay puts each label beside its product, where the shopper is already looking.
- A shopper can hold a basket with one hand and select a tag with the other.

## Product or overlay
- Type: overlay.
- In the real version, the Lens would read the product name, weight and displayed price from the selected label.
- The preview uses a virtual shelf and two fixed Japanese sample tags, 米 500 g at ¥298 and 米 1 kg at ¥548. Pinching a tag displays its stored Chinese translation. The Lens calculates unit prices from the sample weights and prices. Label the values as samples. (default)

## Where things live
- The shopper looks slightly down at two tags anchored to the shelf, about 95 cm ahead and 20 cm below eye level. The tags are 28 cm apart. (default)
- Each selected tag gets a translation card above it, about 20 × 9 cm. The card shows the Chinese product name, net weight and total price. (default)
- The comparison sits between the tags, slightly below them. Both products and the comparison are visible from the starting position. (default)

## Hands and input
- Pinch a tag to reveal its card. Each tag has a generous hit area and highlights when aimed at. (default)
- Pinch Clear to hide both cards and reset. In the preview, clicking acts as a pinch. (default)

## When things show
- Initially show the two tags and a short selection prompt. Show a card only after its tag is selected. (default)
- Once both tags are selected, show each unit price and identify the lower one. Show Clear alongside the comparison. (default)
- All task feedback stays by the shelf. (default)

## Done criteria
Each one can be checked in Lens Studio's preview.

1. Start in front of the shelf with both sample tags visible and selectable.
2. Pinch the ¥298 tag and see the Chinese product name, 500 g and ¥298 beside that tag.
3. Pinch the ¥548 tag and see its translation and total price. The comparison shows ¥59.60 and ¥54.80 per 100 g and identifies the 1 kg pack as cheaper per 100 g.
4. Move slightly to one side. Each card stays attached to its own shelf tag.
5. Pinch Clear. Both translations and the comparison disappear. Repeat the flow from either tag.

## Out of scope
- The preview covers two fixed tags and one same-currency, same-unit comparison. Live OCR, live translation, online merchant prices, currency conversion and payments are future work.

## Risks and open questions
- Real label recognition, latency and readability in a store need device testing. The preview exercises placement, interaction and comparison logic.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources

