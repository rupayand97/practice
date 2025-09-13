import { useEffect, useState } from "react";

const Pagination = () => {
    const [products, setProducts] = useState([]);
    const [currPage, setCurrPage] = useState(1);
    const perPage = 5;
  
    useEffect(() => {
        const fetchData = async () => {
            let res = await fetch("https://fakestoreapi.com/products");
            let data = await res.json();
            setProducts(data);
        };
        fetchData();
    }, []);

    const totalPages = Math.ceil(products.length / perPage);
    const start = (currPage - 1) * perPage;
    const end = start + perPage;
    const currentData = products.slice(start, end);
    
    return (
        <div>
            <div id="container"> {currentData.map((product) => (
                <div key={product.id}>
                    <img src={product.image} alt="image" width="100"/>
                    <h1>{product.title}</h1>
                </div>
                ))}
            </div>


            <div id="pagination">
                <button onClick={() => setCurrPage(currPage-1)} disabled={currPage==1}>Prev</button>
                <button onClick={() => setCurrPage(currPage+1)} disabled={currPage==totalPages}>Next</button>
            </div>
        </div>
    );
};

export default Pagination;