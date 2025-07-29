import { Post, PostType, Shout, Photo, Swatch, Event, Poll, Status, PollType, User } from "../types";
import React, { useEffect, useState, useRef } from 'react';
import { formatToYYYYMMDD, formatToHHMM, uuidv4, buildPost } from './helpers';
import './App.css';
import PostTypeSelector from './PostTypeSelector';
import Control from './Control';
import Button from './Button';
import Select from './Select';
import StatusControls from './StatusControls';
import ShoutControls from './ShoutControls';
import EventControls from './EventControls';
import SwatchControls from './SwatchControls';
import PollControls from './PollControls';
import PhotoControls from './PhotoControls';

import { lightThemeColors } from "../widget-src/style";

const defaultColor1 = lightThemeColors.blue;
const defaultColor2 = lightThemeColors.purple;
const defaultGradient1 = [lightThemeColors.blue, lightThemeColors.purple];
const defaultGradient2 = [lightThemeColors.purple, lightThemeColors.red]; 

const App = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [postType, setPostType] = useState<PostType>("shout");
  const [postUser, setPostUser] = useState<User>({
    name: "User",
    photo: null,
    id: uuidv4()
  });
  const [shout, setShout] = useState<Shout>({
    text: "",
    background: {
      type: "solid",
      solid: defaultColor1,
      gradient: defaultGradient1
    }
  });
  const [status, setStatus] = useState<Status>("🎨");
  const [event, setEvent] = useState<Event>({
    date: formatToYYYYMMDD(Date.now()),
    time: formatToHHMM(Date.now()),
    name: "",
    location: "",
    rsvps: []
  });
  const [swatch, setSwatch] = useState<Swatch>({
    type: "solid",
    name: "",
    solid: defaultColor1,
    gradient: defaultGradient1
  });
  const [poll, setPoll] = useState<Poll>({
    type: "text",
    title: "",
    options: {
      a: {
        text: "",
        swatch: {
          type: "solid",
          name: "",
          solid: defaultColor1,
          gradient: defaultGradient1
        }
      },
      b: {
        text: "",
        swatch: {
          type: "solid",
          name: "",
          solid: defaultColor2,
          gradient: defaultGradient2
        }
      }
    }
  });
  const [photo, setPhoto] = useState<Photo>({
    name: "Add photo",
    url: ""
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview in UI
    const reader = new FileReader();
    reader.onload = () => setPhoto({name: file.name, url: reader.result as string});
    reader.readAsDataURL(file);
    // Send to plugin
    // const bytes = new Uint8Array(await file.arrayBuffer());
    // parent.postMessage({ pluginMessage: { type: 'upload-image', bytes } }, '*');
  };

  const handleSharePost = () => {
    const postDetails = {
      shout,
      status,
      photo,
      event,
      poll,
      swatch
    };
    const post = buildPost({
      type: postType, 
      id: uuidv4(), 
      timestamp: Date.now(), 
      user: postUser, 
      reactions: [], 
      details: postDetails[postType]
    });
    parent.postMessage?.({ pluginMessage: {
      type: 'new-post',
      payload: post
    } }, '*');
  };

  useEffect(() => {
    window.onmessage = (event) => {
      const { type, payload } = event.data.pluginMessage;
      if (type === "set-user-info") {
        setPostUser(payload);
      }
    };
  }, []);

  return (
    <main className="c-app">
      <div className="c-app__body">
        <div className="c-app__logo">
          figbook
        </div>
        <div className="c-control-group">
          <PostTypeSelector
            value={postType}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPostType(e.target.value as PostType)} />
          {
            postType === "status"
            ? <Control
                icon
                modifier="emoji"
                disabled={true}
                as="input"
                value={status} />
            : null
          }
          {
            postType === "poll"
            ? <Select
                label="Options"
                value={poll.type}
                onChange={(e) => setPoll({...poll, type: e.target.value as PollType})}>
                <option value="text">Text</option>
                <option value="swatch">Swatch</option>
              </Select>
            : null
          }
        </div>
        <ShoutControls
          postType={postType}
          shout={shout}
          setShout={setShout} />
        <StatusControls
          postType={postType}
          setStatus={setStatus} />
        <EventControls
          postType={postType}
          event={event}
          setEvent={setEvent} />
        <SwatchControls
          postType={postType}
          swatch={swatch}
          setSwatch={setSwatch} />
        <PollControls
          postType={postType}
          poll={poll}
          setPoll={setPoll} />
        <PhotoControls
          postType={postType}
          inputRef={fileInputRef}
          handleFileChange={handleFileChange}
          photo={photo}
          setPhoto={setPhoto}/>
      </div>
      <div className="c-app__footer">
        <Button
          type="primary"
          onClick={handleSharePost}>
          Share
        </Button>
      </div>
    </main>
  )
}

export default App;