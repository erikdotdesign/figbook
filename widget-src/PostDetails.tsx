import { EventPost, PhotoPost, PollPost, Post, ShoutPost, StatusPost, SwatchPost } from "../types";
import { ThemedStyle } from "./style";
import PostShout from "./PostShout";
import PostPhoto from "./PostPhoto";
import PostSwatch from "./PostSwatch";
import PostStatus from "./PostStatus";
import PostEvent from "./PostEvent";
import PostPoll from "./PostPoll";

const PostDetails = ({
  style,
  post,
  postsMap,
  imageMap
}: {
  style: ThemedStyle;
  post: Post;
  postsMap: any;
  imageMap: any;
}) => {
  switch(post.type) {
    case "shout":
      return (
        <PostShout
          style={style}
          shout={(post as ShoutPost).shout} />
      )
    case "status":
      return (
        <PostStatus
          style={style}
          status={(post as StatusPost).status} />
      )
    case "photo":
      return (
        <PostPhoto
          style={style}
          photo={(post as PhotoPost).photo}
          imageMap={imageMap} />
      )
    case "event":
      return (
        <PostEvent
          style={style}
          post={post as EventPost}
          postsMap={postsMap} />
      )
    case "poll":
      return (
        <PostPoll
          style={style}
          post={post as PollPost}
          postsMap={postsMap} />
      )
    case "swatch":
      return (
        <PostSwatch
          style={style}
          swatch={(post as SwatchPost).swatch} />
      )
  }
}

export default PostDetails;