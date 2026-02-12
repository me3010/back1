const info= require("./info")
const yargs=require("yargs/yargs")
const {hideBin}=require("yargs/helpers")
 const argv=yargs(hideBin( process.argv ))

argv.command(
  {
    command:"add",
    describe:"add 10 person data ",
    builder:{
      fname:{
        describe:"this  is first name",
        demandOption:true,
        type:"string"
      }  ,
       lname:{
        describe:"this  is last name",
        demandOption:true,
        type:"string"
      }  , 
      id:{
        describe:"this  is id",
        demandOption:true,
        type: "number"
      } ,
      age: {
      describe: "age of person",
      demandOption: true,
      type: "number"
    },
    city: {
      describe: "city of person",
      demandOption: true,
      type: "string"
    }
      }  
 ,
 
    handler:(x)=>info.add10(x.fname,x.lname,x.id,x.age,x.city)
} 
 )
//  node app.js add --fname="nadia" --lname="ahmed"  --id=2 --age=23 --city="alex"
argv.command(
  {
    command:"viewAll",
    describe:"view all person data ",
    
 
    handler:( )=>info.listAll( )
} 
 )
 //  node app.js viewAll

argv.command(
  {
    command:"viewSpecificOne",
    describe:"view Specific  person data ",
    
 
    handler:(x )=>info.listSpecificOne(x.id )
} 
 )
//  node app.js viewSpecificOne --id=1

argv.command(
  {
    command:"viewfullnamecity",
    describe:" view full name  and the city ",
    
 
    handler:( )=>info.listnlc(  )
} 
 )
//  node app.js viewfullnamecity  

argv.command(
  {
    command:"deleteSpecificOne",
    describe:"delete Specific One  ",
    
 
    handler:(x )=>info.deleteSpecific(x.id  )
} 
 )
//  node app.js deleteSpecificOne --id=10  

argv.command(
  {
    command:"deleteAll",
    describe:"delete  all data  ",
    
 
    handler:( )=>info.deleteAll(  )
} 
 )
//  node app.js deleteAll 

 


argv.parse()
