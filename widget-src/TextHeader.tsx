import { ThemedStyle } from "./style";

const { widget } = figma;
const { Text } = widget;

const TextHeader = ({
  style,
  children,
  ...props
}: {
  style: ThemedStyle;
  children: string | number;
} & WidgetJSX.WidgetJSXTextProps) => {
  return (
    <Text
      width="fill-parent"
      height="hug-contents"
      fontFamily={style.fontFamily.sansSerif}
      fontWeight={style.fontWeight.bold}
      fontSize={style.fontSize.large}
      lineHeight={style.lineHeight.large}
      fill={style.color.text.base}
      {...props}>
      { children }
    </Text>
  )
}

export default TextHeader;