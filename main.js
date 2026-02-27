import { LinkedList } from "./linked-list.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log('List 1 Output');
console.log(list.toString());

const list2 = new LinkedList();

list2.append('person');
list2.append('dog');
list2.prepend('thing');
list2.insertAt(3, 'pop', 'corn');

console.log('List 2 Output');
console.log(list2.toString());

list2.removeAt(4);

console.log(list2.toString());
