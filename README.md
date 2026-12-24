# Harbin and Gossett family tree

A static site: no build step. `people.js` holds everything shown about each person, `app.js` draws the fan, tree, list and panel, and `style.css` holds the look. To change a fact, edit that person in `people.js`. To add an ancestor, add them there and link them as someone's `father` or `mother`; the fan and tree make room by themselves. Brothers and sisters also go in `UNDER` in `app.js`. After any change, raise the `?8` numbers in `index.html` so browsers load the new files.
