import { getReactionEmoji } from "./helpers";
import { ReactionType } from "../types";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const ReactionEmoji = ({
  reactionType,
  ...props
}: {
  reactionType: ReactionType;
} & WidgetJSX.WidgetJSXAutoLayoutProps) => {
  return (
    <AutoLayout
      width={72}
      height={72}
      cornerRadius={72}
      horizontalAlignItems="center"
      verticalAlignItems="center"
      {...props}>
      <Text
        fontSize={40}
        lineHeight={72}
        verticalAlignText="center"
        horizontalAlignText="center">
        { getReactionEmoji(reactionType) }
      </Text>
    </AutoLayout>
  )
}

export default ReactionEmoji;