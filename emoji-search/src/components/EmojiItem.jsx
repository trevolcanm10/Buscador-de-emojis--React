//Muestra cada emoji individual
import React from "react";

function EmojiItem({title,symbol}){
    return(
        <div className="emoji-item">
            <span className="emoji-symbol">{symbol}</span>
            <span className="emoji-title">{title}</span>
        </div>
    );
}

export default EmojiItem;