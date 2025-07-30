import { getFigmaGradient, getBackgroundColor, getReadableTextColor, formatDate } from "./helpers";
import { EventPost } from "../types";
import { ThemedStyle } from "./style";
import PostIcon from "./PostIcon";
import TextHeader from "./TextHeader";
import TextSubheader from "./TextSubheader";
import Button from "./Button";
import UserAvatarGroup from "./UserAvatarGroup";

const { widget } = figma;
const { AutoLayout, SVG } = widget;

const PostEvent = ({
  style,
  post,
  postsMap
}: {
  style: ThemedStyle;
  post: EventPost;
  postsMap: any;
}) => {
  const { event } = post;
  const backgroundGradient = getBackgroundColor(style.theme, [style.color.purple, style.color.red]);
  const backgroundPaint = getFigmaGradient(backgroundGradient);

  const handleRSVP = () => {
    const currentUser = figma.currentUser;
    if (currentUser) {
      if (!post.event.rsvps.find((rsvp) => rsvp.id === currentUser.id)) {
        postsMap.set(post.id, {
          ...post,
          event: {
            ...post.event,
            rsvps: [
              ...post.event.rsvps,
              { 
                id: currentUser.id,
                name: currentUser.name,
                photo: currentUser.photoUrl
              }
            ]
          }
        });
      }
    }
  };

  return (
    <AutoLayout
      direction="horizontal"
      width="fill-parent"
      height="hug-contents"
      cornerRadius={style.cornerRadius.large}
      padding={style.padding.medium}
      spacing={style.spacing.large}
      fill={backgroundPaint}
      stroke={style.color.border.glass}
      strokeWidth={style.strokeWidth.medium}>
      <PostIcon
        style={style}
        postType="event"
        fill={style.color.purple}
        svgFill={getReadableTextColor(style.color.purple)} />
      <AutoLayout
        direction="vertical"
        width="fill-parent"
        height="hug-contents"
        verticalAlignItems="center"
        spacing={style.spacing.shmedium}>
        <AutoLayout 
          direction="vertical"
          width="fill-parent"
          height="hug-contents"
          spacing={style.spacing.small}>
          <TextHeader style={style}>
            { event.name }
          </TextHeader>
          <AutoLayout
            direction="horizontal"
            verticalAlignItems="center"
            spacing={style.spacing.small}>
            <SVG 
              width={32}
              height={32}
              src={`<svg height="24px" viewBox="0 -960 960 960" width="24px" fill="${style.color.text.lighter}"><path d="m612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Z"/></svg>`} />
            <TextSubheader 
              style={style}
              fill={style.color.text.lighter}>
              { formatDate(`${event.date}T${event.time}`) }
            </TextSubheader>
          </AutoLayout>
          <AutoLayout
            direction="horizontal"
            width="fill-parent"
            verticalAlignItems="center"
            spacing={style.spacing.small}>
            <SVG 
              width={32}
              height={32}
              src={`<svg height="24px" viewBox="0 -960 960 960" width="24px" fill="${style.color.text.lighter}"><path d="M480-480q33 0 56.5-23.5T560-560q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 33 23.5 56.5T480-480Zm0 294q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z"/></svg>`} />
            <TextSubheader
              style={style}
              fill={style.color.text.lighter}>
              { event.location }
            </TextSubheader>
          </AutoLayout>
          <AutoLayout
            direction="horizontal"
            width="fill-parent"
            height="hug-contents"
            verticalAlignItems="center"
            padding={{
              top: 8
            }}>
            <UserAvatarGroup
              style={style}
              users={event.rsvps}
              placeholder="No reservations"
              avatarProps={{
                stroke: backgroundPaint,
                fill: backgroundPaint
              }} />
            <Button
              primary
              style={style}
              onClick={handleRSVP}>
              RSVP
            </Button>
          </AutoLayout>
        </AutoLayout>
      </AutoLayout>
    </AutoLayout>
  )
}

export default PostEvent;