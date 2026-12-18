class Book {
    constructor(title, author, available = true) {
        this.title = title;
        this.author = author;
        this.available = available;
    }
};

const library = {
    books: [],

    addBook(title, author) {
        const book = new Book(title, author);
        this.books.push(book);
        console.log(`Added '${book.title}' by ${book.author} to the library.`);
    },

    checkOutBook(title) {     
        try {

            let found = false;

            for (let book of this.books) {                    
                if (book.title === title) {
                    found = true;

                    if (book.available) {                                     
                        book.available = false;
                        console.log(`'${book.title}' has been checked out.`);
                        break;
                    } else {                            
                        console.log(`'${book.title}' is not available for checkout.`);
                        break;
                    }
                }                      
            } 
            if (found === false) {
                throw new Error(`${title} not found.`);
            }        
        } catch (err) {
            console.error(err.message);
        }  
    },

    getAvailableBooks() {
        let availableBooks = [];

        for (let book of this.books) {            
            if (book.available) {            
                availableBooks.push(book.title);
            } 
        }  
        console.log(`There are ${availableBooks.length} titles available: ${availableBooks.join(', ')}`); 
    }
};

let newBooks = `[
        {
            "title": "Grapes of Wrath",
            "author": "John Steinbeck"            
        },
        {
            "title": "A Tale of Two Cities",
            "author": "Charles Dickens"            
        },
        {
            "title": "Remnants",
            "author": "K. A. Applegate"            
        },
        {
            "title": "A Message of Hope from the Angels",
            "author": "Lorna Byrne"            
        }
]`;

function receiveBooks(bookData) {
    const newBooksParsed = JSON.parse(bookData);

    for (let book of newBooksParsed){
        library.addBook(book.title, book.author);
    }    
};


// TESTS


console.log(`There are currently ${library.books.length} books in the library's database.\n`);  // Should print 0

library.addBook("Eloquent JavaScript", "Marijn Haverbeke");
receiveBooks(newBooks);
console.log(`\nThere are currently ${library.books.length} books in the library's database.\n`);  // Should print 5


library.checkOutBook("Eloquent JavaScript");  // Should confirm checkout
library.checkOutBook("Nonexistent Book");  // Should produce an error that the book was not found

library.getAvailableBooks();  // Should produce all books except for 'Eloquent JavaScript'