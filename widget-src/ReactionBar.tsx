import { Post, ReactionType } from "../types";
import { ThemedStyle } from "./style";
import ReactionEmoji from "./ReactionEmoji";

const { widget } = figma;
const { AutoLayout } = widget;

const ReactionBar = ({
  style,
  post,
  postsMap
}: {
  style: ThemedStyle;
  post: Post;
  postsMap: any;
}) => {
  const reactionTypes: ReactionType[] = ["like", "love", "laugh", "wow", "sad", "angry"];
  return (
    <AutoLayout
      direction="horizontal"
      width="fill-parent"
      height="hug-contents"
      spacing="auto"
      fill={style.color.bg.z1}
      stroke={style.color.border.z1}
      strokeWidth={style.strokeWidth.medium}
      cornerRadius={100}
      padding={{
        vertical: style.padding.small,
        horizontal: style.padding.medium
      }}>
      {
        reactionTypes.map((reactionType) => (
          <ReactionEmoji
            key={reactionType}
            reactionType={reactionType}
            hoverStyle={{
              fill: style.color.bg.z2
            }}
            onClick={() => postsMap.set(post.id, {
              ...post,
              reactions: [
                ...post.reactions,
                { 
                  user: {
                    name: figma.currentUser?.name,
                    photo: figma.currentUser?.photoUrl
                  },
                  type: reactionType
                }
              ]
            })} />
        ))
      }
    </AutoLayout>
  )
}

export default ReactionBar;