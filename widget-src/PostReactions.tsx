import { Post } from "../types";
import { ThemedStyle } from "./style";
import UserAvatar from "./UserAvatar";
import ReactionEmoji from "./ReactionEmoji";
import TextSubheader from "./TextSubheader";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const PostReactions = ({
  style,
  post
}: {
  style: ThemedStyle;
  post: Post;
}) => {
  return (
    <AutoLayout
      direction="horizontal"
      wrap
      width="fill-parent"
      height="hug-contents"
      spacing={style.spacing.large}
      padding={{
        horizontal: style.padding.medium
      }}>
      {
        post.reactions.length > 0
        ? post.reactions.map((reaction, index) => (
            <AutoLayout
              key={index}
              direction="horizontal"
              width="hug-contents"
              height="hug-contents"
              cornerRadius={72}
              fill={style.color.bg.z1}
              stroke={style.color.border.z1}>
              <UserAvatar
                user={reaction.user}
                style={style}
                stroke={style.color.border.z1} />
              <ReactionEmoji
                reactionType={reaction.type} />
            </AutoLayout>
          ))
        : <TextSubheader 
            style={style}
            lineHeight={72}
            verticalAlignText="center"
            horizontalAlignText="center">
            No reactions 😢
          </TextSubheader>
      }
    </AutoLayout>
  )
}

export default PostReactions;