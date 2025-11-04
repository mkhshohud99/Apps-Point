const getStoredDB = () =>{
    const storedAppSTR = localStorage.getItem("installed")

    if(storedAppSTR){
        const storedAppData = JSON.parse(storedAppSTR)
        return storedAppData;
    }
    else{
        [];
    }

}
const addToDB = (id) =>{

    const storedAppData = getStoredDB();

    if(storedAppData.includes(id)){
        alert("Already Exist")
    }

    else{
        storedAppData.push(id);
        console.log(storedAppData);
    }

}