import { Photo } from "../types";
import { ThemedStyle } from "./style";

const { widget } = figma;
const { AutoLayout } = widget;

const PostPhoto = ({
  style,
  photo,
  imageMap
}: {
  style: ThemedStyle;
  photo: Photo;
  imageMap: any;
}) => {
  const detailsWidth = 800 - 64;
  const imageHeight = detailsWidth / (3 / 2);
  return (
    <AutoLayout
      width="fill-parent"
      height={imageHeight}
      cornerRadius={style.cornerRadius.large}>
      <AutoLayout
        width={detailsWidth}
        height={imageHeight}
        positioning="absolute"
        fill={{
          type: "image",
          imageHash: imageMap.get(photo.url),
          scaleMode: "fill"
        }} />
      <AutoLayout
        width={detailsWidth}
        height={imageHeight}
        positioning="absolute"
        fill={{r: 0, g: 0, b: 0, a: 0.5}}
        effect={{
          type: "background-blur",
          blur: 50
        }} />
      <AutoLayout
        width={detailsWidth}
        height={imageHeight}
        positioning="absolute"
        fill={{
          type: "image",
          imageHash: imageMap.get(photo.url),
          scaleMode: "fit"
        }} />
    </AutoLayout>
  )
}

export default PostPhoto;