# Asset Sources

The product/interior files below were downloaded on 2026-08-11 from the official 81 Market WordPress media library. The exterior mural was downloaded from a public photo posted by the official 81 Market Facebook page. [VERIFIED — source inspection and download log] No file is hotlinked in the demo. [VERIFIED — current code and production-build audit]

| Local original | Exact source URL | Verified subject | Intended use | Notes / caution |
|---|---|---|---|---|
| `assets/originals/exterior-mural.jpg` | Stable official post: `https://www.facebook.com/photo/?fbid=734944052062306&set=a.431969209026460` · Observed delivery URL: `https://scontent.feau1-1.fna.fbcdn.net/v/t39.30808-6/428610567_734944045395640_6102071726766079742_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=LaQYxn_ktCEQ7kNvwFJ75el&_nc_oc=AdpE5a54FNuBCnCVLZZQR4uyrBRpYAwW82MloUZ49PlqVX_OlFEKc35hyqvRWqQ5ZCc&_nc_zt=23&_nc_ht=scontent.feau1-1.fna&_nc_gid=zPsk7qj2K3L_SnwQkEBQ4Q&_nc_ss=7b289&oh=00_AQE0RqZTt1rMEZxUMl0jG1kJszeRVRb_a-emDNup8Tr3Ag&oe=6A8170BC` | 81 Market exterior wall with a white, lake-labeled Waupaca Chain O’Lakes mural and a group gathered below it [VERIFIED — official post and visual inspection] | Full-bleed homepage hero, mobile art direction, local social/share and Store-schema image [VERIFIED — current implementation] | Official page photo posted Feb. 21, 2024 and still used as the page profile image on 2026-08-11. Identifiable adults appear; the demo assigns no names or roles. Client permission is still required before live reuse. [VERIFIED — source inspection] [INFERRED — rights caution] |
| `assets/originals/81-market-logo.png` | `https://the81market.wordpress.com/wp-content/uploads/2022/08/whitelogo-2.png` | Monochrome EIGHT ONE / 81 / MARKET wordmark [VERIFIED — visual inspection] | Header/footer wordmark and favicon derivation [INFERRED — design use] | Official asset; preserve proportions. [VERIFIED — source] |
| `assets/originals/candle-display.jpg` | `https://the81market.wordpress.com/wp-content/uploads/2022/08/279961897_1312297039173873_1865928903136552552_n.jpg` | Candles, book, and home-goods display inside the market [VERIFIED — visual inspection] | Gifts/décor category image [INFERRED — design use] | Person-free authentic business image. [VERIFIED — image content] |
| `assets/originals/olive-oils.jpg` | `https://the81market.wordpress.com/wp-content/uploads/2022/08/oil.jpg` | 81-branded flavored olive-oil bottles [VERIFIED — visual inspection] | Gourmet-category and brand reference [INFERRED — design use] | Person-free, business-specific product image. [VERIFIED — visual inspection] |
| `assets/originals/gift-basket.jpg` | `https://the81market.wordpress.com/wp-content/uploads/2022/08/basket1.jpg` | Gourmet gift basket with 81-branded oil, pasta, dip, and sauce [VERIFIED — visual inspection] | Gift/gourmet category image [INFERRED — design use] | Person-free authentic business image. [VERIFIED — image content] |
| `assets/originals/lake-products.jpg` | `https://the81market.wordpress.com/wp-content/uploads/2022/08/products.jpg` | Home/dog décor and gift display [VERIFIED — visual inspection] | Décor/unique-finds category image [INFERRED — design use] | Filename is legacy; visible subject governs alt text. [VERIFIED — image inspection] |
| `assets/originals/sip-shop.jpg` | `https://the81market.wordpress.com/wp-content/uploads/2022/08/openbarwithfriends-2.jpg` | Group of adult customers seated with drinks in the 81 Market interior [VERIFIED — visual inspection] | Live “Sip & Shop” atmosphere image [VERIFIED — current implementation] | Identifiable people; use only as official published atmosphere imagery, never identify individuals. [INFERRED — privacy-safe presentation] |
| `assets/originals/bar-interior.jpg` | `https://the81market.wordpress.com/wp-content/uploads/2022/08/bar.jpg` | Adult holding a drink behind the 81 Market bar [VERIFIED — visual inspection] | Research reference only [INFERRED — design use] | Person is not labeled on the page; do not present as owner/staff. [VERIFIED — missing caption] |
| `assets/originals/event-space-2026.jpg` | `https://the81market.wordpress.com/wp-content/uploads/2026/01/image000000-1-edited.jpg` | Portrait inside 81 Market, uploaded January 2026 [VERIFIED — visual inspection and URL date] | Research reference only [INFERRED — design use] | Identity is not labeled; do not use as owner/staff proof. [VERIFIED — missing caption] |
| `assets/originals/decor-display.jpg` | `https://the81market.wordpress.com/wp-content/uploads/2022/08/decore.jpg` | Warm neutral décor display with signs, florals, and candles [VERIFIED — visual inspection] | Supporting décor image [INFERRED — design use] | Person-free authentic business image. [VERIFIED — image content] |

## Responsive derivative register

Every derivative below was generated locally from the corresponding untouched original with Lanczos resampling and stripped metadata. AVIF is the preferred compact source and JPEG is the fallback; the available native encoders did not include WebP output. [VERIFIED — local encoder and metadata audit, 2026-08-11]

| Public derivative files | Verified dimensions | Source URL continuity | Intended use |
|---|---|---|---|
| `public/images/exterior-mural-{960,1440,1920}.{avif,jpg}`; `public/images/exterior-mural-mobile-{480,720,864}.{avif,jpg}` | Desktop: 960×540, 1440×810, 1920×1080. Mobile: 480×854, 720×1280, 864×1536. Both formats at every size. [VERIFIED — `ffprobe`] | `https://www.facebook.com/photo/?fbid=734944052062306&set=a.431969209026460` | Eager/high-priority hero with wide and vertical art direction; local `og:image`, Twitter image, and Store-schema image use the 1440px JPEG [VERIFIED — implementation and raw-HTML assertions] |
| `public/images/logo-320.png`; `81-market-logo-{120,240,480}.png` | 320×320; alternates 120×120, 240×240, 480×480 [VERIFIED — `ffprobe` and `sips`] | `https://the81market.wordpress.com/wp-content/uploads/2022/08/whitelogo-2.png` | Responsive header/footer wordmark and local icon source [INFERRED — design use] |
| `public/images/olive-oils-{640,960,1024,1440,1600}.{avif,jpg}` | 640×360, 960×540, 1024×576, 1440×810, 1600×900 in both formats [VERIFIED — `ffprobe` and `sips`] | `https://the81market.wordpress.com/wp-content/uploads/2022/08/oil.jpg` | Gourmet-category and brand reference [INFERRED — design use] |
| `public/images/gift-basket-{640,960,1024,1600}.{avif,jpg}` | 640×360, 960×540, 1024×576, 1600×900 in both formats [VERIFIED — `ffprobe` and `sips`] | `https://the81market.wordpress.com/wp-content/uploads/2022/08/basket1.jpg` | Gift and gourmet category imagery [INFERRED — design use] |
| `public/images/lake-products-{640,960,1024,1600}.{avif,jpg}` | 640×360, 960×540, 1024×576, 1600×900 in both formats [VERIFIED — `ffprobe` and `sips`] | `https://the81market.wordpress.com/wp-content/uploads/2022/08/products.jpg` | Décor and unique-finds category imagery; alt text must describe the visible décor/dog display rather than the legacy filename [VERIFIED — visual inspection] |
| `public/images/sip-shop-{640,960,1024,1440,1600}.{avif,jpg}` | 640×360, 960×540, 1024×576, 1440×810, 1600×900 in both formats [VERIFIED — `ffprobe` and `sips`] | `https://the81market.wordpress.com/wp-content/uploads/2022/08/openbarwithfriends-2.jpg` | “Sip & Shop” atmosphere proof; do not identify the pictured customers [VERIFIED — missing public identities] |
| `public/images/candle-display-{480,640,800,960,1200,1440}.{avif,jpg}` | 480×640, 640×854, 800×1066, 960×1280, 1200×1600, 1440×1920 in both formats [VERIFIED — `ffprobe` and `sips`] | `https://the81market.wordpress.com/wp-content/uploads/2022/08/279961897_1312297039173873_1865928903136552552_n.jpg` | Portrait-format gifts and décor category imagery [INFERRED — design use] |
| `public/images/decor-display-{480,640,800,960,1200}.{avif,jpg}` | 480×858, 640×1142, 800×1428, 960×1714, 1200×2142 in both formats [VERIFIED — `ffprobe` and `sips`] | `https://the81market.wordpress.com/wp-content/uploads/2022/08/decore.jpg` | Portrait-format supporting décor imagery [INFERRED — design use] |

The role-ambiguous portraits `bar-interior.jpg` and `event-space-2026.jpg` were unnecessary for the page and remain research-only without public derivatives. The `sip-shop` group and exterior-mural group are used solely as officially published atmosphere/location imagery, without assigning names or roles. [VERIFIED — publication-scope decision]

## Exterior mural integrity register

SHA-256 hashes were calculated after the first-party download and after every local crop/encode. [VERIFIED — `shasum -a 256`, 2026-08-11]

| File | SHA-256 |
|---|---|
| `assets/originals/exterior-mural.jpg` | `37a4ca933778d0c859da48f43c3447aa7e94278acaef8580efb03e0c97d0c20b` |
| `public/images/exterior-mural-960.avif` | `e039b41212c2286740306cb997c85adde819f57b1084233fc9e810cfe91998f9` |
| `public/images/exterior-mural-1440.avif` | `bdff62bea37c40a3632fc725a06a7629362a1e608091a11d7e4e674840473e0a` |
| `public/images/exterior-mural-1920.avif` | `e1b5918d1a9f79ec15cfc54339de13cdfae8e8be710e8ee0c5b970fdd517d059` |
| `public/images/exterior-mural-960.jpg` | `f8fca05263564d1533dc86615c97d35aeb1cd0fe29c6c242a1f8e550809e692a` |
| `public/images/exterior-mural-1440.jpg` | `6cc250e6a99c9e6611f57f34bff5af6b839eea129d0250a509d9bb4762ea9485` |
| `public/images/exterior-mural-1920.jpg` | `6f3ea434d595379e4c05734d5ed902d12802b5ece3b86977147f24e54a6bd7f8` |
| `public/images/exterior-mural-mobile-480.avif` | `eb7974ca36acaac68b5c7717f4e3c1cbb0c916c242537688a95f4d9bd0fb04de` |
| `public/images/exterior-mural-mobile-720.avif` | `59469bafb676a9183d160d3c4cace0c705379a86fbd54208fda95b3353ffe8fa` |
| `public/images/exterior-mural-mobile-864.avif` | `8e247a178c23f71da3089675e2a00d2d67935c54c447d3ab4e1d30e7dea00dc6` |
| `public/images/exterior-mural-mobile-480.jpg` | `5fba2b15511e101c7b008c43da0426d82999eedeb1a16f8bfd3dd410bdd8fa21` |
| `public/images/exterior-mural-mobile-720.jpg` | `5e0f41eb3ddf5612cd4bc39189b728a03cdbaab28f0df0c4c398a07a3df763bd` |
| `public/images/exterior-mural-mobile-864.jpg` | `cf57c7740e1500b6d6593b54c8a738fe22fbe55f9f3ff3f74db8d14200449da5` |
