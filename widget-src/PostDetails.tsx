import { PhotoPost, Post, ShoutPost } from "../types";
import { ThemedStyle } from "./style";
import Card from "./Card";
import PostCardHeader from "./PostCardHeader";
import ReactionBar from "./ReactionBar";
import PostReactions from "./PostReactions";
import PostShout from "./PostShout";
import PostPhoto from "./PostPhoto";

const { widget } = figma;
const { AutoLayout, Text } = widget;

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
  }
}

export default PostDetails;