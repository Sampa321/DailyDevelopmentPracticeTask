import React, { useState } from 'react';
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";


export default function Accordian() {
    const [active, setActive] = useState(-1);
    const details = [
        {
            title: "Item-1",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmoneon is also related and, while having the descant vs. melody dualism, tries to make it less pronounced. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor. The harmoneon is also related and, while having the descant vs. melody dualism, tries to make it less pronounced. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-2",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmoneon is also related and, while having the descant vs. melody dualism, tries to make it less pronounced. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-3",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmoneon is also related and, while having the descant vs. melody dualism, tries to make it less pronounced. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-4",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmoneon is also related and, while having the descant vs. melody dualism, tries to make it less pronounced. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-5",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmoneon is also related and, while having the descant vs. melody dualism, tries to make it less pronounced. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-6",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmoneon is also related and, while having the descant vs. melody dualism, tries to make it less pronounced. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-7",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality.The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor. "
        },
        {
            title: "Item-8",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-9",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-10",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-11",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        },
        {
            title: "Item-12",
            value: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. The accordion belongs to the free-reed aerophone family. Other instruments in this family include the concertina, harmonica, and bandoneon.[2] The concertina and bandoneon do not have the melody–accompaniment duality. The harmonium and American reed organ are in the same family, but are typically larger than an accordion and sit on a surface or the floor."
        }
    ]
    return (
        <div>
            <center><h2>Accordian</h2></center>
            {details.map((detail, idx) => (
                <div className='box' key={idx} onClick={() => {
                    setActive((prev) => {
                        if (prev == idx) return -1;
                        return idx;
                    });
                }}>
                    <div className='box-head'>
                        <span>{detail.title}</span>
                        <button className='acc-btn'>{" "}{idx == active ? <IoIosArrowDown /> : <IoIosArrowUp />}</button>
                    </div>
                    <p className={idx == active ? " " : "box-desc"}>{detail.value}</p>
                </div>
            ))}
        </div>
    );
}
