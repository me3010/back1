 
const  fs= require("fs")
  
function add10(fname,lname, id,age,city){
     const alldata= load()
         const dbldata=  alldata.filter((e)=>e.id===Number(id))
if(dbldata.length===0){
     alldata.push({
        fname,
        lname,
        age,
        city,
        id
    })
    saveall(alldata)
        console.log(" ADDED SUCESSCESSFULLY ")

} 

else
    console.log(" ERROR DUBLICATED DATA")
}


const load=()=>{
    try{
const datajson=fs.readFileSync("data10.json").toString()
return JSON.parse(datajson)
    }
     catch
     {
return []
    }
}
const saveall=(alldata)=>{
   
const dataobj=JSON.stringify(alldata, null, 2)

return fs.writeFileSync("data10.json",dataobj)
  
 }
 function listAll()
 {
    const alldata=load()
    alldata.forEach((e)=>console.log(`first name :${e.fname},last name :${e.lname},id :${e.id},age :${e.age}, city :${e.city}.`) )
 }
 function listSpecificOne(id)
 {
    const alldata=load()
    const view=alldata.find((e)=>e.id===Number(id))
    if(view)
console.log(view)
    else
    console.log(" not found")
    
    }
 
    function listnlc()
 {
    const alldata=load()
    alldata.forEach((e)=>console.log(`full name :${e.fname} ${e.lname} , city :${e.city}.`) )
 }
    function deleteSpecific(id)
 {
    
    const alldata=load()
    const del= alldata.filter((e)=>e.id!==Number(id))
    
    saveall(del)
    console.log(" DELETED SUCESSCESSFULLY")
   }

   function deleteAll()
 {
 saveall([])    
         console.log(" DELETE All SUCESSCESSFULLY")

 }
module.exports={add10,listAll,listSpecificOne,listnlc,deleteSpecific,deleteAll}