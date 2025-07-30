import { PhotoPost, Post, ShoutPost, StatusPost, SwatchPost } from "../types";
import { ThemedStyle } from "./style";
import PostShout from "./PostShout";
import PostPhoto from "./PostPhoto";
import PostSwatch from "./PostSwatch";
import PostStatus from "./PostStatus";

const PostDetails = ({
  style,
  post,
  imageMap
}: {
  style: ThemedStyle;
  post: Post;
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
    case "swatch":
      return (
        <PostSwatch
          style={style}
          swatch={(post as SwatchPost).swatch} />
      )
  }
}

export default PostDetails;