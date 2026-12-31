import { useState } from 'react';

export default function Contact () {

    const [name,setName] = useState("")

    const submitBtn = () => {
        console.log("Successfully Submitted !")
    }

    function submitHandler(e) {
        e.preventDefault()
        console.log("Form submitted by", name);
    }

    return (
    <>
        <h1>Contact Us</h1>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }}>
            <input className='border rounded-md px-2 m-2' type='text' placeholder='Enter your Name' value={name} onChange={(e)=>{
                setName(e.target.value)
            }}/>
            <button className='border rounded-md px-2 bg-green-500' onClick={submitBtn}>Submit</button>
        </form>
        
    </>
    )
  }

