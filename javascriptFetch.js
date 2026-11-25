/* Fetch data */

//Mock API 
/**
 * https://671a0658acf9aa94f6a8c987.mockapi.io/testapi
 * 
 */


const getData = () => {
    fetch('https://671a0658acf9aa94f6a8c987.mockapi.io/testapi').then((data)=> data.json()).then((data)=> console.log(data)).catch((e)=> console.log(e)).finally(()=>console.log("Hello 🚀"))
}
getData()
// data = await data.json();
// console.log(data)