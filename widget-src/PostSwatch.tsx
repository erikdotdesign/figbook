import { getFigmaGradient, getBackgroundSwatch, getReadableTextColor, getFigmaSwatchPaint } from "./helpers";
import { Swatch } from "../types";
import { ThemedStyle } from "./style";
import PostIcon from "./PostIcon";
import TextHeader from "./TextHeader";
import TextSubheader from "./TextSubheader";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const PostSwatch = ({
  style,
  swatch
}: {
  style: ThemedStyle;
  swatch: Swatch;
}) => {
  const detailsWidth = 800 - (style.padding.medium * 2);
  const swatchHeight = (detailsWidth - (style.padding.medium * 2)) / (16 / 9);
  const swatchPaint = getFigmaSwatchPaint(swatch);
  const backgroundSwatch = getBackgroundSwatch(style.theme, swatch);
  const backgroundPaint = getFigmaSwatchPaint(backgroundSwatch);
  return (
    <AutoLayout
      direction="vertical"
      width="fill-parent"
      height="hug-contents"
      cornerRadius={style.cornerRadius.large}
      padding={style.padding.medium}
      spacing={style.spacing.large}
      fill={backgroundPaint}
      stroke={style.color.border.glass}
      strokeWidth={style.strokeWidth.medium}>
      <AutoLayout
        direction="horizontal"
        width="fill-parent"
        height="hug-contents"
        verticalAlignItems="center"
        spacing={style.spacing.large}>
        <PostIcon
          style={style}
          postType="swatch"
          fill={swatchPaint}
          svgFill={getReadableTextColor(swatch[swatch.type])} />
        <AutoLayout 
          direction="vertical"
          width="fill-parent"
          height="hug-contents"
          spacing={style.spacing.xSmall}>
          <TextHeader style={style}>
            { swatch.name }
          </TextHeader>
          <TextSubheader style={style}>
            { swatch.type === "gradient" ? swatch[swatch.type].join(', ') : swatch[swatch.type] }
          </TextSubheader>
        </AutoLayout>
      </AutoLayout>
      <AutoLayout
        width="fill-parent"
        height={swatchHeight}
        fill={swatchPaint}
        cornerRadius={style.cornerRadius.medium}
        stroke={style.color.border.glass}
        strokeWidth={style.strokeWidth.medium} />
    </AutoLayout>
  )
}

export default PostSwatch;