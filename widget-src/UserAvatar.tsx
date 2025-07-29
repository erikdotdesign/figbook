import { User } from "../types";
import { ThemedStyle } from "./style";

import Card from "./Card";
import Logo from "./Logo";
import Button from "./Button";

const { widget } = figma;
const { AutoLayout, Text, Image, Ellipse } = widget;

const UserAvatar = ({
  style,
  user,
  ...props
}: {
  style: ThemedStyle,
  user: User
} & WidgetJSX.WidgetJSXAutoLayoutProps) => {
  return (
    <AutoLayout
      width={72}
      height={72}
      cornerRadius={72}
      verticalAlignItems="center"
      horizontalAlignItems="center"
      strokeWidth={style.strokeWidth.medium}
      stroke={style.color.border.z0}
      fill={style.color.bg.z0}
      {...props}>
      {
        user.photo
        ? <Image
            width="fill-parent"
            height="fill-parent"
            src={user.photo} />
        : <AutoLayout
            width="fill-parent"
            height="fill-parent"
            verticalAlignItems="center"
            horizontalAlignItems="center"
            fill={style.color.blue}>
            <Text
              width="fill-parent"
              height="fill-parent"
              verticalAlignText="center"
              horizontalAlignText="center"
              fontFamily={style.fontFamily.sansSerif}
              fontWeight={style.fontWeight.bold}
              fontSize={style.fontSize.large}
              fill={style.color.text.base}>
              { user.name.charAt(0).toUpperCase() }
            </Text>
          </AutoLayout>
      }
    </AutoLayout>
  )
}

export default UserAvatar;