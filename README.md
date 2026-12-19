# Magic Squares

<img src="assets/durer.svg" alt="Dürer's magic square, 1514. Every line makes 34." width="560">

**A puzzle from 1514, worked by a machine.**

Albrecht Dürer cut a magic square into his engraving *Melencolia I*. Every row, column and diagonal adds up to 34, and the year sits in the bottom row.

This is the web copy of our Magic Squares iPhone app. Give it a word of three to five letters and it makes two squares:

- **A word square** that reads the same across as down, with your word on the top row.
- **A magic square** that adds up to your word's value, where A = 1 and Z = 26.

Open `index.html` in a browser, or add `?word=bench` to the address.

### How it's split

- **The rules** are plain code. Every line has to add up, and the code checks that every time.
- **The model** suggests words when the rules get stuck. It never marks its own work. This web copy leaves the model out and searches a word list instead.
- **You** bring the word.

The full app, with the model, is ours and stays private. More at [loitering.us](https://loitering.us).

<sub>Fonts: Big Shoulders Display, Libre Baskerville and Jost, under the SIL Open Font Licence.</sub>

<sub>Loitering LLC</sub>
