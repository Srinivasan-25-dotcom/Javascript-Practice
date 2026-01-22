// for(let i = 0; i < 10; i++){
//     console.log(i);
//     if(i === 5){
//         continue;
//     }
//     if(i === 6){
//         continue;
//     }
// }

const arr = ["Hello","World",123,4556,true];

for(let i = 0; i < arr.length; i++){
    console.log(arr[i]);

console.log(arr);

arr.forEach(function(element, index,arr){
    console.log(element);
    console.log(index);
})

function foreachcustom(arr,callback){
    for(let i = 0; i < arr.length; i++){
        callback(arr[i],i,arr);
    }
}
foreachcustom(arr,function(element,index,arr){
    console.log("from custom foreach " + element);
    console.log("index is " + index);
    console.log(arr);
})

Array.prototype.customforEach = function(array,callback){
    console.log(array);
    console.log(callback);
}

arr.customforEach(arr,function(element,index,arr){
    console.log("from prototype custom foreach " + element);
});

}
Array.prototype.customforEach = function(callback,array){
    for(let i = 0; i < array.length; i++){
        console.log("from prototype custom foreach" + array[i]);
    }
    console.log(element);
}