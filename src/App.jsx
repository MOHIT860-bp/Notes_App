import { useState } from "react"

const App =()=>{


const[title,settitle] = useState('')
const[description,setdescription] = useState('')
const[arr,setarr] = useState([])
const handleSubmit = (e)=>{

e.preventDefault()
let copy = {title,description}

setarr([...arr,copy])
console.log(arr)
 settitle("");
    setdescription("");
}


 function handledelete(idx){
  const deletetask = [...arr]
  deletetask.splice(idx,1)
  
setarr(deletetask)

  }
const handleInput = (e)=>{
settitle(e.target.value)


}

const handleArea = (e)=>{
setdescription(e.target.value)


}


return(

<div className="Container w-full h-screen bg-gray-900 text-white flex">
<div className=" w-1/2  border-r-1 border-solid border-white-900">

<form onSubmit={handleSubmit} className=" flex flex-col h-screen gap-10 p-10">
  <h1 className="self-center text-2xl">Write Your Notes Here</h1>
<input type="text" placeholder=" Title " className="w-full p-5" onChange={handleInput} value={title}/>
<textarea name="" id="" placeholder="Start Writing" className="p-5" onChange={handleArea} value={description}></textarea> 

<button className="bg-red-800 rounded-full w-[200px] p-3 self-center">Submit</button>
</form>

</div>

<div className="right h-screen  w-1/1  flex flex-col">
  <div className="cardContainer w-full p-4 h-screen  gap-5 flex   shrink-0 overflow-x-auto flex-wrap">

{

arr.map((a,idx)=>{

return(
  <><div key={idx} className=" relative overflow-hidden text-black  w-[200px] h-[250px] bg-[url('https://cdn.pixabay.com/photo/2013/07/12/18/30/jot-153411_1280.png')]  bg-contain bg-no-repeat bg-center rounded-2xl   pt-10  flex flex-col  gap-7  overflow-y-auto hide-scrollbar pb-2">

  <h3 className="self-center text-lg">{a.title}</h3>
  <p className="text-sm pl-2">{a.description}</p>
 <button className="bg-red-500 rounded-full w-[80px] text-white p-2  text-xs self-center" onClick={()=>{
  handledelete(idx)
 }}>Delete</button>
   </div></>
)



})

}




  </div>

</div>
</div>








)


}
export default App