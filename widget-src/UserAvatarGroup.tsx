import { User } from "../types";
import { ThemedStyle } from "./style";
import TextSubheader from "./TextSubheader";
import UserAvatar from "./UserAvatar";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const UserAvatarGroup = ({
  style,
  users,
  placeholder,
  avatarProps,
  placeholderProps,
  ...props
}: {
  style: ThemedStyle;
  users: User[];
  avatarProps?: any;
  placeholder?: string;
  placeholderProps?: any;
}) => {
  return (
    <AutoLayout
      direction="horizontal"
      width="fill-parent"
      height="hug-contents"
      verticalAlignItems="center"
      spacing={-8}
      {...props}>
      {
        users.length > 0
        ? [...users].slice(0, 3).map((user) => (
            <UserAvatar
              key={user.id}
              style={style}
              user={user}
              width={48}
              height={48}
              {...avatarProps} />
          ))
        : placeholder
          ? <TextSubheader
              style={style}
              lineHeight={48}
              fontWeight={style.fontWeight.normal}
              {...placeholderProps}>
              { placeholder }
            </TextSubheader>
          : null
      }
      {
        users.length > 3
        ? <AutoLayout
            width={48}
            height={48}
            cornerRadius={48}
            {...avatarProps}>
            <Text
              verticalAlignText="center"
              horizontalAlignText="center"
              fontFamily={style.fontFamily.sansSerif}
              fontWeight={style.fontWeight.normal}
              width={48}
              height={48}
              lineHeight={48}
              fill={style.color.text.lighter}>
              {`+${users.length - 3}`}
            </Text>
          </AutoLayout>
        : null
      }
    </AutoLayout>
  )
}

export default UserAvatarGroup;