import { Shout, Swatch } from "../types";
import { getReadableTextColor, getFigmaSwatchPaint } from "./helpers";
import { ThemedStyle } from "./style";
import TextHeader from "./TextHeader";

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
      fill={getFigmaSwatchPaint(background as Swatch)}
      stroke={style.color.border.glass}
      strokeWidth={style.strokeWidth.medium}>
      <TextHeader
        style={style}
        minHeight={198}
        verticalAlignText="center"
        horizontalAlignText="center"
        fontWeight={style.fontWeight.normal}
        fill={getReadableTextColor(background[background.type])}>
        { text }
      </TextHeader>
    </AutoLayout>
  )
}

export default PostShout;