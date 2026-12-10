# Next 1,000 words: how to rebuild the list

`score.py` scores every candidate; `select.py` applies the editorial rules and writes `../NEXT1000_READING.json`. Method and results: [docs/NEXT1000_READING_RESEARCH.md](../../docs/NEXT1000_READING_RESEARCH.md).

Committed inputs: `exclude.json` (editorial exclusions with reasons), `nc_y1.txt`, `nc_y2.txt`, `nc_y34.txt` (England's national curriculum lists), `yle_movers.txt`, `yle_flyers.txt` (Cambridge YLE wordlists), `workbook_deferred.json` (the 343 workbook words set aside in October).

Downloaded inputs, not committed (third-party data), go in `sources/`:

| File | From |
|---|---|
| `cpb-lex.txt` | https://raw.githubusercontent.com/williamhoza/personal-website/HEAD/toddler-chatbot/sentence-generation/cpb-lex.txt (top 5,000 CPB-Lex word forms) |
| `subtlex_us.csv`, `AoA_ratings_kup.csv`, `AoA_ratings_bry.csv` | `pip download --no-deps lftk==1.0.9`, folder `lftk/resources/` |
| `sw_fry_1000.rda`, `sw_dolch.rda` | https://raw.githubusercontent.com/trinker/lexicon/master/data/ |

Needs Python with `wordfreq`, `lemminflect`, `pyreadr`, and Node (to read `content.js`). Run `python3 score.py && python3 select.py` in this folder.
