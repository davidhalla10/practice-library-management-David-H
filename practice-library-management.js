/*1. Step 1: Create a Base Class

- Define a class LibraryItem to represent shared properties
(title, id, isAvailable) and methods (e.g., checkOut() and
returnItem()).

2. Step 2: Extend the Base Class
- Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.

- Add unique properties and methods for each child class:

■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.

3. Step 3: Instantiate Objects
- Create instances of each class and test the shared and unique
methods.

Step 4: Test the Inheritance
- Use inherited methods like checkOut() and returnItem() to
manage the availability of items.

- Test accessing and displaying unique properties of each child
class. */


class libraryItem {
    constructor(title, id, isAvailable = true) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut() {
        if (this.isAvailable) {
            return `${this.title} is in stock.`;
        } else {
            return `${this.title} is not in stock.`;
        }
    }

    returnItem() {
        this.isAvailable = true;
        return `${this.title} is back in stock.`;
    }
}

class book extends libraryItem {
    constructor(title, id, isAvailable, author, genre) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }
}

class dvd extends libraryItem {
    constructor(title, id, isAvailable, director, duration) {
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
}

class magazine extends libraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher) {
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

let newBook = new book("Dante's Inferno", "1234", true, "Dante Alleghiri", "History");
let newDvd = new dvd("The Shining", "9876", false, "Stanley Kubrick", "150 mins");
let newMagazine = new magazine("New Yorker", "5678", true, "50", "Conde Neste");

console.log(newDvd.checkOut());
console.log(newDvd.returnItem());
console.log(newDvd.checkOut());

console.log(newBook.checkOut());
console.log(newBook.returnItem());
console.log(newBook.checkOut());

console.log(newMagazine.checkOut());
console.log(newMagazine.returnItem());
console.log(newMagazine.checkOut());
