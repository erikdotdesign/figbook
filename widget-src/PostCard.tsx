import { Post } from "../types";
import { ThemedStyle } from "./style";
import Card from "./Card";
import PostCardHeader from "./PostCardHeader";
import ReactionBar from "./ReactionBar";
import PostReactions from "./PostReactions";
import PostDetails from "./PostDetails";
import PostCardFooter from "./PostCardFooter";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const PostCard = ({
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
  return (
    <Card style={style}>
      <PostCardHeader
        style={style}
        post={post} />
      <PostDetails
        style={style}
        post={post}
        postsMap={postsMap}
        imageMap={imageMap} />
      <ReactionBar
        style={style}
        post={post}
        postsMap={postsMap} />
      <PostReactions
        style={style}
        post={post} />
      <PostCardFooter
        style={style}
        post={post} />
    </Card>
  )
}

export default PostCard;