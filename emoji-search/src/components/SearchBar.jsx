//Entrada de datos donde escribes el texto
import React from "react";

function SearchBar({search,setSearch}){
    return(
        <input
            type="text"
            placeholder="Busca un emoji....."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-bar"
        />
    );
}

export default SearchBar;