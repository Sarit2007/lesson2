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