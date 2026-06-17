const fs=require('fs');
fs.writeFile('document.txt',"HI iam Gopiga",(err)=>{
    if(err){
        console.log(err.message);
    }
    else{
        console.log("File createrd sucessfully")
    }
})