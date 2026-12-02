# Product photos

Only the shop's own photos go here. Don't download product images from other websites.

## How to add photos

1. Take a photo of each product on a phone (see the tips below).
2. Name each file after the product `id` in `lib/products.js`, for example `acc-cement.jpg` or `pvc-pipes.jpg`.
   The full list of names is the "Photo file name" column in `Website_Product_Shortlist.csv`.
3. Put the photos in any folder and run:

   ```bash
   npm run photos -- ~/Desktop/shop-photos
   ```

   The script crops each photo to 4:3, resizes it to 1200×900, saves it as WebP in
   `public/products/<category>/<id>.webp`, fills in `image` in `lib/products.js`,
   and lists the products that still have no photo.

iPhone photos in HEIC format need exporting as JPG first. Turning on
Settings → Camera → Formats → "Most Compatible" makes the iPhone save JPGs.

Products without a photo show their category icon instead.

## Photo tips

- Daylight or bright shop light. No flash.
- Plain background: a clean wall, floor or a white sheet.
- Hold the phone sideways (landscape) and fill the frame with the product.
- Brand name and label clearly readable.
- One product type per photo. Stacked bags or a bundle of pipes look good.

## Founder award photos

```bash
npm run photos -- ~/Desktop/award-photos --awards
```

They are saved to `public/founder/awards/`. Then add each one to `ACHIEVEMENTS` in `lib/founder.js`.
