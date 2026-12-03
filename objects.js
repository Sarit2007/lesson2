// חלק ב
// ב1
const book = {
  title: "מבוך הבדולח",
  author: "מיה קינן",
  pages: 320,
  price: 65
};

console.log(`${book.title} - ${book.pages}`);
book.inStock = true;
book.price = 55;

// ב2
function bookCard(b) {
  return `<div style="border:1px solid #ccc;padding:12px;border-radius:8px;width:200px;text-align:center">
    <h3>📘 ${b.title}</h3>
    <p>${b.author}</p>
    <p>${b.pages} עמודים</p>
    <p>💰 ${b.price} ש"ח</p>
  </div>`;
}

document.body.innerHTML = bookCard(book);

// ב3
function createBook(title, author, pages, price = 50) {
  return {
    title,
    author,
    pages,
    price,
    inStock: true
  };
}

const secondBook = createBook("הארי פוטר", "ג׳. ק. רולינג", 280);

function renderBooks() {
  document.body.innerHTML = `
    <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
      ${bookCard(book)}
      ${bookCard(secondBook)}
    </div>
    <div style="text-align:center;margin-top:16px">
      <button onclick="giveDiscount()">הנחה על הספר הראשון</button>
    </div>
  `;
}

renderBooks();