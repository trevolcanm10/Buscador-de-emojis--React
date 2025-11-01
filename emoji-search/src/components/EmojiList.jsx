//Muestra todos los emojis filtrados
import React from "react";
import EmojiItem from "./EmojiItem";

function EmojiList({emojis}){
    return(
        <div className="emoji-list">
           {emojis.length > 0 ? (
                emojis.map((emoji,index) => (
                    <EmojiItem
                        key={index}
                        title={emoji.title}
                        symbol={emoji.symbol}
                    />    
                ))
            ):(
                <p>No se encontraron emojis</p>
           )}

        </div>        
    );
}

export default EmojiList;