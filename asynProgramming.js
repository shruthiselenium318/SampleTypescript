// const { resolve } = require("node:dns")

// //callback
// //function samplecallback(callback)
// //{
//  //   setTimeout(()=>callback("callback called"),3000)
// //}

// //console.log("starting")
// //samplecallback(msg=>console.log(msg))
// //console.log("Ending")

// //promises
// function samplePromise()
// {
//  return new Promise((resolve,reject)=>
//         setTimeout(()=>{
//             if(true)
//             {
//                 resolve("Success")
//             }
//             else{
//                 reject("Fail")
//             }
//         }))  
// }

// console.log("promise starting")
// samplePromise()
// .then(result=>console.log(result))
// .catch(result=>console.log(result))
// console.log("promise ending")

//promises with async/await
function samplePromise()
{
 return new Promise((resolve,reject)=>
        setTimeout(()=>{
            if(true)
            {
                resolve("Success")
            }
            else{
                reject("Fail")
            }
        }))  
}

function samplePromisenext()
{
 return new Promise((resolve,reject)=>
        setTimeout(()=>{
            if(true)
            {
                resolve("next Success")
            }
            else{
                reject("next Fail")
            }
        }))  
}

function samplePromisefinal()
{
 return new Promise((resolve,reject)=>
        setTimeout(()=>{
            if(true)
            {
                resolve("final Success")
            }
            else{
                reject("final Fail")
            }
        }))  
}

console.log("promise starting")
samplePromise()
.then(result=>{console.log(result); 
        return samplePromisenext();})
.then(result=>{console.log(result); 
        return samplePromisefinal();})
.then(result=>console.log(result))        
.catch(result=>console.log(result))

console.log("promise ending")

// //async/await



// function sample()
// {
//     return new Promise((resolve,reject)=>setTimeout(()=>
//     {
//         if(true)
//         {
//             resolve("Async Success")
//         }
//         else{
//             reject("Async failed")
//         }
//     },3000))
// }

// async function samplefn()
// {
    
//     const msg=await sample()
//     console.log(msg)
// }

// console.log("starting async")
// samplefn()
// console.log("ending asynC")
