export type ThemeType = "light" | "dark";

export type PostType = "shout" | "status" | "photo" | "event" | "poll" | "swatch";

export type SwatchGradient = string[];

export type SwatchType = "solid" | "gradient";

export type ReactionType = "like" | "love" | "laugh" | "wow" | "sad" | "angry";

export type User = {
  id: string;
  name: string;
  photo: string | null;
};

export type Reaction = {
  type: ReactionType;
  user: User;
};

export type Swatch = {
  type: SwatchType;
  name: string;
  solid: string;
  gradient: SwatchGradient;
};

export type Shout = {
  text: string;
  background: {
    type: SwatchType;
    solid: string;
    gradient: SwatchGradient;
  }
};

export type Photo = {
  name: string;
  url: string;
};

export type Status = string;

export type Event = {
  date: string;
  time: string;
  name: string;
  location: string;
  rsvps: User[];
};

export type PollType = "text" | "swatch";

export type PollOption = {
  text: string;
  swatch: Swatch;
};

export type PollOptions = {
  a: PollOption;
  b: PollOption;
};

export type PollVotes = {
  a: User[];
  b: User[];
};

export type Poll = {
  type: PollType;
  title: string;
  options: PollOptions;
  votes: PollVotes;
};

export type PostBase = {
  type: PostType;
  id: string;
  user: User;
  timestamp: number;
  reactions: Reaction[];
};

export type ShoutPost = PostBase & {
  shout: Shout;
};

export type PhotoPost = PostBase & {
  photo: Photo;
};

export type StatusPost = PostBase & {
  status: Status;
};

export type EventPost = PostBase & {
  event: Event;
};

export type PollPost = PostBase & {
  poll: Poll;
};

export type SwatchPost = PostBase & {
  swatch: Swatch;
};

export type PostMap = {
  shout: Shout;
  photo: Photo;
  status: Status;
  event: Event;
  poll: Poll;
  swatch: Swatch;
};

export type Post = ShoutPost | PhotoPost | StatusPost | EventPost | PollPost | SwatchPost;