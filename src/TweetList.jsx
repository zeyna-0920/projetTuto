import {Tweet } from "./Tweet";

export function TweetList ({tweets,onDelete,onLike}){
    if ( !tweets || tweets.length === 0 ) {

        return"No tweets";
    }

    return (

        <div className="tweet-container">
              {tweets.map((tweet) => {
                 return (
                      <Tweet
                      key ={tweet.id} 
                      id={tweet.id}
        
                      name={tweet.name} 
                      content={tweet.content}
                        Like={tweet.Like}
                        onDelete={onDelete}
                        onLike={onLike }
                     />
                 );
              })}
        </div>
    );
}