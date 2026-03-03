import { useState } from "react";
import { Tweet } from "./Tweet";
import { TweetForm } from "./TweetForm";
import { TweetList } from "./TweetList";

const DEFAULT_TWEET = [
  { id: 0, name: "Dieynaba", content: "Je vais bien", Like: 1000 },
  { id: 1, name: "Ousmane", content: "Super", Like: 20 },
  { id: 2, name: "Nafi", content: "Cool", Like: 0 },
  { id: 3, name: "Ada", content: "Fun", Like: 12 },
];

const useTweets = () => {
  const [tweets, setTweets] = useState(DEFAULT_TWEET);

  // Ajouter un tweet
  const addTweet = (tweet) => {
    setTweets((curr) => {
      const newTweet = {
        id: curr[curr.length - 1]?.id + 1 ?? 0,
        name: tweet.name,
        content: tweet.content,
        Like: 0,
      };

      return [...curr, newTweet];
    });
  };

  // Supprimer un tweet
  const onDelete = (tweetId) => {
    setTweets((curr) =>
      curr.filter((tweet) => tweet.id !== tweetId)
    );
  };

  // Liker un tweet
  const onLike = (tweetId) => {
    setTweets((curr) => {
      const copyTweet = [...curr];
      const likedTweet = copyTweet.find(
        (tweet) => tweet.id === tweetId
      );

      if (likedTweet) {
        likedTweet.Like += 1;
      }

      return copyTweet;
    });
  };

  return { tweets, addTweet, onDelete, onLike };
};

function App() {
  const { tweets, addTweet, onDelete, onLike } = useTweets();

  return (
    <div>
      <TweetForm onSubmit={addTweet} />
      <TweetList
        tweets={tweets}
        onDelete={onDelete}
        onLike={onLike}
      />
    </div>
  );
}

export default App;