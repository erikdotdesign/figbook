import { Post } from "../types";
import { ThemedStyle } from "./style";
import UserAvatar from "./UserAvatar";

const { widget } = figma;
const { AutoLayout, Text } = widget;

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
        <Text
          width="fill-parent"
          height="hug-contents"
          fontFamily={style.fontFamily.sansSerif}
          fontWeight={style.fontWeight.bold}
          fontSize={style.fontSize.large}
          lineHeight={style.lineHeight.large}
          fill={style.color.text.base}>
          { post.user.name }
        </Text>
        <Text
          width="fill-parent"
          height="hug-contents"
          fontFamily={style.fontFamily.sansSerif}
          fontWeight={style.fontWeight.medium}
          fontSize={style.fontSize.medium}
          lineHeight={style.lineHeight.medium}
          fill={style.color.text.lighter}>
          { post.timestamp }
        </Text>
      </AutoLayout>
    </AutoLayout>
  )
}

export default PostCardHeader;