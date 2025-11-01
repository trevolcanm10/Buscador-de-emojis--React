//Usamos useState
//Filtrar los emojis que coincidan con la búsqueda
import React, { useState } from "react";
import "./static/App.css";
import emojiList from "./data/emojiList.json";
import SearchBar from "./components/SearchBar";
import EmojiList from "./components/EmojiList";
function App(){

    const [search,setSearch] = useState("");

    const filteredEmojis = emojiList.filter((emoji) =>
        emoji.title.toLowerCase().includes(search.toLowerCase()) ||
        emoji.keywords.toLowerCase().includes(search.toLowerCase())
    );
    return(
        <div className="App">
            <h1>Buscar Emoji</h1>
            <SearchBar search={search} setSearch={setSearch} />
            <EmojiList emojis = {filteredEmojis} />
        </div>
    );
}
export default App;