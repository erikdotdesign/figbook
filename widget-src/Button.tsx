import { ThemedStyle } from "./style";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const Button = ({
  style,
  primary,
  children,
  ...props
}: {
  style: ThemedStyle;
  primary?: boolean;
  children: any;
} & WidgetJSX.WidgetJSXAutoLayoutProps) => {
  return (
    <AutoLayout
      height="hug-contents"
      direction="horizontal"
      horizontalAlignItems="center"
      verticalAlignItems="center"
      padding={{
        vertical: style.padding.small,
        horizontal: style.padding.shmedium
      }}
      cornerRadius={style.cornerRadius.medium}
      strokeWidth={primary ? 0 : style.strokeWidth.medium}
      stroke={primary ? undefined : style.color.border.z1}
      fill={primary ? style.color.primary : style.color.bg.z0}
      spacing={style.spacing.small}
      hoverStyle={{
        stroke: primary ? undefined : style.color.border.z1,
        fill: primary ? style.color.hover.primary : style.color.bg.z1
      }}
      { ...props }>
      <Text
        fontFamily={style.fontFamily.sansSerif}
        fontWeight={style.fontWeight.bold}
        fontSize={style.fontSize.medium}
        lineHeight={style.lineHeight.medium}
        fill={primary ? style.color.text.baseOnPrimary : style.color.text.base}>
        { children }
      </Text>
    </AutoLayout>
  )
};

export default Button;