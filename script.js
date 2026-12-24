const myLibrary = [];
const container = document.querySelector("#library");
const addNewBook = document.querySelector("#new-book-btn")
const dialog = document.querySelector("#new-book-dialog");
const form = document.querySelector("#form");
const cancelButton = document.querySelector("#cancel-btn");
 
//constructor function
function Book(title, author,pages,read){
    if(!new.target) {
        throw Error ("You must use 'new' key word");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function() {
  this.read = !this.read;
};

Book.prototype.info = function() {
     const readText = (this.read) ? "has been read" : "not read yet";
    return `${this.title} by ${this.author}, ${this.pages} pages, ${readText}`;
    }

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book)
}
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false)
addBookToLibrary("The Mountain is You", "Brianna", 241, true)
addBookToLibrary("Do It Today", "Unknown", 188, true)
console.log(myLibrary);

// display the data into the page
// helper function
function createTextElement(tagName, text) {
  const el = document.createElement(tagName);
  el.textContent = text;
  return el;
}

function displayBooks(){
  container.textContent = "";

  myLibrary.forEach((book)=> {
  const card = document.createElement('div');
  card.classList.add("book-card");

  card.dataset.id = book.id; // links DOM ↔ book object
  const removeBtn = createTextElement("button", "Remove");
  removeBtn.classList.add("remove-btn");
  const cardActions = createTextElement("div")
  cardActions.classList.add("card-actions");
  
  const toggleBtn = createTextElement(
    "button",
    book.read ? "Read" : "Not read yet"   // label reflects current state
  );
  toggleBtn.classList.add("toggle-btn");

  cardActions.append(removeBtn,
  toggleBtn)
  
  card.append(
    createTextElement("h3", book.title),
    createTextElement("p", `By ${book.author}`),
    createTextElement("p", `${book.pages} pages`),
    createTextElement("p", book.read ? "read" : "not read"),
    cardActions
  );
   container.appendChild(card);

  });
}
displayBooks();

// show modal 
addNewBook.addEventListener("click", ()=>{
  dialog.showModal();
});
//close modal
cancelButton.addEventListener("click", ()=>{
  dialog.close();
  form.reset()
});

//collect book info
form.addEventListener("submit", (event)=>{
  event.preventDefault();
   const data = new FormData(form);
   
  addBookToLibrary(
    data.get("title"),
    data.get("author"),
    Number(data.get("pages")),
    data.get("read") === "on"
  );

  form.reset();
  dialog.close();
  displayBooks();
});

// Remove book from the list and toggle read status
container.addEventListener("click", (event) => {
  const card = event.target.closest(".book-card");
if (!card) return;
  const id = card.dataset.id;

  if( event.target.closest(".remove-btn")){
    const index = myLibrary.findIndex((book) => book.id === id);
    if (index !== -1) myLibrary.splice(index, 1);
    displayBooks(); 
  }

  else if( event.target.closest(".toggle-btn")){
    const book = myLibrary.find(book => book.id === id);
   if (!book) return;
  book.toggleRead();  
  displayBooks();  
  }
});

