export function Tweet ({id , name,content,Like,onDelete,onLike }){

    
    return (
        <div className="tweet">
        <button onClick={()=> onDelete(id)} className="delete">❌</button>
            <h3>{name}</h3>
            <p>{content}</p>
            <button onClick={() => onLike(id)}>{Like} ❤️</button>
        </div>
    );
}
