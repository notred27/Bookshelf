# Bookshelf

A React page that shows my books as 3D objects on a shelf. Each book is a box built from photos I took of my own copies (the front, back, spine and page edges), sized to roughly match the real thing and drawn with CSS 3D transforms.

![The shelf, with every book showing its spine](docs/shelf.png)

The books turn slowly so you can see their covers. Hovering over one stops it on its spine and moves the books around it apart.

![Books turned to show their covers](docs/covers.jpg)

## How it works

- **`Book.js`** builds a book from six `<img>` faces, positioned with `rotateX`, `rotateY` and `translateZ`. Each book's width, height and depth are passed in as props, so thin paperbacks and thick ones look different.
- **`Bookshelf.js`** lists the books on the shelf. Their photos are in `src/Images/<book>/` as `cover.jpg`, `back.jpg`, `spine.jpg`, `top.jpg` and `out.jpg` (the page edges).
- **`App.css`** holds the 3D setup (`perspective`, `transform-style: preserve-3d`), the spinning animation and the hover effect.
- **`BookSearch.js`** searches the [Open Library](https://openlibrary.org/developers/api) API by title and lists the results with their covers.

## Running it

Needs Node.js.

```
npm install
npm start      # dev server at http://localhost:3000
npm test       # run the tests
npm run build  # production build in build/
```

## Adding a book

1. Make a folder in `src/Images/` with the five photos named as above.
2. Add a `<Book>` to `Bookshelf.js` with the folder name as `bookIdx`, the book's dimensions, title and author.

## Status

This is an unfinished project. The shelf and the search work, but the "Add to Library" button from search doesn't put books on the shelf yet, and the "Get Started" button doesn't do anything.

Bootstrapped with [Create React App](https://create-react-app.dev/). The cover art in the photos belongs to the books' publishers.
