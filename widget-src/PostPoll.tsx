import { getFigmaGradient, getBackgroundColor, getReadableTextColor, capitalize, getPollBarPaint, prettyPercent, getFigmaSwatchPaint } from "./helpers";
import { PollOption, PollOptions, PollPost, PollVotes } from "../types";
import { ThemedStyle } from "./style";
import PostIcon from "./PostIcon";
import TextHeader from "./TextHeader";
import TextSubheader from "./TextSubheader";
import UserAvatarGroup from "./UserAvatarGroup";

const { widget } = figma;
const { AutoLayout } = widget;

const PostPoll = ({
  style,
  post,
  postsMap
}: {
  style: ThemedStyle;
  post: PollPost;
  postsMap: any;
}) => {
  const { poll } = post;
  const totalVotes = poll.votes.a.length + poll.votes.b.length;
  const winningOption = poll.votes.a >= poll.votes.b ? poll.options.a : poll.options.b;
  const isSwatchPoll = poll.type === "swatch";
  const backgroundFill = isSwatchPoll ? winningOption.swatch[winningOption.swatch.type] : [style.color.blue, style.color.purple];
  const backgroundThing = Array.isArray(backgroundFill) ? backgroundFill : [backgroundFill, backgroundFill];
  const backgroundGradient = getBackgroundColor(style.theme, backgroundThing);
  const backgroundPaint = getFigmaGradient(backgroundGradient);

  const handleVote = (option: "a" | "b") => {
    const currentUser = figma.currentUser;
    if (!currentUser) return;

    const { a, b } = post.poll.votes;
    const userId = currentUser.id;

    const alreadyVotedForOption = post.poll.votes[option].some(vote => vote.id === userId);
    if (alreadyVotedForOption) return;

    // Remove user from both a and b vote lists
    const newVotesA = a.filter(vote => vote.id !== userId);
    const newVotesB = b.filter(vote => vote.id !== userId);

    // Add user to the selected option
    const user = {
      id: userId,
      name: currentUser.name,
      photo: currentUser.photoUrl
    };
    const updatedVotes = {
      a: option === "a" ? [...newVotesA, user] : newVotesA,
      b: option === "b" ? [...newVotesB, user] : newVotesB
    };

    const newPost = {
      ...post,
      poll: {
        ...post.poll,
        votes: updatedVotes
      }
    };

    postsMap.set(post.id, newPost);
  };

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
        verticalAlignItems="start"
        spacing={style.spacing.large}>
        <PostIcon
          style={style}
          postType="poll"
          fill={isSwatchPoll ? getFigmaGradient(backgroundThing) : style.color.blue}
          svgFill={getReadableTextColor(isSwatchPoll ? backgroundThing : style.color.blue)} />
        <AutoLayout 
          direction="vertical"
          width="fill-parent"
          height="hug-contents"
          spacing={style.spacing.xSmall}
          verticalAlignItems="center">
          <TextHeader style={style}>
            { poll.title }
          </TextHeader>
          <TextSubheader
            style={style}
            fill={style.color.text.lighter}>
            { `${totalVotes} ${totalVotes === 1 ? "vote" : "votes"} • ${ capitalize(poll.type) } Poll` }
          </TextSubheader>
        </AutoLayout>
      </AutoLayout>
      <AutoLayout
        direction={isSwatchPoll ? "horizontal" : "vertical"}
        width="fill-parent"
        height="hug-contents"
        spacing={style.spacing.medium}>
        {
          Object.keys(poll.options).map((ab, index) => {
            const option = poll.options[ab as keyof PollOptions] as PollOption;
            const votes = poll.votes[ab as keyof PollVotes];
            const votesCount = poll.votes[ab as keyof PollVotes].length;
            const votePercentage = isNaN(votesCount/ totalVotes) ? 0 : votesCount/ totalVotes;
            const displayPercentage = prettyPercent(votesCount/ totalVotes);
            const fill = isSwatchPoll ? option.swatch.type === "solid" ? option.swatch.solid : option.swatch.gradient : backgroundFill[index];

            const pollBarPaint = getPollBarPaint(fill, votePercentage);

            return (
              <AutoLayout
                key={index}
                direction="vertical"
                width="fill-parent"
                height="hug-contents"
                padding={style.padding.shmedium}
                spacing={style.spacing.medium}
                strokeWidth={style.strokeWidth.medium}
                stroke={style.color.border.glass}
                cornerRadius={style.cornerRadius.medium}
                onClick={() => handleVote(ab as "a" | "b")}
                hoverStyle={{
                  stroke: style.color.hover.glass
                }}>
                {
                  isSwatchPoll
                  ? <AutoLayout
                      width="fill-parent"
                      height={156}
                      fill={getFigmaSwatchPaint(option.swatch)}
                      stroke={style.color.border.glass}
                      strokeWidth={style.strokeWidth.medium}
                      cornerRadius={style.cornerRadius.small} />
                  : null
                }
                <AutoLayout
                  width="fill-parent"
                  height="hug-contents"
                  direction="horizontal"
                  verticalAlignItems="center">
                  <TextSubheader
                    width="fill-parent"
                    style={style}
                    fill={style.color.text.base}
                    fontWeight={style.fontWeight.semiBold}
                    truncate={1}>
                    { isSwatchPoll ? option.swatch.name : option.text }
                  </TextSubheader>
                  <TextSubheader
                    width="hug-contents"
                    horizontalAlignText="right"
                    style={style}>
                    { displayPercentage }
                  </TextSubheader>
                </AutoLayout>
                <AutoLayout
                  width="fill-parent"
                  height={12}
                  cornerRadius={100}
                  fill={style.color.bg.glass}>
                  <AutoLayout
                    width="fill-parent"
                    height="fill-parent"
                    fill={pollBarPaint} />
                </AutoLayout>
                <AutoLayout
                  width="fill-parent"
                  direction="horizontal"
                  verticalAlignItems="center">
                  <UserAvatarGroup
                    style={style}
                    users={votes}
                    placeholder="No votes"
                    avatarProps={{
                      stroke: backgroundPaint,
                      fill: backgroundPaint
                    }}
                    placeholderProps={{
                      horizontalAlignText: "center"
                    }} />
                  {
                    votesCount > 0
                    ? <TextSubheader
                        style={style}
                        width="hug-contents"
                        horizontalAlignText="right"
                        fontWeight={style.fontWeight.normal}>
                        { `${votesCount} ${votesCount === 1 ? "vote" : "votes"}` }
                      </TextSubheader>
                    : null
                  }
                </AutoLayout>
              </AutoLayout>
            )
          })
        }
      </AutoLayout>
    </AutoLayout>
  )
}

export default PostPoll;