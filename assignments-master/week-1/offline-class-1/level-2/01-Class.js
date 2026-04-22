
class Animal {
  constructor(name, legCount) {
    this.name = name
    this.legCount = legCount
  }
  describe() {
    return `${this.name} has ${this.legCount} legs`
  }
}



class Animal {
  constructor(name, legCount, speaks) {
    this.name = name
    this.legCount = legCount
    this.speaks = speaks
  }
  speaks() {
    console.log("hi there " + this.speaks)
  }
}

let dog = new Animal("dog", 4, "bhow bhow");

let cat = new Animal("cat", 4, "meow");
cat.speaks();

 