import { Post } from "../types";
import { ThemedStyle } from "./style";
import { formatDate } from "./helpers";
import TextSubheader from "./TextSubheader";

const { widget } = figma;

const PostCardFooter = ({
  style,
  post
}: {
  style: ThemedStyle;
  post: Post;
}) => {
  return (
    <TextSubheader
      style={style}
      horizontalAlignText="center"
      fontSize={16}
      opacity={0.75}>
      {`${formatDate(post.timestamp)}`}
    </TextSubheader>
  )
}

export default PostCardFooter;