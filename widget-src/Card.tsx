import { ThemedStyle } from "./style";

const { widget } = figma;
const { AutoLayout } = widget;

const Card = ({
  style,
  children,
  ...props
}: {
  style: ThemedStyle;
  children: any;
} & WidgetJSX.WidgetJSXAutoLayoutProps) => {
  return (
    <AutoLayout
      width={800}
      height="hug-contents"
      direction="vertical"
      horizontalAlignItems="center"
      verticalAlignItems="center"
      padding={{
        top: style.padding.medium,
        left: style.padding.medium,
        right: style.padding.medium,
        bottom: style.padding.medium * 2
      }}
      cornerRadius={style.cornerRadius.xLarge}
      fill={style.color.bg.z0}
      spacing={style.spacing.large}
      {...props}>
      { children }
    </AutoLayout>
  )
};

export default Card;