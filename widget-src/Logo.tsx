import { ThemedStyle } from "./style";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const Logo = ({
  style
}: {
  style: ThemedStyle;
}) => {
  return (
    <AutoLayout
      direction="horizontal"
      width="fill-parent"
      height="hug-contents"
      horizontalAlignItems="center">
      <Text
        fontFamily={style.fontFamily.sansSerif}
        fontWeight={style.fontWeight.bold}
        fontSize={48}
        lineHeight={112}
        fill={style.color.primary}>
        figbook
      </Text>
    </AutoLayout>
  )
};

export default Logo;