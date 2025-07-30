import { ThemedStyle } from "./style";

const { widget } = figma;
const { Text } = widget;

const TextSubheader = ({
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
      fontWeight={style.fontWeight.medium}
      fontSize={style.fontSize.medium}
      lineHeight={style.lineHeight.medium}
      fill={style.color.text.lighter}
      {...props}>
      { children }
    </Text>
  )
}

export default TextSubheader;