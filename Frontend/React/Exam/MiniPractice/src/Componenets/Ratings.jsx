import React, { useState } from 'react'

export default function Ratings() {
    let totalStars = 5; 
    const [idx, setIdx]  = useState(-1)
    return (
        <div>
            <h1 className='text-blue-950 text-5xl font-bold text-center p-6'>Stars</h1>
            <div  className='flex justify-center'>
                {
                    new Array(totalStars).fill(1).map((star, i) => 
                        <img src={i > idx ?"star.png" : "YellowStar.png"} alt=""  className='h-8 cursor-pointer' onClick={() =>{
                            if(i == idx) 
                            {
                                setIdx(-1)
                            }else
                            {
                                setIdx(i)
                            }
                        }}/>
                    )
                }
            </div>
        </div>
    )
}
