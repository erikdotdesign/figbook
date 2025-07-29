import { Shout } from "../types";
import { getFigmaGradient, getReadableTextColor } from "./helpers";
import { ThemedStyle } from "./style";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const PostShout = ({
  style,
  shout
}: {
  style: ThemedStyle;
  shout: Shout;
}) => {
  const { text, background } = shout;
  return (
    <AutoLayout
      width="fill-parent"
      height="hug-contents"
      padding={style.padding.medium}
      cornerRadius={style.cornerRadius.large}
      fill={ background.type === "solid" ? background.solid : getFigmaGradient(background.gradient) }>
      <Text
        width="fill-parent"
        height="hug-contents"
        verticalAlignText="center"
        horizontalAlignText="center"
        fontFamily={style.fontFamily.sansSerif}
        fontWeight={style.fontWeight.normal}
        fontSize={style.fontSize.large}
        lineHeight={style.lineHeight.large}
        fill={getReadableTextColor(background[background.type])}>
        { text }
      </Text>
    </AutoLayout>
  )
}

export default PostShout;