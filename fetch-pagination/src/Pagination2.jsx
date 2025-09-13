import React, { useEffect, useState } from 'react'

const Pagination2 = () => {
    const [data, setData] = useState([]);
    const [limit, setlimit] = useState(0);

    useEffect(()=>{
        const fetchData = async() => {
            let res = await fetch(`https://fakestoreapi.com/products`)
            let data = await res.json();

            let start = limit;
            let end = start+5;
            setData(data.slice(start, end));
        }
        fetchData();
    }, [limit])

    return (
        <div>
            {data.map((product)=>(
                <div key={product.id}>
                    <h1>{product.title}</h1>
                    <img src={product.image}></img>
                </div>
            ))}
            <button onClick={()=>setlimit(limit-5)}>prev</button>
            <button onClick={()=>setlimit(limit+5 )}>next</button>
        </div>
    )
}

export default Pagination2
