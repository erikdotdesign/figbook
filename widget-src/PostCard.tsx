import { Post } from "../types";
import { ThemedStyle } from "./style";
import Card from "./Card";
import PostCardHeader from "./PostCardHeader";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const PostCard = ({
  style,
  post
}: {
  style: ThemedStyle;
  post: Post
}) => {
  return (
    <Card style={style}>
      <PostCardHeader
        style={style}
        post={post} />
    </Card>
  )
}

export default PostCard;