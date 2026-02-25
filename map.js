const myFirstMap = new Map();

const myTreesMap = new Map();
myTreesMap.set({ type: 'deciduous' }, 'Maple tree');
myTreesMap.set([1, 2], 'Pine tree');
myTreesMap.set(42, 'Oak tree');
myTreesMap.set(true, 'Birch tree');
myTreesMap.set(function() { return "I'm a function key"; }, 'Willow tree');

const set = new Set([1, 2, 3]);
set.delete(2);
const contoh = new Map("option",new Set(["asdw"]));
const testing = contoh.has(option);
//console.log(set.has(2));
//console.log(myTreesMap.get(true));
 //console.log(myTreesMap.values());