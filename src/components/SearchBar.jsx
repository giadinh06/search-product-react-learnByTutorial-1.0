const SearchBar = ({searchText, isStockOnly, setSearchText, setIsStockOnly}) => {
    return (
        <form>
            <input 
                type="text" 
                placeholder="Search..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
            />
            <label>
                <input 
                    type="checkbox"
                    value={isStockOnly}
                    onChange={(e) => setIsStockOnly(e.target.checked)}
                />
                Only show products in stock
            </label>
        </form>
    );
}

export default SearchBar;