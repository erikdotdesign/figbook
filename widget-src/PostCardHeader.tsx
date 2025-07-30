import { Post } from "../types";
import { formatDate } from "./helpers";
import { ThemedStyle } from "./style";
import UserAvatar from "./UserAvatar";
import TextHeader from "./TextHeader";
import TextSubheader from "./TextSubheader";

const { widget } = figma;
const { AutoLayout } = widget;

const PostCardHeader = ({
  style,
  post
}: {
  style: ThemedStyle,
  post: Post
}) => {
  return (
    <AutoLayout
      direction="horizontal"
      verticalAlignItems="center"
      width="fill-parent"
      height="hug-contents"
      padding={style.padding.small}
      spacing={style.spacing.shmedium}>
      <UserAvatar
        user={post.user}
        style={style} />
      <AutoLayout 
        direction="vertical"
        width="fill-parent"
        height="hug-contents">
        <TextHeader style={style}>
          { post.user.name }
        </TextHeader>
        <TextSubheader style={style}>
          { `${formatDate(post.timestamp, true)}` }
        </TextSubheader>
      </AutoLayout>
    </AutoLayout>
  )
}

export default PostCardHeader;