# Word roads

Real word histories, drawn on a map. Pick one of twelve ancient words, such as "bear", "wheel" or "honey", and watch it travel into other languages over about 5,500 years.

It's plain HTML, CSS and JavaScript, with no build step. Open `index.html` in a browser to run it.

## How it's organized

- `index.html`: the page and the code that draws it
- `map.js`: coastlines, lakes and rivers
- Every other `.js` file is one word family

To add a family, copy one of those files, change the words, and add a script tag for it in `index.html`. The rules for the data are at the top of `tight.js`.

## Sources

Word histories mostly follow [Wiktionary](https://en.wiktionary.org/) entries (CC BY-SA 4.0), which the page links for each family, retold in our own words. Many dates are rough estimates, and the page lists what experts disagree about. The map is from [Natural Earth](https://www.naturalearthdata.com/), public domain.

Made by Zak Miller and Claude.
