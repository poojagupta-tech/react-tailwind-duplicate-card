import React from 'react'

function Cards() {
    const data = [
        { image : "https://imgs.search.brave.com/Ar4Nvclr4vVD3CuyqtttIdeeL_o4fSj3dbn-IeZ2mrg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE2/MzMxNzQ1MjQ3Nzgt/NjFhMThlZTU0NDkw/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZhdXRv/PWZvcm1hdCZmaXQ9/Y3JvcCZpeGxpYj1y/Yi00LjEuMCZpeGlk/PU0zd3hNakEzZkRC/OE1IeHpaV0Z5WTJo/OE5ueDhZVzFoZW05/dUpUSXdZbTk0ZkdW/dWZEQjhmREI4Zkh3/dw", name : "Amazon Basics.",Despriction:"Lorem ipsum dolor sit amet con facere sapienteLorem ipsum dolor sit amet con facere sapienteLorem ipsum dolor sit amet con facere sapiente",instock:true},
        {image:"https://imgs.search.brave.com/xGP4YGo1dureyT31aYv1BiW_4WAJBomq2NqSUj2QAkg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9hcHBseWluZy10/b290aHBhc3RlLXRv/b3RoYnJ1c2gtZGVu/dGFsLWNhcmVfMTk5/NzQzLTEwMTAyLmpw/Zz9zZW10PWFpc19o/eWJyaWQmdz03NDAm/cT04MA", name:"Daily Use", Despriction:"Lorem ipsum dolor sit amet con facere sapienteLorem ipsum dolor sit amet con facere sapiente",instock:false},
        {image:"https://imgs.search.brave.com/uhvVXmOV1Zc_iERA9nH7Ipccr47XpK_Kf_e-CnE3Op0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC9hLzYv/MC84MTQ4OC0xOTIw/eDEwODAtZGVza3Rv/cC0xMDgwcC1hcHBs/ZS1sb2dvLXdhbGxw/YXBlci1waG90by5q/cGc", name: "Apple",Despriction: "Lorem ipsum dolor sit amet con facere sapiente",instock:false},
        
    ]
  return (
    <div className='h-screen w-full bg-zinc-200 items-center flex justify-center gap-10'>
        {data.map((elem,index)=>(
            <div className='w-52 bg-zinc-100 rounded'>
      <div className='w-full h-32 bg-zinc-300'>
        <img className= "h-full w-full object-cover"src={elem.image} alt="" />
      </div>
      <div className='w-full px-3 py-4'>
        <h2 className='font-semibold'>{elem.name}</h2>
        <p className='text-xs mt-3'>
            {elem.Despriction}
        </p>
      </div>
      <button className={`px-4 py-1 ${elem.instock ? 'bg-blue-800' : 'bg-red-500'} rounded ml-3 mb-3 text-xs text-zinc-800`}>{elem.instock ? "in Stock ": "Out Of Stock"}</button>
      </div>

        ))}
      
    </div>
  )
}

export default Cards
