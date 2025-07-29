import { PhotoPost, Post, ShoutPost, SwatchPost } from "../types";
import { ThemedStyle } from "./style";
import PostShout from "./PostShout";
import PostPhoto from "./PostPhoto";
import PostSwatch from "./PostSwatch";

const { widget } = figma;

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