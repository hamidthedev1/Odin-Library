const myLibrary = [];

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

Book.prototype.info = function(){
     const readText = (this.read) ? "has been read" : "not read yet";
    return `${this.title} by ${this.author}, ${this.pages} pages, ${readText}`;
    }

function addBookToLibrary(title, author, pages, read){
    const book = new Book(title, author, pages, read);
    myLibrary.push(book)
}
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false)
addBookToLibrary("The Mountain is You", "Brianna", 241, true)
addBookToLibrary("Do It Today", "Unknown", 188, true)
console.log(myLibrary);
console.log(myLibrary[2].info())