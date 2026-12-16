import React, { useEffect, useState } from 'react'
import ProductCard from '../Components/ProductCard'
import { MdKeyboardDoubleArrowLeft } from "react-icons/md";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";


export default function Product() {
  const [data,setData] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const items_per_page = 5;
  const pages = data.length/items_per_page;
  let arr = new Array(pages).fill(0)
  let start = (pageNo-1)*items_per_page;
  let end = start + items_per_page;
  useEffect(()=>{
      async function fetchData() {
          let res = await fetch("https://dummyjson.com/products");
          res = await res.json(); 
          setData(res.products);
      }
      fetchData();
  }, [])
  function handlePrev()
  {
    if(pageNo == 1) return
    setPageNo(pageNo-1)
  }
  function handleNext(){
    if(pageNo == pages) return
    setPageNo(pageNo+1)
  }
  return (
    <div>
      <center><h3>Products</h3></center>
      <center>
        <div>
          <button className='pageNo' onClick={() => handlePrev()}><MdKeyboardDoubleArrowLeft /></button>
           {
            data.length != 0 && arr.map((ele, idx) =><button
            key = {idx} className={'pageNo ' + (idx+1==pageNo ? "colorPage" :"")} onClick={() => setPageNo(idx+1)}>
              {idx+1}
            </button>)
           }
           <button className='pageNo' onClick={() => handleNext()}><MdKeyboardDoubleArrowRight />
</button>
        </div>
      </center>
      <div>
      {
        data.length != 0 && data.slice(start, end).map((product) => <ProductCard key = {product.id} product = {product}/>)
      }
      </div>
    </div>
  )
}
