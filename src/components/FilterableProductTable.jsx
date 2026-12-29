import { useState } from "react";
import ProductTable from "./ProductTable";
import SearchBar from "./SearchBar";

const FilterableProductTable = ({products}) => {
    const [searchText, setSearchText] = useState("");
    const [isStockOnly, setIsStockOnly] = useState(false);

    return (
        <div>
            <SearchBar
                searchText={searchText}
                isStockOnly={isStockOnly}
                setSearchText={setSearchText}
                setIsStockOnly={setIsStockOnly}
            />
            <ProductTable
                products={products}
                searchText={searchText}
                isStockOnly={isStockOnly}
            />
        </div>
    );
};

export default FilterableProductTable;