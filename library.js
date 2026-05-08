var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var LibraryItems = /** @class */ (function () {
    function LibraryItems(id, title) {
        this.id = id;
        this.title = title;
        this.available = true;
    }
    LibraryItems.prototype.borrow = function () {
        if (this.available) {
            this.available = false;
            console.log("book is ".concat(this.title, " is borrowed"));
        }
        else {
            console.log("book ".concat(this.title, " is not available "));
        }
    };
    LibraryItems.prototype.returnItem = function () {
        this.available = true;
        console.log("".concat(this.title, "is returened"));
    };
    LibraryItems.prototype.isAvailable = function () {
        return this.available;
    };
    LibraryItems.prototype.getTitle = function () {
        return this.title;
    };
    return LibraryItems;
}());
var Book = /** @class */ (function (_super) {
    __extends(Book, _super);
    function Book(id, title, author) {
        var _this = _super.call(this, id, title) || this;
        _this.author = author;
        return _this;
    }
    Book.prototype.displayInfo = function () {
        console.log("Book ".concat(this.title, " by ").concat(this.author));
    };
    return Book;
}(LibraryItems));
var Magazine = /** @class */ (function (_super) {
    __extends(Magazine, _super);
    function Magazine(id, title, issueNumber) {
        var _this = _super.call(this, id, title) || this;
        _this.issueNumber = issueNumber;
        return _this;
    }
    Magazine.prototype.displayInfo = function () {
        console.log("Magazine".concat(this.title, " issue ").concat(this.issueNumber));
    };
    return Magazine;
}(LibraryItems));
var DVD = /** @class */ (function (_super) {
    __extends(DVD, _super);
    function DVD(id, title, duration) {
        var _this = _super.call(this, id, title) || this;
        _this.duration = duration;
        return _this;
    }
    DVD.prototype.displayInfo = function () {
        console.log("DVD ".concat(this.title, " ,duration ").concat(this.duration));
    };
    return DVD;
}(LibraryItems));
var Member = /** @class */ (function () {
    function Member(name) {
        this.borrowedItems = [];
        this.name = name;
    }
    Member.prototype.borrowItem = function (item) {
        if (item.isAvailable()) {
            item.borrow();
            this.borrowedItems.push(item);
        }
        else {
            console.log("".concat(item.getTitle(), " is not available ."));
        }
    };
    Member.prototype.returnItem = function (item) {
        item.returnItem();
        this.borrowedItems = this.borrowedItems.filter(function (i) { return i != item; });
    };
    Member.prototype.listBorrowedItem = function () {
        console.log("".concat(this.name, " borrowed items:"));
        if (this.borrowedItems.length === 0) {
            console.log('No borrowed items');
        }
        else {
            this.borrowedItems.forEach(function (i) { return i.displayInfo(); });
        }
    };
    return Member;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.items = [];
        this.members = [];
    }
    Library.prototype.addItems = function (item) {
        this.items.push(item);
        console.log("Added :".concat(item.getTitle()));
    };
    Library.prototype.addMember = function (member) {
        this.members.push(member);
        console.log("New Member:".concat(member));
    };
    Library.prototype.listItems = function () {
        console.log("Library collection");
        this.items.forEach(function (item) { return item.displayInfo(); });
    };
    return Library;
}());
var library = new Library();
var book1 = new Book(1, 'The Alchemist', 'Paulo coelho');
var mag1 = new Magazine(2, 'National Geographic', 202);
var dvd1 = new DVD(3, 'Inception', 149);
library.addItems(book1);
library.addItems(mag1);
library.addItems(dvd1);
var member1 = new Member('Manju B S');
library.listItems();
member1.borrowItem(book1);
member1.borrowItem(dvd1);
member1.borrowItem(book1);
member1.returnItem(book1);
member1.listBorrowedItem();
