# Native Coast Fence Visualiser

A 3D fence layout visualiser built as a white-label concept (currently branded "Native Coast"). Customers plan a fence around a house in the browser, get a guide price and book a free site survey.

**Live:** https://ntc-visualiser.vercel.app

## Features

- **House in the middle, fence all around.** A modern flat-roof home (a cedar-clad block and a white rendered block, glass doors, a deck, planters and round trees) sits on its plot, with a garden, path, driveway and street. You can rotate the view and reset the camera.
- **Layout.** Full perimeter, front + sides, back + sides, or front only. The fenced length in metres follows the layout (about 79 m for a full perimeter).
- **Fence and price.** Picket, Herringbone, Wired and Geometric slat at Hollin Fencing's prices per metre, plus Composite panel (horizontal boards between square aluminium posts) at a placeholder price, all including posts, fixings and fitting. The rate is the 100 m rate ($105, $245, $72, $205, $165), dropping to the 1000 m rate ($92, $215, $63, $180, $145) from 1000 m.
- **Colour and height.** White (painted), Black (opaque stain), Western Red Cedar or Espresso; 0.9 m to 1.8 m. Composite panel also has a post colour: black, brown or white. Herringbone comes in one finish. Colour and height don't change the price.
- **Gates and extras.** A walk-through gate on the path, a double driveway gate, decorative post caps and solar post lights.
- **Day and evening lighting.** In the evening the house windows, porch lights and post lights glow.
- **Snapshot.** Add an image of your design to the enquiry.
- **Booking flow.** Book a free site survey with your name, mobile number, city, ZIP code and a preferred time to call.
- **US English UI and US dollar pricing**, white-label branding set in the `BRANDS` config. The catalogue and per-metre prices are in `FENCE`, and the plot size is in `PLOT`.
- **Mobile-first.** The layout is responsive and works on phones.

The earlier front-door configurator is still in the code, switched off with `DOORS_ENABLED = false`.

## Realistic version

**Live:** https://ntc-visualiser.vercel.app/realistic (`realistic.html`)

This version has the same designer, pricing and booking flow, with a more photoreal renderer:

- **Real lighting.** HDRI skies and studio light replace the generated room environment.
- **Scanned materials.** PBR texture sets (colour, normal and roughness maps) for oak veneer, stone cladding, sandstone, plaster, pavers and floor tiles. The oak is desaturated in the browser and tinted to each finish, so every wood option keeps its colour.
- **Real glass.** Transmissive, refractive glass, so you can see the hallway through clear panels.
- **Rounded edges, ambient occlusion and bloom.** Bevelled geometry, GTAO and gentle bloom for the evening lights, with neutral tone mapping so finish colours stay accurate.
- **Photo render.** The ✦ button path-traces the current design with [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer). It takes about 30–40 s, then the image is denoised and can be downloaded. The render is also added to the fence enquiry.
- **Lighter mode for slower phones.** It lowers the pixel ratio, turns off ambient occlusion and uses fewer path-tracing samples.

The classic page links to the realistic one and back.

### Asset credits

The HDRIs and textures in `assets/` are from [Poly Haven](https://polyhaven.com) and are CC0 (public domain). They are `kloofendal_48d_partly_cloudy_puresky`, `studio_small_09`, `oak_veneer_01`, `castle_wall_slates`, `marble_01`, `painted_plaster_wall`, `interlocking_concrete_pavers` and `large_floor_tiles_02`.

## Tech

The app is two static pages, `index.html` and `realistic.html`, with no build step.

- three.js `0.170.0`, loaded from jsDelivr through an import map
- Google Fonts: Manrope
- Hosted on Vercel; `vercel.json` sets clean URLs and no-cache headers

## Run locally

Serve the folder with any static server, for example:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then open http://localhost:8000.
## Deploy

The repo is connected to Vercel. Every push to `main` deploys to production. To deploy by hand:

```bash
npx vercel deploy --prod
```
