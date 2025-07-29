import chroma from "chroma-js";
import { getFigmaGradient, getBackgroundSwatch, getReadableTextColor } from "./helpers";
import { Swatch } from "../types";
import { ThemedStyle } from "./style";
import PostIcon from "./PostIcon";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const PostSwatch = ({
  style,
  swatch
}: {
  style: ThemedStyle;
  swatch: Swatch;
}) => {
  const detailsWidth = 800 - 64;
  const swatchHeight = detailsWidth / (16 / 9);
  const figmaFill = swatch.type === "solid" ? swatch.solid : getFigmaGradient(swatch.gradient);
  const backgroundSwatch = getBackgroundSwatch(style.theme, swatch);
  return (
    <AutoLayout
      direction="vertical"
      width="fill-parent"
      height="hug-contents"
      cornerRadius={style.cornerRadius.large}
      padding={style.padding.medium}
      spacing={style.spacing.large}
      fill={ swatch.type === "solid" ? backgroundSwatch.solid : getFigmaGradient(backgroundSwatch.gradient) }>
      <AutoLayout
        direction="horizontal"
        width="fill-parent"
        height="hug-contents"
        verticalAlignItems="center"
        spacing={style.spacing.large}>
        <PostIcon
          style={style}
          postType="swatch"
          fill={figmaFill}
          svgFill={getReadableTextColor(swatch[swatch.type])} />
        <AutoLayout 
          direction="vertical"
          width="fill-parent"
          height="hug-contents"
          spacing={style.spacing.xSmall}>
          <Text
            width="fill-parent"
            height="hug-contents"
            fontFamily={style.fontFamily.sansSerif}
            fontWeight={style.fontWeight.bold}
            fontSize={style.fontSize.large}
            lineHeight={style.lineHeight.large}
            fill={style.color.text.base}>
            { swatch.name }
          </Text>
          <Text
            width="fill-parent"
            height="hug-contents"
            fontFamily={style.fontFamily.sansSerif}
            fontWeight={style.fontWeight.medium}
            fontSize={style.fontSize.medium}
            lineHeight={style.lineHeight.medium}
            fill={style.color.text.lighter}>
            { swatch.type === "gradient" ? swatch[swatch.type].join(', ') : swatch[swatch.type] }
          </Text>
        </AutoLayout>
      </AutoLayout>
      <AutoLayout
        width="fill-parent"
        height={swatchHeight}
        fill={figmaFill}
        cornerRadius={style.cornerRadius.medium} />
    </AutoLayout>
  )
}

export default PostSwatch;