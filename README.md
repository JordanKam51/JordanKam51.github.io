# Jordan Kam — personal website

Source for [jordankam51.github.io/jordan-website](https://jordankam51.github.io/jordan-website/), built with
Jekyll and Tailwind CSS and deployed to GitHub Pages by the workflow in `.github/workflows/jekyll.yml`.

## Editing content

Almost everything lives in `_data/`:

| File | What it controls |
|---|---|
| `_config.yml` | Name, position, bio, research topics, contact links |
| `_data/publications.yml` | Publications (type, authors, venue, DOI / arXiv / Scholar links, video thumbnail) |
| `_data/authors.yml` | Co-author names and homepage links |
| `_data/highlights.yml` | Research & project video cards on the home page |
| `_data/news.yml` | News items |
| `_data/employment.yml`, `honors.yml` | Research experience timeline and honors |

Video loops live in `images/research/` as `<name>.mp4` plus a `<name>.jpg` poster frame.

## Running locally

```bash
bundle install
bundle exec jekyll serve
# open http://localhost:4000/jordan-website/
```

# License
Site design adapted from [Keunhong Park's template](https://github.com/keunhong/keunhong.github.io).
<a rel="license" href="http://creativecommons.org/licenses/by-sa/4.0/"><img alt="Creative Commons License" style="border-width:0" src="https://i.creativecommons.org/l/by-sa/4.0/88x31.png" /></a><br />This work is licensed under a <a rel="license" href="http://creativecommons.org/licenses/by-sa/4.0/">Creative Commons Attribution-ShareAlike 4.0 International License</a>.
