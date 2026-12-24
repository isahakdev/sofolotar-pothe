# বীজ থেকে ফুল — সফলতার পথে (From Seed to Flower)

Interactive growth-journey website inspired by a daisy photo and the Bengali line
"সফলতা আসার আগে কিছু ব্যর্থতা থাকবেই" (Before success, there will be some failures).

- Stages: বীজ (seed = failure) → অঙ্কুর (sprout = effort) → কুঁড়ি (bud = patience) → ফুল (flower = success)
- Full English/Bengali toggle (English first), light/dark theme toggle, phone-first
- Interactive stage timeline, verified failure-to-success stories, growth-mindset lessons,
  daily habit checklist (localStorage), sourced quotes carousel, FAQ
- **Article library: 100 realistic Bengali articles** (added 2026-12-22 per user:
  "আর্টিকেল আকারে এটা প্রকাশ করতে পারো", "একদম বাস্তববাদী হতে হবে", "আর্টিকেল একশোটার মতো থাকবে")
  in 5 categories × 20 — ব্যর্থতা (Failure), ধৈর্য (Patience), অভ্যাস (Habits),
  সফলতার গল্প (Success Stories), মনোভাব (Mindset). Search + category filter,
  full-text reader modal with prev/next, load-more pagination (12 at a time).
  Articles live in `app/articles.ts`, generated from grounded templates with a
  distinct verified fact/idea per article; myths flagged (Edison "10,000",
  Sanders "1,009", "21 days to form a habit"). Titles/summaries/UI in BN+EN;
  full article body in Bengali (noted in EN mode).
- Next.js static export, basePath `/sofolotar-pothe`

## Run
```bash
npm install
npm run dev    # local preview (note basePath)
npm run build  # static export to out/
```

## Sources (facts & quotes checked 2026-12-22)
- Edison filament experiments / myth of the "10,000 failures" count:
  https://www.smartbrief.com/original/why-thomas-edisons-greatest-invention-wasnt-lightbulb
  https://www.itechguides.com/9-influential-inventors-who-failed-multiple-times-before-reaching-success/
- J.K. Rowling, 12 publisher rejections, Bloomsbury £2,500 (1996), published 1997:
  https://www.bonhams.com/auction/26013/lot/142/rowling-jk-harry-potter-and-the-philosophers-stone-first-edition-first-impression-inscribed-by-the-author-to-bryony-who-is-the-most-important-person-ive-ever-met-in-a-signing-queue-and-the-first-person-ever-to-see-merit-in-harry-potter-with-huge-underlined-4-times-thanks-jk-rowling-on-the-dedication-leaf-bloomsbury-1997/
- Jack Ma rejections (his own account), Alibaba 1999, 2014 IPO:
  https://www.entrepreneur.com/leadership/how-jack-ma-overcame-his-7-biggest-failures/275969
  https://matrix-e.com/blog/jack-ma-30-rejections-alibaba-story/
- Soichiro Honda, 3 of 50 piston rings, bombing/earthquake, Honda Motor 1948:
  https://failforward.cc/story/soichiro-honda
  https://failurepledge.com/stories/soichiro-honda
- Harland Sanders timeline; "1,009 rejections" unsupported:
  https://rappingsports.com/colonel-sanders-myth
  https://www.wellmentored.com/stories/a-pressure-cooker-in-the-car
- Growth mindset (Carol Dweck, Stanford):
  https://gender.stanford.edu/news/understanding-mindset-success
- Quotes with attribution (Rowling Harvard 2008, Ford 1922, Honda, Jobs Stanford 2005,
  James Clear 2018, Beckett 1983); misattributed Churchill lines deliberately excluded:
  https://addicted2success.com/quotes/failure-quotes/
  https://pureblesing.com/motivational-quotes-for-success/

## Photos
Real photos (daisy, seed, sprout, bud) found via image search, visually verified,
compressed and embedded as `public/images/*.svg` data-URIs for text-only push.

## Update 2026-12-22 (no quantity mentions + plant science articles)
- Per user: "এখানে কোন কোয়ান্টিটি মানে সংখ্যার উল্লেখ করিও না" — removed all
  quantity/count presentation from UI: hero stats are now icon+label (no
  numbers), article heading/lead no longer state totals, category chips show
  no counts, no "shown/total" line, no reading-time, no stage numbers, no
  habit progress % or x/y counter, headings no longer say how many
  stages/lessons. Factual dates/measurements inside stories/articles remain
  where needed for realism.
- Per user: keep writing more articles, completely realistic, about plants,
  beautifully and scientifically. Added a new article category
  উদ্ভিদ বিজ্ঞান (Plant Science) with 31 new Bengali articles (internal count)
  covering germination, seed dormancy, photosynthesis, chlorophyll, stomata,
  roots, root hairs, soil, soil pH, transpiration, phototropism, pollination,
  bees, seed dispersal, seasons/leaf fall, watering, fertilizer (NPK),
  compost, pruning, cuttings, trees & carbon, mangroves/Sundarbans, rice,
  jute, tea, daisy structure, medicinal plants (with caution), indoor-plant
  air myth, urban trees, plant diseases, weeds. BN/EN titles+summaries, full
  Bengali body, search/filter/reader unchanged.
- Plant-science sources (established botany, consulted as reference):
  Encyclopaedia Britannica (photosynthesis, germination, pollination),
  Royal Botanic Gardens Kew (plant science & pollinators),
  Royal Horticultural Society (watering, pruning, soil pH, compost),
  USDA / university extension guidance (fertilizer, soil, plant disease),
  FAO (rice, jute, mangroves), NASA/urban forestry research (urban heat).
  No exaggerated claims; indoor-plant air-purification and medicinal-plant
  articles explicitly flag limits/caution.
- Build re-verified: `npm run build` ✓ static export (basePath
  `/sofolotar-pothe`); exported HTML checked for plant category and absence
  of count headings. node_modules/.next/out removed.
- Status: still PENDING APPROVAL, proposed repo `sofolotar-pothe`.
  Nothing pushed/deployed.

## Update 2026-12-22 (more plant-science articles, still no quantity mentions)
- Per user: keep writing more articles, completely realistic, science-based
  about plants, beautifully written; no quantity/count mentions in
  presentation. Added a fresh batch of new উদ্ভিদ বিজ্ঞান (Plant Science)
  articles on topics not previously covered: tissue culture, hydroponics,
  bamboo (grass family, rhizomes, gregarious flowering), banana
  (parthenocarpy, triploidy, suckers, Panama disease risk), potato & onion
  (tuber vs bulb, greening/solanine caution), seed banks (orthodox vs
  recalcitrant seeds), roots & soil erosion, shade tolerance, salty soil &
  coastal crops, aquatic plants & water hyacinth, dodder/স্বর্ণলতা
  (parasitic plant, haustoria), ferns (spores, prothallus, alternation of
  generations). BN/EN titles+summaries, full Bengali body, practical
  takeaway and misconception flags in each; article-library lead updated
  qualitatively, still no counts anywhere in UI.
- Same new articles added to the preview Space `biij-theke-phul-pribhiu`
  (full BN+EN bodies following its existing plant-article pattern; the
  preview also gained the previously missing mangrove/Sundarbans, rice,
  jute and tea articles for consistency, plus a plant-article source note)
  and to the article PDF
  `~/workspace/goals/github/files/sofolotar-pothe-article/sofolotar-pothe-article.pdf`
  (full-length Bengali plant pages regenerated from its editable source,
  no page numbers/serial numbers/count mentions).
- Additional sources for the new batch (consulted 2026-12-22):
  University of Missouri Extension — hydroponic farming:
  https://extension.missouri.edu/publications/g6986
  University of Alaska Fairbanks Extension — green potatoes & solanine:
  https://www.uaf.edu/ces/publications/database/food/files/pdfs/FGV-00337-GreeningofPotatoes.pdf
  Florabank Guidelines Module 9 — seed drying & storage (with Royal Botanic
  Gardens Kew, Millennium Seed Bank):
  https://www.greeningaustralia.org.au/publications/florabank-guidelines-module-9-seed-drying-and-storage/
  Janzen, D.H. (1976) — Why bamboos wait so long to flower,
  Annual Review of Ecology and Systematics.
  Washington State University Hortsense — dodder (Cuscuta spp.):
  https://hortsense.cahnrs.wsu.edu/fact-sheet/weeds-dodder-cuscuta-spp/
  Encyclopaedia Britannica — lower vascular plants / fern reproduction;
  FAO & peer-reviewed work on soil salinity in coastal Bangladesh;
  research on water hyacinth as an invasive aquatic plant;
  established botany references for tissue culture (totipotency,
  auxin/cytokinin balance), banana parthenocarpy/triploidy, shade
  tolerance and root/soil-erosion processes.
- Build re-verified: `npm run build` ✓ static export (basePath
  `/sofolotar-pothe`); new plant titles present in exported output.
  node_modules/.next/out removed.
- Status: still PENDING APPROVAL, proposed repo `sofolotar-pothe`.
  Nothing pushed/deployed.

## Update 2026-12-22 (much longer articles — "আরো বড় বড় হবে")
- Per user, every article body was expanded into a long, structured,
  realistic Bengali article: introduction, core verified fact, deep
  explanation, real-life example, science/research, cause-and-effect,
  common misconceptions (flagged in a callout), practical steps,
  self-check questions, cautions/limits and a conclusion.
- Plant-science articles additionally carry topic-specific botany
  sections (germination, dormancy, photosynthesis, chlorophyll,
  stomata, roots, soil/pH, transpiration, phototropism, pollination,
  bees, seed dispersal, seasons, watering, fertiliser, compost,
  pruning, cuttings, carbon, mangroves/Sundarbans, rice, jute, tea,
  daisy structure, medicinal plants, indoor-plant air myth, urban
  trees, plant diseases, weeds, tissue culture, hydroponics, bamboo,
  banana, potato/onion, seed banks, erosion, shade plants, salinity,
  aquatic plants, dodder, ferns).
- Reader UI renders subheadings, misconception callouts and step lists
  with comfortable long-form typography; opening/switching an article
  scrolls the reader back to the top. Search/filter, BN/EN
  titles/summaries, light/dark and phone-first layout unchanged.
- No quantity/count mentions in presentation (standing user rule).
- Build re-verified: `npm run build` ✓ static export (basePath
  `/sofolotar-pothe`); expanded article text present in exported output.
  node_modules/.next/out removed.
- Status: still PENDING APPROVAL, proposed repo `sofolotar-pothe`.
  Nothing pushed/deployed.


## Update 2026-12-24 (professional navbar & footer)
- Sticky professional navbar: logo + title/subtitle, section links with
  active-section highlighting, EN/বাংলা segmented toggle, light/dark toggle,
  working mobile hamburger menu (animated, closes on tap/Escape/resize),
  shadow on scroll, skip-to-content link, smooth scroll with scroll offset.
- Professional footer: author credit (Isahak Ali), explore/stages links,
  GitHub/LinkedIn/email connect links (no WhatsApp), copyright line.
- Back-to-top button, focus-visible outlines, phone-first spacing polish.
- English-first UI with Bengali toggle kept; article bodies remain Bengali;
  content and real photos unchanged. Static export, basePath
  `/sofolotar-pothe`, deployed to GitHub Pages (gh-pages).
