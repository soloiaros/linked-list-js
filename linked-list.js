export class LinkedList {
  constructor() {
    this.first = null;
    this.last = null;
  }

  append(value) {
    const node = new Node(value);
    if (this.last) this.last.pointer = node;
    this.last = node;
    if (!this.first) this.first = node;
  }

  prepend(value) {
    const node = new Node(value);
    node.pointer = this.first;
    this.first = node;
  }

  size() {
    let nodeCounter = 0;
    let currNode = this.first;
    while (true) {
      if (!currNode) {
        break;
      }
      nodeCounter += 1;
      currNode = currNode.pointer;
    }
    return nodeCounter;
  }

  head() {
    return this.first ? this.first.data : undefined;
  }

  tail() {
    return this.last ? this.last.data : undefined;
  }

  at(index) {
    let currNode = this.first;
    for (let i = 0; i < index; i++) {
      currNode = currNode.pointer;
      if (!currNode) return undefined;
    }
    return currNode.data;
  }

  pop() {
    if (!this.first) return undefined;
    const poppedNode = this.first;
    this.first = poppedNode.pointer;
    return poppedNode.data;
  }

  contains(value) {
    let currNode = this.first;
    while (true) {
      if (!currNode) return false;
      if (currNode.data === value) return true;
      currNode = currNode.pointer;
    }
  }

  findIndex(value) {
    let currNode = this.first;
    let currIndex = 0;
    while (true) {
      if (!currNode) return -1;
      if (currNode.data === value) return currIndex;
      currIndex += 1;
      currNode = currNode.pointer;
    }
  }

  toString() {
    let stringRepr = '';
    let currNode = this.first;
    while (true) {
      if (!currNode) return stringRepr ? stringRepr + 'null' : stringRepr;
      stringRepr += `${currNode.data} -> `;
      currNode = currNode.pointer;
    }
  }

  insertAt(index, ...nodeValues) {
    if (index < 0 || index > this.size()) throw RangeError('Invalid index.');

    let currNode;
    if (index === 0) {

      const initNode = new Node(nodeValues[0]);
      currNode = initNode;
      for (let i = 1; i < nodeValues.length; i++) {
        currNode.pointer = new Node(nodeValues[i]);
        currNode = currNode.pointer;
      }
      currNode.pointer = this.first;
      this.first = initNode;

    } else {

      currNode = new Node(null, this.first);
      for (let i = 0; i < index; i++) {
        currNode = currNode.pointer;
      }
      const follNode = currNode.pointer;

      for (let nodeValue of nodeValues) {
        const newNode = new Node(nodeValue);
        currNode.pointer = newNode;
        currNode = newNode;
      }
      currNode.pointer = follNode;

    }

    if (index === this.size() - nodeValues.length) this.last = currNode;
  }

  removeAt(index, amount = 1) {
    if (index < 0 || index >= this.size() || index + amount - 1 >= this.size() || amount <= 0) throw RangeError("Invalid index or amount.");

    let trimStartNode;
    if (index === 0) {

      trimStartNode = this.first;
      for (let i = 0; i < amount; i++) {
        trimStartNode = trimStartNode.pointer;
      }
      this.first = trimStartNode;

    } else {

      trimStartNode = this.first;
      for (let i = 1; i < index; i++) {
        trimStartNode = trimStartNode.pointer;
      }
      let trimEndNode = trimStartNode.pointer;
      for (let i = 0; i < amount; i++) {
        trimEndNode = trimEndNode.pointer;
      }
      trimStartNode.pointer = trimEndNode;

    }

    if (index === this.size()) {
      this.last = trimStartNode;
    }
    
  }
}


class Node {
  constructor(data, pointer = null) {
    this.data = data;
    this.pointer = pointer;
  }
}

const list = new LinkedList();
list.append('person');
list.append('dog');
list.prepend('thing');
list.insertAt(3, 'pop', 'corn');
console.log(list.toString());
list.removeAt(4);
console.log(list.toString());
console.log(list.tail())