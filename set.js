// const myFirstSet = new Set();
const treeSet = new Set(['Baobab', 'Jackalberry', 'Mopane Tree', 'Breadfruit']);
console.log(treeSet);
// myFirstSet.add("test");
// myFirstSet.add("load");
// myFirstSet.add("hallo");

// console.log(myFirstSet);
// console.log("keys: ",myFirstSet.keys())
// console.log("values: ",myFirstSet.values())
// myFirstSet.delete("load");

// console.log(myFirstSet);
// myFirstSet.forEach(x=>console.log(x));
// myFirstSet.clear();
// console.log(myFirstSet.size)

const treeWeakSet = new WeakSet();

treeWeakSet.add({ name: 'Baobab' });
treeWeakSet.add({ name: 'Jackalberry' });
treeWeakSet.add({ name: 'Mopane Tree' });
treeWeakSet.add({ name: 'Breadfruit' });

//console.log(treeWeakSet.has('Baobab'));