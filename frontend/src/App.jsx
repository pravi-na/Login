import { useState } from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom'
function App() {
  const navigate = useNavigate();
  const [user, setuser] = useState("");
  const [pass, setpass] = useState("");

  const handleuser = (e) =>{
    setuser(e.target.value);
  }
  const handlepass = (e) =>{
    setpass(e.target.value);
  }
const check = (e) =>{
  var logindetails = axios.post("http://localhost:3000/login",{uname:user,pass:pass});
  logindetails.then(function(data){
    console.log(data.data)
    if(data.data === true){
      navigate("/sucess")
    }
    else{
      navigate("/fail")
    }
  })
}

  return (
    <>
      <div className=' flex items-center flex-col justify-center h-screen '>
        <div className='flex items-center flex-col justify-center border border-gray-400 p-10 rounded-md'>
          <div className='font-bold text-2xl m-2'>Login</div>
        <input className='p-2 m-2 border border-black rounded-md' type="text" name='uname' placeholder='Username' onChange={handleuser} />
        <input className='p-2 m-2 border border-black rounded-md'type="text" name='pass' placeholder='password' onChange={handlepass} />
        <button className='bg-purple-800 text-white p-2 m-2 rounded-md' onClick={check}>Submit</button>
        <div className='text-blue-500'>Kindly use Username as pravi and Password as 123</div>
        </div>
      </div>
        
      
    </>
  )
}

export default App
