abstract class LibraryItems{
    protected id:number;
    protected title:string;
    protected available:boolean;

    constructor(id:number,title:string){
        this.id=id;
        this.title=title;
        this.available=true;
    }

    abstract displayInfo():void;

    borrow():void{
        if(this.available){
            this.available=false;
            console.log(`book is ${this.title} is borrowed`)
        }else{
            console.log(`book ${this.title} is not available `);
        }

    }

    returnItem():void{
        this.available=true;
        console.log(`${this.title}is returened`)

    }

    isAvailable():boolean{
    return this.available;
    }
    
    getTitle():string{
        return this.title;
    }
}

class Book extends LibraryItems{
    private author:string;

    constructor(id:number,title:string,author:string){
        super(id,title);
        this.author=author;
    }
    displayInfo(): void {
        console.log(`Book ${this.title} by ${this.author}`);
    }

}

class Magazine extends LibraryItems{
    private issueNumber:number;

    constructor(id:number,title:string,issueNumber:number){
        super(id,title);
        this.issueNumber=issueNumber;
    }
    displayInfo(): void {
        console.log(`Magazine${this.title} issue ${this.issueNumber}`);
    }
}

class DVD extends LibraryItems{
    private duration:number;

    constructor(id:number,title:string,duration:number){
        super(id,title);
        this.duration=duration;
    }
    displayInfo():void{
        console.log(`DVD ${this.title} ,duration ${this.duration}`);
    }
}

class Member{
    private name:string;
    private borrowedItems:LibraryItems[]=[];

    constructor(name:string){
        this.name=name;
    }

    borrowItem(item:LibraryItems):void{
        if(item.isAvailable()){
            item.borrow();
            this.borrowedItems.push(item);
        }
        else{
            console.log(`${item.getTitle()} is not available .`);
        }
    }
    returnItem(item:LibraryItems):void{
        item.returnItem();
        this.borrowedItems=this.borrowedItems.filter((i)=>i!=item);
    }
    listBorrowedItem():void{
        console.log(`${this.name} borrowed items:`);
        if(this.borrowedItems.length===0){
            console.log('No borrowed items');
        }
        else{
            this.borrowedItems.forEach((i)=>i.displayInfo());
        }
        
    }
}

class Library{
    private items:LibraryItems[]=[];
    private members:Member[]=[];

    addItems(item:LibraryItems):void{
        this.items.push(item);
        console.log(`Added :${item.getTitle()}`);
    }
    addMember(member:Member):void{
        this.members.push(member);
        console.log(`New Member:${member}`);
    }
    listItems():void{
        console.log("Library collection");
        this.items.forEach((item)=>item.displayInfo());
    }
}

const library=new Library();

const book1=new Book(1,'The Alchemist','Paulo coelho');
const mag1=new Magazine(2,'National Geographic',202);
const dvd1=new DVD(3,'Inception',149);


library.addItems(book1);
library.addItems(mag1);
library.addItems(dvd1);

const member1 = new Member('Manju B S');

library.listItems();

member1.borrowItem(book1);
member1.borrowItem(dvd1);

member1.borrowItem(book1);

member1.returnItem(book1);

member1.listBorrowedItem();









